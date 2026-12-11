import { EventEmitter } from 'eventemitter3';
import {
  ConnectResult,
  DisconnectEvent,
  HeartbeatEvent,
  LabelType,
  PageColorType,
  PrinterModel,
  type EncodedImage,
  type NiimbotAbstractClient,
  type PrintOptions,
} from '@mmote/niimbluelib';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_CONFIG, type BadgePrinterConfig } from '../src/config';
import { NiimbotPrinterController, PrinterNotConnectedError } from '../src/printer';
import { createFakeCanvasFactory } from './helpers/fakeCanvas';

function createMockNiimbotClient() {
  const emitter = new EventEmitter();
  let connected = false;

  const mockPrintTask = {
    printInit: vi.fn(async () => undefined),
    printPage: vi.fn(async () => undefined),
    waitForPageFinished: vi.fn(async () => undefined),
    waitForFinished: vi.fn(async () => undefined),
    printEnd: vi.fn(async () => true),
  };

  const newPrintTask = vi.fn(
    (_taskName: string, _options?: Partial<PrintOptions>) => mockPrintTask,
  );

  const client = Object.assign(emitter, {
    protocol: {
      newPrintTask,
    },
    connect: vi.fn(async () => {
      connected = true;
      return {
        deviceName: 'Serial (VID:3513 PID:0002)',
        result: ConnectResult.ConnectedV3,
      };
    }),
    disconnect: vi.fn(async () => {
      connected = false;
      emitter.emit('disconnect', new DisconnectEvent());
    }),
    isConnected: vi.fn(() => connected),
    getModelMetadata: vi.fn(() => ({
      model: PrinterModel.B1,
      id: [4096],
      dpi: 203,
      printDirection: 'top' as const,
      paperTypes: [LabelType.WithGaps, LabelType.Black, LabelType.Transparent],
      densityMin: 1,
      densityMax: 5,
      densityDefault: 3,
    })),
    getPrinterInfo: vi.fn(() => ({
      batteryPercents: 85,
      printheadWidth: 384,
    })),
    getPrintTaskType: vi.fn(() => 'B1' as const),
    setHeartbeatInterval: vi.fn(),
    setHeartbeatMaxFails: vi.fn(),
    startHeartbeat: vi.fn(),
    stopHeartbeat: vi.fn(),
    simulateUnexpectedDisconnect() {
      connected = false;
      emitter.emit('disconnect', new DisconnectEvent());
    },
    simulateHeartbeat(batteryPercents: number) {
      emitter.emit('heartbeat', new HeartbeatEvent({ batteryPercents } as never));
    },
  });

  return {
    client: client as unknown as NiimbotAbstractClient & {
      simulateUnexpectedDisconnect: () => void;
      simulateHeartbeat: (batteryPercents: number) => void;
      startHeartbeat: ReturnType<typeof vi.fn>;
      stopHeartbeat: ReturnType<typeof vi.fn>;
      connect: ReturnType<typeof vi.fn>;
      disconnect: ReturnType<typeof vi.fn>;
    },
    mockPrintTask,
    newPrintTask,
  };
}

