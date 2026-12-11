import {
  ImageEncoder,
  NiimbotBluetoothClient,
  NiimbotSerialClient,
  PageColorType,
  type ConnectionInfo,
  type EncodedImage,
  type NiimbotAbstractClient,
  type PrintDirection,
  type PrintTaskName,
} from '@mmote/niimbluelib';
import type { BadgePrinterConfig, PrinterTransport } from './config';
import {
  NIIMBOT_B1_DPI,
  NIIMBOT_B1_MAX_PRINTHEAD_PX,
  renderBadgeLabel,
  type BadgeAttendee,
  type RenderBadgeOptions,
  type RenderedBadge,
} from './renderer';

export type PrinterConnectionStatus =
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'printing'
  | 'error';

export interface PrinterSnapshot {
  status: PrinterConnectionStatus;
  transport: PrinterTransport | null;
  deviceName: string | null;
  batteryPercent: number | null;
  printProgressPercent: number | null;
  lastError: string | null;
  lastAttendee: BadgeAttendee | null;
  lastRendered: RenderedBadge | null;
}

export interface PrintJobResult {
  mode: 'printed' | 'dry-run';
  attendee: BadgeAttendee;
  rendered: RenderedBadge;
}

export class PrinterNotConnectedError extends Error {
  constructor(message = 'Drukarka Niimbot B1 nie jest połączona.') {
    super(message);
    this.name = 'PrinterNotConnectedError';
  }
}

export interface PrinterControllerDeps {
  createClient?: (transport: PrinterTransport) => Promise<{
    client: NiimbotAbstractClient;
    connect: () => Promise<ConnectionInfo>;
  }>;
  encodeCanvas?: (
    canvas: HTMLCanvasElement,
    pageColor: PageColorType,
    printDirection: PrintDirection,
  ) => EncodedImage;
  renderOptions?: RenderBadgeOptions;
}

interface NavigatorWithHardware extends Navigator {
  serial?: {
    requestPort: () => Promise<SerialPort>;
  };
  bluetooth?: {
    requestDevice: (options: unknown) => Promise<BluetoothDevice>;
  };
}

function getHardwareNavigator(): NavigatorWithHardware {
  const pageNav =
    typeof unsafeWindow !== 'undefined' && unsafeWindow?.navigator
      ? (unsafeWindow.navigator as NavigatorWithHardware)
      : undefined;
  const localNav = typeof navigator !== 'undefined' ? (navigator as NavigatorWithHardware) : undefined;

  return {
    serial: localNav?.serial ?? pageNav?.serial,
    bluetooth: localNav?.bluetooth ?? pageNav?.bluetooth,
  } as NavigatorWithHardware;
}

function isUserCancelledPrompt(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const name = (err as { name?: string }).name;
  const msg = String((err as { message?: string }).message ?? '');
  return (
    name === 'NotFoundError' ||
    msg.includes('No port selected') ||
    msg.includes('User cancelled')
  );
}

async function defaultCreateClient(transport: PrinterTransport): Promise<{
  client: NiimbotAbstractClient;
  connect: () => Promise<ConnectionInfo>;
}> {
  const hwNav = getHardwareNavigator();

  if (transport === 'bluetooth') {
    if (!hwNav.bluetooth?.requestDevice) {
      throw new Error(
        'Web Bluetooth jest niedostępny w tej przeglądarce. Użyj Chrome / Edge / Brave przez HTTPS.',
      );
    }
    const client = new NiimbotBluetoothClient();
    return {
      client,
      connect: async () => {
        if (typeof navigator !== 'undefined' && (navigator as NavigatorWithHardware).bluetooth?.requestDevice) {
          return client.connect();
        }
        const authorizedDevice = await hwNav.bluetooth!.requestDevice({
          filters: [
            { namePrefix: 'B' },
            { services: ['e7810a71-73ae-499d-8c15-faa9aef0c3f2'] },
          ],
        });
        return client.connect({ authorizedDevice });
      },
    };
  }

  if (!hwNav.serial?.requestPort) {
    throw new Error(
      'Web Serial (USB) jest niedostępny w tej przeglądarce. Użyj Chrome / Edge / Brave przez HTTPS.',
    );
  }
  const client = new NiimbotSerialClient();
  return {
    client,
    connect: async () => {
      const authorizedPort = await hwNav.serial!.requestPort();
      return client.connect({ authorizedPort });
    },
  };
}

/**
 * Manages a persistent connection to a Niimbot B1 printer and executes
 * serialized single-page badge print jobs (plus dry-run preview & manual reprint).
 */
