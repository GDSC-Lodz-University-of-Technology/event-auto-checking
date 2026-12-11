import { PageColorType } from '@mmote/niimbluelib';
import { describe, expect, it, vi } from 'vitest';
import {
  BevyApiClient,
  CheckInCoordinator,
  extractEventIdFromPath,
  matchAttendeeCode,
  type BevyAttendeeRecord,
} from '../src/checkin';
import { ConfigManager, type KeyValueStorage } from '../src/config';
import { NiimbotPrinterController } from '../src/printer';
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

describe('extractEventIdFromPath & matchAttendeeCode', () => {
  const sampleMap = new Map<number, BevyAttendeeRecord>([
    [3597978, { id: 3597978, first_name: 'Adam', last_name: 'Jóźwiak', is_checked_in: false }],
    [3604598, { id: 3604598, first_name: 'Adrian', last_name: 'Kocyk', is_checked_in: false }],
    [4598, { id: 4598, first_name: 'Short', last_name: 'Suffix', is_checked_in: false }],
  ]);

  it('extracts numeric Bevy event ID from dashboard URLs', () => {
    expect(extractEventIdFromPath('/dashboard/chapter-123/events/133676/')).toBe(133676);
    expect(extractEventIdFromPath('/dashboard/overview')).toBeNull();
  });

  it('matches email "<eventId>:<attendeeId>" format and detects wrong-event QR codes', () => {
    const ok = matchAttendeeCode('133676:3597978', 133676, sampleMap);
    expect(ok).toEqual({
      kind: 'matched',
      attendee: sampleMap.get(3597978),
    });

    const wrong = matchAttendeeCode('999999:3597978', 133676, sampleMap);
    expect(wrong).toEqual({ kind: 'wrong-event', wrongEventId: '999999' });
  });

  it('matches alphanumeric Bevy ticket codes by longest numeric ID suffix', () => {
    const matched = matchAttendeeCode('GOOGA263604598', 133676, sampleMap);
    expect(matched.kind).toBe('matched');
    if (matched.kind === 'matched') {
      expect(matched.attendee.id).toBe(3604598); // prefers 3604598 over shorter suffix 4598
    }
  });
});