describe('NiimbotPrinterController (@mmote/niimbluelib lifecycle)', () => {
  it('connects cleanly, starts heartbeat, tracks battery updates, and disconnects on request', async () => {
    const mock = createMockNiimbotClient();
    const { createCanvas } = createFakeCanvasFactory();

    const controller = new NiimbotPrinterController({
      createClient: async () => ({
        client: mock.client,
        connect: () => mock.client.connect(),
      }),
      renderOptions: { createCanvas },
    });

    expect(controller.isConnected()).toBe(false);
    const ok = await controller.connect('serial');

    expect(ok).toBe(true);
    expect(controller.isConnected()).toBe(true);
    expect(mock.client.startHeartbeat).toHaveBeenCalledTimes(1);
    expect(controller.getSnapshot().status).toBe('connected');
    expect(controller.getSnapshot().batteryPercent).toBe(85);
    expect(controller.getSnapshot().deviceName).toContain('Niimbot B1');

    mock.client.simulateHeartbeat(72);
    expect(controller.getSnapshot().batteryPercent).toBe(72);

    await controller.disconnect();
    expect(controller.isConnected()).toBe(false);
    expect(controller.getSnapshot().status).toBe('disconnected');
  });

  it('handles user cancelling the browser USB picker dialog gracefully without entering error state', async () => {
    const { createCanvas } = createFakeCanvasFactory();
    const mock = createMockNiimbotClient();

    const controller = new NiimbotPrinterController({
      createClient: async () => ({
        client: mock.client,
        connect: async () => {
          const cancelErr = new Error('No port selected by the user.');
          cancelErr.name = 'NotFoundError';
          throw cancelErr;
        },
      }),
      renderOptions: { createCanvas },
    });

    const connected = await controller.connect('serial');
    expect(connected).toBe(false);
    expect(controller.getSnapshot().status).toBe('disconnected');
    expect(controller.getSnapshot().lastError).toBeNull();
  });

  it('executes full B1 print sequence (printInit -> printPage -> waitForPageFinished -> waitForFinished -> printEnd)', async () => {
    const mock = createMockNiimbotClient();
    const { createCanvas } = createFakeCanvasFactory();
    const callOrder: string[] = [];

    mock.client.stopHeartbeat.mockImplementation(() => callOrder.push('stopHeartbeat'));
    mock.mockPrintTask.printInit.mockImplementation(async () => {
      callOrder.push('printInit');
    });
    mock.mockPrintTask.printPage.mockImplementation(async () => {
      callOrder.push('printPage');
    });
    mock.mockPrintTask.waitForPageFinished.mockImplementation(async () => {
      callOrder.push('waitForPageFinished');
    });
    mock.mockPrintTask.waitForFinished.mockImplementation(async () => {
      callOrder.push('waitForFinished');
    });
    mock.mockPrintTask.printEnd.mockImplementation(async () => {
      callOrder.push('printEnd');
      return true;
    });
    mock.client.startHeartbeat.mockImplementation(() => callOrder.push('startHeartbeat'));

    const fakeEncoded: EncodedImage = {
      cols: 384,
      rows: 240,
      pageColor: PageColorType.SingleColor,
      rowsData: [],
    };
    const encodeCanvas = vi.fn(() => fakeEncoded);

    const controller = new NiimbotPrinterController({
      createClient: async () => ({
        client: mock.client,
        connect: () => mock.client.connect(),
      }),
      encodeCanvas,
      renderOptions: { createCanvas },
    });

    await controller.connect('serial');
    callOrder.length = 0; // clear initial connect startHeartbeat

    const config: BadgePrinterConfig = {
      ...DEFAULT_CONFIG,
      density: 4,
      printDirection: 'top',
    };

    const result = await controller.printAttendeeBadge(
      { id: 10, firstName: 'Adam', lastName: 'Jóźwiak' },
      config,
    );

    expect(result.mode).toBe('printed');
    expect(encodeCanvas).toHaveBeenCalledWith(
      result.rendered.canvas,
      PageColorType.SingleColor,
      'top',
    );
    expect(mock.newPrintTask).toHaveBeenCalledWith(
      'B1',
      expect.objectContaining({
        totalPages: 1,
        density: 4,
        labelType: LabelType.WithGaps,
        pageColor: PageColorType.SingleColor,
      }),
    );
    expect(mock.mockPrintTask.printPage).toHaveBeenCalledWith(fakeEncoded, 1);

    expect(callOrder).toEqual([
      'stopHeartbeat',
      'printInit',
      'printPage',
      'waitForPageFinished',
      'waitForFinished',
      'printEnd',
      'startHeartbeat',
    ]);
    expect(controller.getSnapshot().status).toBe('connected');
  });

  it('always calls printEnd() in finally and resumes heartbeat even if printPage fails', async () => {
    const mock = createMockNiimbotClient();
    const { createCanvas } = createFakeCanvasFactory();
    mock.mockPrintTask.printPage.mockRejectedValueOnce(new Error('LackPaper'));

    const controller = new NiimbotPrinterController({
      createClient: async () => ({
        client: mock.client,
        connect: () => mock.client.connect(),
      }),
      encodeCanvas: () => ({
        cols: 384,
        rows: 240,
        pageColor: PageColorType.SingleColor,
        rowsData: [],
      }),
      renderOptions: { createCanvas },
    });

    await controller.connect('serial');

    await expect(
      controller.printAttendeeBadge({ id: 11, firstName: 'Jan', lastName: 'Kowalski' }, DEFAULT_CONFIG),
    ).rejects.toThrow('LackPaper');

    expect(mock.mockPrintTask.printEnd).toHaveBeenCalledTimes(1);
    expect(controller.getSnapshot().status).toBe('connected');
    expect(controller.getSnapshot().lastError).toBe('LackPaper');
  });

  it('supports Dry-Run mode without a connected printer and never sends hardware packets', async () => {
    const mock = createMockNiimbotClient();
    const { createCanvas } = createFakeCanvasFactory();
    const encodeCanvas = vi.fn();

    const controller = new NiimbotPrinterController({
      createClient: async () => ({
        client: mock.client,
        connect: () => mock.client.connect(),
      }),
      encodeCanvas,
      renderOptions: { createCanvas },
    });

    const dryRunConfig: BadgePrinterConfig = { ...DEFAULT_CONFIG, dryRun: true };
    const result = await controller.printAttendeeBadge(
      { id: 12, firstName: 'Adam', lastName: 'Sztamborski' },
      dryRunConfig,
    );

    expect(result.mode).toBe('dry-run');
    expect(result.rendered.dimensions.widthPx).toBe(384);
    expect(result.rendered.dimensions.heightPx).toBe(240);
    expect(encodeCanvas).not.toHaveBeenCalled();
    expect(mock.newPrintTask).not.toHaveBeenCalled();
    expect(controller.getSnapshot().lastAttendee?.lastName).toBe('Sztamborski');
  });

  it('handles unexpected USB cable disconnect gracefully and supports manual Reprint after reconnecting', async () => {
    const mock = createMockNiimbotClient();
    const { createCanvas } = createFakeCanvasFactory();

    const controller = new NiimbotPrinterController({
      createClient: async () => ({
        client: mock.client,
        connect: () => mock.client.connect(),
      }),
      encodeCanvas: () => ({
        cols: 384,
        rows: 240,
        pageColor: PageColorType.SingleColor,
        rowsData: [],
      }),
      renderOptions: { createCanvas },
    });

    await controller.connect('serial');

    // Simulate cable unplugged mid-event
    mock.client.simulateUnexpectedDisconnect();
    expect(controller.isConnected()).toBe(false);
    expect(controller.getSnapshot().status).toBe('disconnected');
    expect(controller.getSnapshot().lastError).toContain('rozłączona');

    // Attempted print while disconnected saves lastAttendee for Reprint and throws PrinterNotConnectedError
    await expect(
      controller.printAttendeeBadge({ id: 55, firstName: 'Adrian', lastName: 'Kocyk' }, DEFAULT_CONFIG),
    ).rejects.toBeInstanceOf(PrinterNotConnectedError);

    expect(controller.getSnapshot().lastAttendee?.firstName).toBe('Adrian');

    // Reconnect and click manual Reprint with updated density
    await controller.connect('serial');
    const reprinted = await controller.reprintLast({ ...DEFAULT_CONFIG, density: 5 });

    expect(reprinted.mode).toBe('printed');
    expect(reprinted.attendee.lastName).toBe('Kocyk');
    expect(mock.newPrintTask).toHaveBeenCalledWith(
      'B1',
      expect.objectContaining({ density: 5 }),
    );
  });
});