export class NiimbotPrinterController {
  private client: NiimbotAbstractClient | null = null;
  private status: PrinterConnectionStatus = 'disconnected';
  private activeTransport: PrinterTransport | null = null;
  private deviceName: string | null = null;
  private batteryPercent: number | null = null;
  private printProgressPercent: number | null = null;
  private lastError: string | null = null;
  private lastAttendee: BadgeAttendee | null = null;
  private lastRendered: RenderedBadge | null = null;
  private printChain: Promise<void> = Promise.resolve();

  private readonly createClient: NonNullable<PrinterControllerDeps['createClient']>;
  private readonly encodeCanvas: NonNullable<PrinterControllerDeps['encodeCanvas']>;
  private readonly renderOptions: RenderBadgeOptions;
  private readonly listeners = new Set<(snapshot: PrinterSnapshot) => void>();

  constructor(deps: PrinterControllerDeps = {}) {
    this.createClient = deps.createClient ?? defaultCreateClient;
    this.encodeCanvas =
      deps.encodeCanvas ??
      ((canvas, pageColor, direction) => ImageEncoder.encodeCanvas(canvas, pageColor, direction));
    this.renderOptions = deps.renderOptions ?? {};
  }

  getSnapshot(): PrinterSnapshot {
    return {
      status: this.status,
      transport: this.activeTransport,
      deviceName: this.deviceName,
      batteryPercent: this.batteryPercent,
      printProgressPercent: this.printProgressPercent,
      lastError: this.lastError,
      lastAttendee: this.lastAttendee ? { ...this.lastAttendee } : null,
      lastRendered: this.lastRendered,
    };
  }

  isConnected(): boolean {
    return Boolean(this.client?.isConnected()) && (this.status === 'connected' || this.status === 'printing');
  }

  subscribe(listener: (snapshot: PrinterSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emitChange(): void {
    const snap = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snap);
    }
  }

  /**
   * Initiates a connection to the Niimbot B1 printer.
   * Must be invoked from a direct user gesture (click event) to satisfy browser security prompts.
   */
  async connect(transport: PrinterTransport = 'serial'): Promise<boolean> {
    if (this.status === 'connecting' || this.status === 'printing') {
      return this.isConnected();
    }

    if (this.client) {
      await this.disconnect();
    }

    this.status = 'connecting';
    this.activeTransport = transport;
    this.lastError = null;
    this.emitChange();

    let candidateClient: NiimbotAbstractClient | null = null;
    try {
      const { client, connect } = await this.createClient(transport);
      candidateClient = client;
      this.attachClientListeners(client);

      const info = await connect();
      this.client = client;

      const modelMeta = client.getModelMetadata();
      const printerInfo = client.getPrinterInfo();
      this.deviceName = modelMeta?.model
        ? `Niimbot ${modelMeta.model}${info.deviceName ? ` (${info.deviceName})` : ''}`
        : info.deviceName || 'Niimbot B1';
      this.batteryPercent = printerInfo.batteryPercents ?? null;

      // Keep connection alive across registration waves & monitor disconnect / battery
      client.setHeartbeatInterval(3000);
      client.setHeartbeatMaxFails(4);
      client.startHeartbeat();

      this.status = 'connected';
      this.lastError = null;
      this.emitChange();
      return true;
    } catch (err) {
      if (candidateClient) {
        this.teardownClient(candidateClient);
        await candidateClient.disconnect().catch(() => undefined);
      }
      this.client = null;
      this.deviceName = null;
      this.batteryPercent = null;

      if (isUserCancelledPrompt(err)) {
        this.status = 'disconnected';
        this.activeTransport = null;
        this.lastError = null;
        this.emitChange();
        return false;
      }

      const message = err instanceof Error ? err.message : String(err);
      this.status = 'error';
      this.lastError = message;
      this.emitChange();
      throw err;
    }
  }

  private teardownClient(client: NiimbotAbstractClient): void {
    try {
      client.stopHeartbeat();
    } catch {
      // Ignore heartbeat stop errors
    }
    const maybeRemovable = client as unknown as { removeAllListeners?: () => void };
    if (typeof maybeRemovable.removeAllListeners === 'function') {
      maybeRemovable.removeAllListeners();
    }
  }

  /**
   * Cleanly disconnects from the active Niimbot B1 printer.
   */
  async disconnect(): Promise<void> {
    const active = this.client;
    this.client = null;
    if (active) {
      this.teardownClient(active);
      try {
        await active.disconnect();
      } catch {
        // Ignore transport teardown errors on already-closed ports
      }
    }
    this.status = 'disconnected';
    this.activeTransport = null;
    this.deviceName = null;
    this.batteryPercent = null;
    this.printProgressPercent = null;
    this.lastError = null;
    this.emitChange();
  }