describe('CheckInCoordinator (duplicate scan protection + auto-print workflow)', () => {
  function setupCoordinatorFixture(options?: { printerConnected?: boolean; dryRun?: boolean }) {
    const eventId = 133676;
    let currentTime = 1_000_000;
    const { createCanvas } = createFakeCanvasFactory();

    const serverAttendees: BevyAttendeeRecord[] = [
      {
        id: 3597978,
        first_name: 'Adam',
        last_name: 'Jóźwiak',
        email: 'adam@example.com',
        is_checked_in: false,
        ticket_title: 'General Admission',
      },
      {
        id: 3604598,
        first_name: 'Adrian',
        last_name: 'Kocyk',
        email: 'adrian@example.com',
        is_checked_in: true, // Already checked in before session started
      },
    ];

    const fetchChapterId = vi.fn(async () => 42);
    const fetchAllAttendees = vi.fn(async () =>
      serverAttendees.map((a) => ({ ...a })),
    );
    const markCheckedIn = vi.fn(async (_evId: number, attendeeId: number) => {
      const target = serverAttendees.find((a) => a.id === attendeeId);
      if (target) target.is_checked_in = true;
    });

    const apiClient = {
      fetchChapterId,
      fetchAllAttendees,
      markCheckedIn,
    } as unknown as BevyApiClient;

    const configManager = new ConfigManager(createMemoryStorage());
    if (options?.dryRun) {
      configManager.update({ dryRun: true });
    }

    const printCalls: string[] = [];
    const mockPrintTask = {
      printInit: vi.fn(async () => undefined),
      printPage: vi.fn(async () => {
        printCalls.push('printed');
      }),
      waitForPageFinished: vi.fn(async () => undefined),
      waitForFinished: vi.fn(async () => undefined),
      printEnd: vi.fn(async () => true),
    };

    let isConnected = options?.printerConnected ?? true;
    const printer = new NiimbotPrinterController({
      createClient: async () => ({
        client: {
          protocol: { newPrintTask: vi.fn(() => mockPrintTask) },
          isConnected: () => isConnected,
          disconnect: async () => {
            isConnected = false;
          },
          getModelMetadata: () => undefined,
          getPrinterInfo: () => ({ printheadWidth: 384, batteryPercents: 90 }),
          getPrintTaskType: () => 'B1' as const,
          setHeartbeatInterval: vi.fn(),
          setHeartbeatMaxFails: vi.fn(),
          startHeartbeat: vi.fn(),
          stopHeartbeat: vi.fn(),
          on: vi.fn(),
        } as never,
        connect: async () => {
          isConnected = true;
          return { deviceName: 'B1 USB', result: 3 };
        },
      }),
      encodeCanvas: () => ({
        cols: 384,
        rows: 240,
        pageColor: PageColorType.SingleColor,
        rowsData: [],
      }),
      renderOptions: { createCanvas },
    });

    const coordinator = new CheckInCoordinator({
      eventId,
      apiClient,
      configManager,
      printer,
      now: () => currentTime,
    });

    return {
      coordinator,
      printer,
      configManager,
      serverAttendees,
      markCheckedIn,
      fetchAllAttendees,
      printCalls,
      advanceTime(ms: number) {
        currentTime += ms;
      },
    };
  }

  it('checks in a valid attendee and automatically prints their name & surname once', async () => {
    const fx = setupCoordinatorFixture({ printerConnected: true });
    await fx.printer.connect('serial');
    await fx.coordinator.loadAttendees();

    const outcome = await fx.coordinator.handleScannedCode('133676:3597978');

    expect(outcome.status).toBe('checked-in-printed');
    if (outcome.status === 'checked-in-printed') {
      expect(outcome.displayName).toBe('Adam Jóźwiak');
      expect(outcome.rendered.lines).toEqual(['Adam', 'Jóźwiak']);
    }
    expect(fx.markCheckedIn).toHaveBeenCalledTimes(1);
    expect(fx.printCalls).toHaveLength(1);
  });

  it('prevents duplicate check-ins and duplicate prints both during cooldown AND after cooldown expires', async () => {
    const fx = setupCoordinatorFixture({ printerConnected: true });
    await fx.printer.connect('serial');
    await fx.coordinator.loadAttendees();

    // 1st scan: checks in & prints
    const first = await fx.coordinator.handleScannedCode('133676:3597978');
    expect(first.status).toBe('checked-in-printed');
    expect(fx.printCalls).toHaveLength(1);

    // 2nd scan 1.5s later (inside 4000ms cooldown): ignored silently
    fx.advanceTime(1500);
    const second = await fx.coordinator.handleScannedCode('133676:3597978');
    expect(second.status).toBe('cooldown');
    expect(fx.markCheckedIn).toHaveBeenCalledTimes(1);
    expect(fx.printCalls).toHaveLength(1);

    // 3rd scan 10s later (after cooldown expired): reports already-checked-in, NO second print!
    fx.advanceTime(10_000);
    const third = await fx.coordinator.handleScannedCode('133676:3597978');
    expect(third.status).toBe('already-checked-in');
    expect(fx.markCheckedIn).toHaveBeenCalledTimes(1);
    expect(fx.printCalls).toHaveLength(1);

    // 4th scan using alternate QR format ("GOOGA263597978") for the SAME attendee: still NO second print!
    fx.advanceTime(10_000);
    const fourth = await fx.coordinator.handleScannedCode('GOOGA263597978');
    expect(fourth.status).toBe('already-checked-in');
    expect(fx.markCheckedIn).toHaveBeenCalledTimes(1);
    expect(fx.printCalls).toHaveLength(1);
  });

  it('preserves checked-in state even if a background attendee refresh returns stale is_checked_in=false', async () => {
    const fx = setupCoordinatorFixture({ printerConnected: true });
    await fx.printer.connect('serial');
    await fx.coordinator.loadAttendees();

    await fx.coordinator.handleScannedCode('133676:3597978');
    expect(fx.printCalls).toHaveLength(1);

    // Simulate stale API page cache returning is_checked_in: false on background refresh
    fx.serverAttendees[0].is_checked_in = false;
    await fx.coordinator.loadAttendees();

    fx.advanceTime(10_000);
    const rescan = await fx.coordinator.handleScannedCode('133676:3597978');
    expect(rescan.status).toBe('already-checked-in');
    expect(fx.printCalls).toHaveLength(1);
  });

  it('reloads attendee list on cache miss to catch last-minute walk-in registrations', async () => {
    const fx = setupCoordinatorFixture({ printerConnected: true });
    await fx.printer.connect('serial');
    await fx.coordinator.loadAttendees();

    // New attendee registers after scanner opened
    fx.serverAttendees.push({
      id: 7777777,
      first_name: 'Nowa',
      last_name: 'Osoba',
      is_checked_in: false,
    });

    const outcome = await fx.coordinator.handleScannedCode('133676:7777777');
    expect(outcome.status).toBe('checked-in-printed');
    expect(fx.fetchAllAttendees).toHaveBeenCalledTimes(2);
    expect(fx.printCalls).toHaveLength(1);
  });

  it('clears scan cooldown and skips printing when Bevy check-in HTTP request fails, allowing immediate retry', async () => {
    const fx = setupCoordinatorFixture({ printerConnected: true });
    await fx.printer.connect('serial');
    await fx.coordinator.loadAttendees();

    fx.markCheckedIn.mockRejectedValueOnce(new Error('PUT /api/attendee/checkin/ → 503'));

    const failedAttempt = await fx.coordinator.handleScannedCode('133676:3597978');
    expect(failedAttempt.status).toBe('checkin-error');
    expect(fx.printCalls).toHaveLength(0);

    // Immediate retry 300ms later (well inside 4000ms) succeeds because failed scan cleared cooldown!
    fx.advanceTime(300);
    const retryAttempt = await fx.coordinator.handleScannedCode('133676:3597978');
    expect(retryAttempt.status).toBe('checked-in-printed');
    expect(fx.printCalls).toHaveLength(1);
  });

  it('completes Bevy check-in cleanly even when printer is not connected, staging badge for manual Reprint', async () => {
    const fx = setupCoordinatorFixture({ printerConnected: false });
    await fx.coordinator.loadAttendees();

    const outcome = await fx.coordinator.handleScannedCode('133676:3597978');
    expect(outcome.status).toBe('checked-in-print-error');
    if (outcome.status === 'checked-in-print-error') {
      expect(outcome.isNotConnected).toBe(true);
    }
    expect(fx.markCheckedIn).toHaveBeenCalledTimes(1);
    expect(fx.printCalls).toHaveLength(0);

    // Connect printer afterwards and click manual Reprint
    await fx.printer.connect('serial');
    const reprinted = await fx.printer.reprintLast(fx.configManager.get());
    expect(reprinted.mode).toBe('printed');
    expect(fx.printCalls).toHaveLength(1);
  });
});
