import { EventEmitter } from 'eventemitter3';
import { ConnectResult, type NiimbotAbstractClient } from '@mmote/niimbluelib';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BevyApiClient, CheckInCoordinator } from '../src/checkin';
import { ConfigManager, type KeyValueStorage } from '../src/config';
import { NiimbotPrinterController } from '../src/printer';
import { CheckInDeskUi } from '../src/ui';
import { createFakeCanvasFactory } from './helpers/fakeCanvas';

function createMemoryStorage(): KeyValueStorage {
  const map = new Map<string, unknown>();
  return {
    getValue: <T>(k: string, d: T) => (map.has(k) ? (map.get(k) as T) : d),
    setValue: <T>(k: string, v: T) => {
      map.set(k, v);
    },
  };
}

describe('Memory & resource leak prevention', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.head.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('stops late-resolving webcam MediaStream tracks if closeScanner() is called while getUserMedia is pending', async () => {
    const configManager = new ConfigManager(createMemoryStorage());
    const { createCanvas } = createFakeCanvasFactory();
    const printer = new NiimbotPrinterController({ renderOptions: { createCanvas } });
    const apiClient = {
      fetchChapterId: vi.fn(async () => 1),
      fetchAllAttendees: vi.fn(async () => []),
      markCheckedIn: vi.fn(async () => undefined),
    } as unknown as BevyApiClient;
    const coordinator = new CheckInCoordinator({
      eventId: 133676,
      apiClient,
      configManager,
      printer,
    });

    const trackStop = vi.fn();
    let resolveMedia!: (stream: MediaStream) => void;
    let notifyGetUserMediaStarted!: () => void;
    const getUserMediaStarted = new Promise<void>((resolve) => {
      notifyGetUserMediaStarted = resolve;
    });
    const pendingMedia = new Promise<MediaStream>((resolve) => {
      resolveMedia = resolve;
    });

    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: {
        getUserMedia: vi.fn(() => {
          notifyGetUserMediaStarted();
          return pendingMedia;
        }),
      },
    });

    const ui = new CheckInDeskUi({ configManager, printer, coordinator });
    ui.mount();

    const openPromise = ui.openScanner();
    await getUserMediaStarted;

    // User presses Escape / closes scanner BEFORE webcam prompt resolves
    ui.closeScanner();

    // Now webcam prompt resolves late
    resolveMedia({
      getTracks: () => [{ stop: trackStop }],
    } as unknown as MediaStream);

    await openPromise;

    // Late webcam track MUST be stopped immediately so camera LED does not stay leaked
    expect(trackStop).toHaveBeenCalledTimes(1);
    ui.unmount();
  });

  it('cleans up DOM nodes, subscriptions, and AudioContext on CheckInDeskUi.unmount()', async () => {
    const audioClose = vi.fn(async () => undefined);
    class FakeAudioContext {
      state = 'running';
      currentTime = 0;
      destination = {};
      close = audioClose;
      resume = vi.fn(async () => undefined);
      createOscillator = vi.fn(() => ({
        frequency: { value: 440 },
        onended: null as (() => void) | null,
        connect: vi.fn(),
        disconnect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
      }));
      createGain = vi.fn(() => ({
        connect: vi.fn(),
        disconnect: vi.fn(),
      }));
    }
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      value: FakeAudioContext,
    });

    Object.defineProperty(navigator, 'mediaDevices', {
      configurable: true,
      value: {
        getUserMedia: vi.fn(async () => ({ getTracks: () => [] })),
      },
    });

    const configManager = new ConfigManager(createMemoryStorage());
    const { createCanvas } = createFakeCanvasFactory();
    const printer = new NiimbotPrinterController({ renderOptions: { createCanvas } });
    const coordinator = new CheckInCoordinator({
      eventId: 133676,
      apiClient: {
        fetchChapterId: vi.fn(async () => 1),
        fetchAllAttendees: vi.fn(async () => []),
        markCheckedIn: vi.fn(async () => undefined),
      } as unknown as BevyApiClient,
      configManager,
      printer,
    });

    const ui = new CheckInDeskUi({ configManager, printer, coordinator });
    ui.mount();

    expect(document.getElementById('gdgqr-dock')).not.toBeNull();
    expect(document.getElementById('gdgqr-overlay')).not.toBeNull();
    expect(document.getElementById('gdgqr-settings-backdrop')).not.toBeNull();

    // Trigger audio initialization via openScanner (play mocked on video element)
    const video = document.querySelector('#gdgqr-overlay video') as HTMLVideoElement;
    video.play = vi.fn(async () => undefined);
    await ui.openScanner();

    ui.unmount();

    expect(document.getElementById('gdgqr-dock')).toBeNull();
    expect(document.getElementById('gdgqr-overlay')).toBeNull();
    expect(document.getElementById('gdgqr-settings-backdrop')).toBeNull();
    expect(audioClose).toHaveBeenCalledTimes(1);

    // Confirm ConfigManager and Printer listeners do not retain stale UI callbacks
    expect((configManager as unknown as { listeners: Set<unknown> }).listeners.size).toBe(0);
    expect((printer as unknown as { listeners: Set<unknown> }).listeners.size).toBe(0);
  });

  it('prunes expired QR cooldown entries so lastSeenCodeAt never grows unbounded over multi-hour events', async () => {
    let now = 1_000_000;
    const configManager = new ConfigManager(createMemoryStorage());
    const { createCanvas } = createFakeCanvasFactory();
    const printer = new NiimbotPrinterController({ renderOptions: { createCanvas } });
    const coordinator = new CheckInCoordinator({
      eventId: 133676,
      apiClient: {
        fetchChapterId: vi.fn(async () => 1),
        fetchAllAttendees: vi.fn(async () => []),
        markCheckedIn: vi.fn(async () => undefined),
      } as unknown as BevyApiClient,
      configManager,
      printer,
      now: () => now,
    });

    // Simulate 300 unique stray QR codes scanned over several hours
    for (let i = 0; i < 300; i++) {
      now += 5_000; // advance past 4000ms cooldown
      await coordinator.handleScannedCode(`RANDOM-QR-${i}`);
    }

    const internalMap = (coordinator as unknown as { lastSeenCodeAt: Map<string, number> })
      .lastSeenCodeAt;
    expect(internalMap.size).toBeLessThanOrEqual(65);
  });

  it('deduplicates concurrent loadAttendees() calls to avoid parallel multi-page response allocations', async () => {
    const configManager = new ConfigManager(createMemoryStorage());
    const { createCanvas } = createFakeCanvasFactory();
    const printer = new NiimbotPrinterController({ renderOptions: { createCanvas } });

    let resolveFetch!: (rows: never[]) => void;
    const fetchAllAttendees = vi.fn(
      () =>
        new Promise<never[]>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    const coordinator = new CheckInCoordinator({
      eventId: 133676,
      apiClient: {
        fetchChapterId: vi.fn(async () => 1),
        fetchAllAttendees,
        markCheckedIn: vi.fn(async () => undefined),
      } as unknown as BevyApiClient,
      configManager,
      printer,
    });

    const p1 = coordinator.loadAttendees();
    const p2 = coordinator.loadAttendees();
    const p3 = coordinator.loadAttendees();

    await Promise.resolve();
    resolveFetch([]);
    await Promise.all([p1, p2, p3]);

    expect(fetchAllAttendees).toHaveBeenCalledTimes(1);
  });

  it('removes all EventEmitter listeners from Niimbot client on disconnect and on failed connect', async () => {
    const { createCanvas } = createFakeCanvasFactory();
    const emitter = new EventEmitter();
    let shouldFail = false;

    const fakeClient = Object.assign(emitter, {
      protocol: { newPrintTask: vi.fn() },
      connect: vi.fn(async () => {
        if (shouldFail) throw new Error('Port open error');
        return { deviceName: 'B1', result: ConnectResult.ConnectedV3 };
      }),
      disconnect: vi.fn(async () => undefined),
      isConnected: vi.fn(() => true),
      getModelMetadata: vi.fn(() => undefined),
      getPrinterInfo: vi.fn(() => ({})),
      getPrintTaskType: vi.fn(() => 'B1' as const),
      setHeartbeatInterval: vi.fn(),
      setHeartbeatMaxFails: vi.fn(),
      startHeartbeat: vi.fn(),
      stopHeartbeat: vi.fn(),
    }) as unknown as NiimbotAbstractClient;

    const controller = new NiimbotPrinterController({
      createClient: async () => ({
        client: fakeClient,
        connect: () => fakeClient.connect(),
      }),
      renderOptions: { createCanvas },
    });

    await controller.connect('serial');
    expect(emitter.listenerCount('disconnect')).toBe(1);
    expect(emitter.listenerCount('heartbeat')).toBe(1);
    expect(emitter.listenerCount('printpacketprogress')).toBe(1);

    await controller.disconnect();
    expect(emitter.listenerCount('disconnect')).toBe(0);
    expect(emitter.listenerCount('heartbeat')).toBe(0);
    expect(emitter.listenerCount('printpacketprogress')).toBe(0);

    // Failed connect also leaves 0 dangling listeners
    shouldFail = true;
    await expect(controller.connect('serial')).rejects.toThrow('Port open error');
    expect(emitter.listenerCount('disconnect')).toBe(0);
    expect(emitter.listenerCount('heartbeat')).toBe(0);
    expect(emitter.listenerCount('printpacketprogress')).toBe(0);
  });

  it('overrides font size via printing-section select and restores default via reset button', () => {
    const configManager = new ConfigManager(createMemoryStorage());
    const { createCanvas } = createFakeCanvasFactory();
    const printer = new NiimbotPrinterController({ renderOptions: { createCanvas } });
    const coordinator = new CheckInCoordinator({
      eventId: 133676,
      apiClient: {
        fetchChapterId: vi.fn(async () => 1),
        fetchAllAttendees: vi.fn(async () => []),
        markCheckedIn: vi.fn(async () => undefined),
      } as unknown as BevyApiClient,
      configManager,
      printer,
    });

    const ui = new CheckInDeskUi({ configManager, printer, coordinator });
    ui.mount();

    // Seed an active preview attendee
    printer.renderPreview(
      { id: 1, firstName: 'Adam', lastName: 'Jóźwiak' },
      configManager.getEffectiveConfig(),
    );
    const autoFontPx = printer.getSnapshot().lastRendered?.fontSizePx;
    expect(printer.getSnapshot().lastRendered?.fontSizeMode).toBe('auto');

    const selectEl = document.getElementById('gdgqr-override-fontsize') as HTMLSelectElement;
    const resetBtn = document.getElementById('gdgqr-reset-fontsize-btn') as HTMLButtonElement;
    expect(resetBtn.disabled).toBe(true);

    // Override to 28 px in the printing section
    selectEl.value = '28';
    selectEl.dispatchEvent(new Event('change'));

    expect(resetBtn.disabled).toBe(false);
    expect(printer.getSnapshot().lastRendered?.fontSizePx).toBe(28);
    expect(printer.getSnapshot().lastRendered?.fontSizeMode).toBe('manual');
    // Persistent default in settings is still 'auto'
    expect(configManager.get().defaultFontSize).toBe('auto');

    // Click reset button to go back to default font size
    resetBtn.click();
    expect(resetBtn.disabled).toBe(true);
    expect(selectEl.value).toBe('auto');
    expect(printer.getSnapshot().lastRendered?.fontSizeMode).toBe('auto');
    expect(printer.getSnapshot().lastRendered?.fontSizePx).toBe(autoFontPx);

    ui.unmount();
  });

  it('switches UI language via i18n in ⚙️ Ustawienia and saves default font size', () => {
    const configManager = new ConfigManager(createMemoryStorage());
    const { createCanvas } = createFakeCanvasFactory();
    const printer = new NiimbotPrinterController({ renderOptions: { createCanvas } });
    const coordinator = new CheckInCoordinator({
      eventId: 133676,
      apiClient: {
        fetchChapterId: vi.fn(async () => 1),
        fetchAllAttendees: vi.fn(async () => []),
        markCheckedIn: vi.fn(async () => undefined),
      } as unknown as BevyApiClient,
      configManager,
      printer,
    });

    const ui = new CheckInDeskUi({ configManager, printer, coordinator });
    ui.mount();

    // Default Polish title is concise "⚙️ Ustawienia"
    expect(document.getElementById('gdgqr-settings-title')?.textContent).toBe('⚙️ Ustawienia');
    expect(document.getElementById('gdgqr-settings-btn')?.textContent).toBe('⚙️ Ustawienia');

    // Open settings, switch to English and set default font size to 40 px
    ui.openSettings();
    const localeSelect = document.getElementById('gdgqr-cfg-locale') as HTMLSelectElement;
    const defaultFontSelect = document.getElementById('gdgqr-cfg-fontsize') as HTMLSelectElement;
    localeSelect.value = 'en';
    defaultFontSelect.value = '40';

    (document.getElementById('gdgqr-cfg-save') as HTMLButtonElement).click();

    expect(configManager.get().locale).toBe('en');
    expect(configManager.get().defaultFontSize).toBe(40);
    expect(document.getElementById('gdgqr-settings-title')?.textContent).toBe('⚙️ Settings');
    expect(document.getElementById('gdgqr-settings-btn')?.textContent).toBe('⚙️ Settings');
    expect(document.getElementById('gdgqr-open-btn')?.textContent).toBe('📷 Check-in Scanner');
    expect(
      (document.getElementById('gdgqr-override-fontsize') as HTMLSelectElement).value,
    ).toBe('40');

    ui.unmount();
  });
});