  private attachClientListeners(client: NiimbotAbstractClient): void {
    client.on('disconnect', () => {
      if (this.client !== client) return;
      this.client = null;
      this.teardownClient(client);
      this.status = 'disconnected';
      this.deviceName = null;
      this.batteryPercent = null;
      this.printProgressPercent = null;
      this.lastError = 'Drukarka została rozłączona. Podłącz ją ponownie.';
      this.emitChange();
    });

    client.on('heartbeat', (evt) => {
      if (this.client !== client) return;
      if (typeof evt.data?.batteryPercents === 'number') {
        this.batteryPercent = evt.data.batteryPercents;
        this.emitChange();
      }
    });

    client.on('printpacketprogress', (evt) => {
      if (this.client !== client) return;
      this.printProgressPercent = evt.progress;
      this.emitChange();
    });
  }

  /**
   * Renders a preview canvas for an attendee without storing or printing if desired,
   * or updates the live preview state in dry-run / test preview workflows.
   */
  renderPreview(attendee: BadgeAttendee, config: BadgePrinterConfig): RenderedBadge {
    const modelMeta = this.client?.getModelMetadata();
    const printerInfo = this.client?.getPrinterInfo();

    const rendered = renderBadgeLabel(attendee, config, {
      ...this.renderOptions,
      dpi: modelMeta?.dpi ?? this.renderOptions.dpi ?? NIIMBOT_B1_DPI,
      maxPrintheadPx:
        printerInfo?.printheadWidth ??
        this.renderOptions.maxPrintheadPx ??
        NIIMBOT_B1_MAX_PRINTHEAD_PX,
    });

    this.lastAttendee = { ...attendee };
    this.lastRendered = rendered;
    this.emitChange();
    return rendered;
  }

  /**
   * Renders and prints a badge for an attendee (or completes a dry-run preview when `config.dryRun` is enabled).
   */
  async printAttendeeBadge(
    attendee: BadgeAttendee,
    config: BadgePrinterConfig,
  ): Promise<PrintJobResult> {
    const rendered = this.renderPreview(attendee, config);

    if (config.dryRun) {
      return {
        mode: 'dry-run',
        attendee,
        rendered,
      };
    }

    if (!this.client || !this.client.isConnected()) {
      throw new PrinterNotConnectedError();
    }

    // Serialize hardware print jobs so two rapid triggers never overlap packets
    const runJob = async (): Promise<PrintJobResult> => {
      const client = this.client;
      if (!client || !client.isConnected()) {
        throw new PrinterNotConnectedError();
      }

      this.status = 'printing';
      this.printProgressPercent = 0;
      this.lastError = null;
      this.emitChange();

      // Pause background heartbeat timer during active raster/status packet exchange
      client.stopHeartbeat();

      const encoded = this.encodeCanvas(
        rendered.canvas,
        PageColorType.SingleColor,
        config.printDirection,
      );
      const taskName: PrintTaskName = client.getPrintTaskType() ?? 'B1';
      const printTask = client.protocol.newPrintTask(taskName, {
        totalPages: 1,
        density: config.density,
        labelType: config.labelType,
        pageColor: PageColorType.SingleColor,
        statusPollIntervalMs: 300,
        statusTimeoutMs: 8_000,
        pageTimeoutMs: 10_000,
      });

      try {
        await printTask.printInit();
        await printTask.printPage(encoded, 1);
        await printTask.waitForPageFinished();
        await printTask.waitForFinished();

        return {
          mode: 'printed',
          attendee,
          rendered,
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        this.lastError = message;
        throw err;
      } finally {
        await printTask.printEnd().catch(() => false);
        this.printProgressPercent = null;
        if (this.client === client && client.isConnected()) {
          this.status = 'connected';
          client.startHeartbeat();
        } else if (this.client === null) {
          this.status = 'disconnected';
        }
        this.emitChange();
      }
    };

    const jobPromise = this.printChain.then(runJob, runJob);
    this.printChain = jobPromise.then(
      () => undefined,
      () => undefined,
    );
    return jobPromise;
  }

  /**
   * Re-renders (using the latest settings) and reprints the most recently checked-in/scanned attendee.
   */
  async reprintLast(config: BadgePrinterConfig): Promise<PrintJobResult> {
    if (!this.lastAttendee) {
      throw new Error('Brak ostatniego uczestnika do ponownego wydruku.');
    }
    return this.printAttendeeBadge(this.lastAttendee, config);
  }
}
