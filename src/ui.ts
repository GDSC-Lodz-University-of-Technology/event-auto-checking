import { LabelType, type PrintDirection } from '@mmote/niimbluelib';
import {
  DEFAULT_CONFIG,
  FONT_SIZE_PRESETS_PX,
  sanitizeFontSizeOption,
  type BadgePrinterConfig,
  type ConfigManager,
  type FontSizeOption,
  type PrinterTransport,
} from './config';
import {
  SUPPORTED_LOCALES,
  getTranslations,
  sanitizeLocale,
  type Translations,
} from './i18n';
import { formatAttendeeDisplayName, type CheckInCoordinator, type ScanOutcome } from './checkin';
import type { NiimbotPrinterController, PrinterSnapshot } from './printer';
import { QrFrameDecoder } from './qrDecoder';
import type { BadgeAttendee, RenderedBadge } from './renderer';

const SCAN_IDLE_DELAY_MS = 180;
const SCAN_PAUSED_DELAY_MS = 250;
const REFRESH_MS = 60_000;

type StatusKind = 'info' | 'ok' | 'warn' | 'err';

const UI_STYLES = `
  #gdgqr-dock {
    position: fixed;
    right: 20px;
    bottom: 20px;
    z-index: 99999;
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    transform: translateZ(0);
    contain: layout style;
  }
  .gdgqr-dock-btn, .gdgqr-btn, .gdgqr-input, .gdgqr-select,
  #gdgqr-overlay, #gdgqr-topbar, #gdgqr-scanner-card, #gdgqr-preview-card,
  #gdgqr-status, #gdgqr-settings-backdrop, #gdgqr-settings-modal {
    box-sizing: border-box;
  }
  .gdgqr-dock-btn {
    padding: 11px 16px;
    border-radius: 10px;
    border: 0;
    cursor: pointer;
    font: 600 14px/1.2 system-ui, sans-serif;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: transform 0.1s ease, opacity 0.15s ease;
  }
  .gdgqr-dock-btn:hover { transform: translateY(-1px); }
  #gdgqr-open-btn { background: #1a73e8; color: #ffffff; }
  #gdgqr-dock-printer {
    background: #1f2937;
    color: #f9fafb;
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-size: 13px;
    padding: 10px 13px;
  }
  #gdgqr-dock-settings {
    background: #1f2937;
    color: #f9fafb;
    border: 1px solid rgba(255, 255, 255, 0.16);
    padding: 10px 12px;
  }

  #gdgqr-overlay {
    position: fixed;
    inset: 0;
    z-index: 99998;
    background: rgba(10, 14, 23, 0.98);
    display: none;
    flex-direction: column;
    padding: 16px 20px;
    gap: 14px;
    color: #f8fafc;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    overflow-y: auto;
    transform: translateZ(0);
    contain: layout style;
  }
  #gdgqr-topbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: min(1240px, 100%);
    margin: 0 auto;
    padding: 10px 14px;
    background: rgba(30, 41, 59, 0.85);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 12px;
  }
  .gdgqr-topbar-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  #gdgqr-printer-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 12px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid rgba(148, 163, 184, 0.25);
  }
  .gdgqr-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    display: inline-block;
    background: #94a3b8;
  }
  .gdgqr-dot.connected { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
  .gdgqr-dot.connecting, .gdgqr-dot.printing { background: #f59e0b; box-shadow: 0 0 8px #f59e0b; }
  .gdgqr-dot.error { background: #ef4444; box-shadow: 0 0 8px #ef4444; }

  .gdgqr-btn {
    padding: 8px 13px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.22);
    background: rgba(51, 65, 85, 0.85);
    color: #f8fafc;
    font: 600 13px/1.2 system-ui, sans-serif;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .gdgqr-btn:hover:not(:disabled) { background: rgba(71, 85, 105, 0.95); }
  .gdgqr-btn:disabled { opacity: 0.45; cursor: not-allowed; }
  .gdgqr-btn.primary { background: #1a73e8; border-color: #3b82f6; }
  .gdgqr-btn.primary:hover:not(:disabled) { background: #1557b0; }
  .gdgqr-btn.danger { background: #991b1b; border-color: #ef4444; }
  .gdgqr-btn.dryrun-on { background: #7c3aed; border-color: #a78bfa; color: #ffffff; }

  #gdgqr-workspace {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(320px, 1fr);
    gap: 16px;
    width: min(1240px, 100%);
    margin: auto;
    align-items: start;
  }
  @media (max-width: 960px) {
    #gdgqr-workspace { grid-template-columns: 1fr; }
  }

  #gdgqr-scanner-card, #gdgqr-preview-card {
    background: rgba(30, 41, 59, 0.78);
    border: 1px solid rgba(148, 163, 184, 0.2);
    border-radius: 14px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  #gdgqr-video-wrap {
    width: 100%;
    background: #020617;
    border-radius: 10px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 300px;
  }
  #gdgqr-overlay video {
    width: 100%;
    max-height: 54vh;
    object-fit: contain;
    display: block;
    transform: translateZ(0);
  }
  #gdgqr-status {
    width: 100%;
    padding: 18px 20px;
    border-radius: 11px;
    text-align: center;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.35;
    word-break: break-word;
  }
  #gdgqr-status.info { background: #334155; color: #f8fafc; }
  #gdgqr-status.ok   { background: #15803d; color: #ffffff; }
  #gdgqr-status.warn { background: #d97706; color: #ffffff; }
  #gdgqr-status.err  { background: #b91c1c; color: #ffffff; }

  .gdgqr-card-title {
    font-size: 14px;
    font-weight: 700;
    color: #e2e8f0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  #gdgqr-sticker-stage {
    background: #0f172a;
    border: 1px dashed rgba(148, 163, 184, 0.35);
    border-radius: 10px;
    padding: 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 190px;
  }
  #gdgqr-preview-canvas {
    background: #ffffff;
    border-radius: 6px;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
    max-width: 100%;
    height: auto;
    image-rendering: pixelated;
  }
  #gdgqr-preview-empty {
    color: #94a3b8;
    font-size: 13px;
    text-align: center;
  }
  #gdgqr-preview-meta {
    font-size: 12px;
    color: #cbd5e1;
    line-height: 1.45;
    background: rgba(15, 23, 42, 0.65);
    padding: 8px 10px;
    border-radius: 8px;
  }

  #gdgqr-fontsize-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    background: rgba(15, 23, 42, 0.55);
    border: 1px solid rgba(148, 163, 184, 0.22);
    padding: 8px 10px;
    border-radius: 8px;
  }

  #gdgqr-test-box {
    border-top: 1px solid rgba(148, 163, 184, 0.2);
    padding-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .gdgqr-input-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }
  .gdgqr-input, .gdgqr-select {
    width: 100%;
    padding: 7px 10px;
    border-radius: 7px;
    border: 1px solid rgba(148, 163, 184, 0.35);
    background: #0f172a;
    color: #f8fafc;
    font: 13px system-ui, sans-serif;
  }
  .gdgqr-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .gdgqr-chip {
    padding: 4px 8px;
    border-radius: 6px;
    border: 1px solid rgba(148, 163, 184, 0.28);
    background: rgba(15, 23, 42, 0.75);
    color: #cbd5e1;
    font-size: 11px;
    cursor: pointer;
  }
  .gdgqr-chip:hover { background: rgba(51, 65, 85, 0.9); color: #ffffff; }

  /* Settings modal */
  #gdgqr-settings-backdrop {
    position: fixed;
    inset: 0;
    z-index: 100000;
    background: rgba(2, 6, 23, 0.78);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    font-family: system-ui, -apple-system, sans-serif;
  }
  #gdgqr-settings-modal {
    width: min(540px, 100%);
    max-height: 90vh;
    overflow-y: auto;
    background: #1e293b;
    color: #f8fafc;
    border: 1px solid rgba(148, 163, 184, 0.3);
    border-radius: 14px;
    padding: 20px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .gdgqr-field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    font-size: 13px;
  }
  .gdgqr-field label {
    font-weight: 600;
    color: #e2e8f0;
  }
  .gdgqr-field small {
    color: #94a3b8;
    font-size: 11.5px;
  }
  .gdgqr-check-field {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 13px;
    cursor: pointer;
  }
`;

export interface CheckInUiDeps {
  configManager: ConfigManager;
  printer: NiimbotPrinterController;
  coordinator: CheckInCoordinator;
}

export class CheckInDeskUi {
  private readonly configManager: ConfigManager;
  private readonly printer: NiimbotPrinterController;
  private readonly coordinator: CheckInCoordinator;

  private dockEl!: HTMLDivElement;
  private dockOpenBtn!: HTMLButtonElement;
  private dockSettingsBtn!: HTMLButtonElement;
  private overlayEl!: HTMLDivElement;
  private videoEl!: HTMLVideoElement;
  private statusEl!: HTMLDivElement;
  private printerDotEl!: HTMLSpanElement;
  private printerLabelEl!: HTMLSpanElement;
  private dockPrinterBtn!: HTMLButtonElement;
  private connectBtn!: HTMLButtonElement;
  private reprintBtn!: HTMLButtonElement;
  private dryRunBtn!: HTMLButtonElement;
  private previewCanvasEl!: HTMLCanvasElement;
  private previewEmptyEl!: HTMLDivElement;
  private previewMetaEl!: HTMLDivElement;
  private overrideFontSizeSelect!: HTMLSelectElement;
  private resetFontSizeBtn!: HTMLButtonElement;
  private testFirstInput!: HTMLInputElement;
  private testLastInput!: HTMLInputElement;
  private settingsBackdropEl!: HTMLDivElement;

  private readonly qrDecoder = new QrFrameDecoder();

  private audioCtx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private scanTimer: number | null = null;
  private refreshTimer: number | null = null;
  private readonly pendingTimeouts = new Set<number>();
  private openSessionId = 0;
  private scannerActive = false;
  private settingsOpen = false;
  private mounted = false;
  private disposed = false;

  private unsubscribePrinter: (() => void) | null = null;
  private unsubscribeConfig: (() => void) | null = null;
  private keydownHandler: ((e: KeyboardEvent) => void) | null = null;
  private static stylesInjected = false;

  constructor(deps: CheckInUiDeps) {
    this.configManager = deps.configManager;
    this.printer = deps.printer;
    this.coordinator = deps.coordinator;
  }

  private ensureStylesInjected(): void {
    if (CheckInDeskUi.stylesInjected && document.getElementById('gdgqr-styles')) {
      return;
    }
    if (typeof GM_addStyle === 'function') {
      try {
        const el = GM_addStyle(UI_STYLES);
        if (el) {
          el.id = 'gdgqr-styles';
          el.setAttribute('data-darkreader-ignore', '');
        }
        CheckInDeskUi.stylesInjected = true;
        return;
      } catch {
        // Fallback to standard <style> tag
      }
    }
    const styleEl = document.createElement('style');
    styleEl.id = 'gdgqr-styles';
    styleEl.setAttribute('data-darkreader-ignore', '');
    styleEl.textContent = UI_STYLES;
    (document.head || document.documentElement).appendChild(styleEl);
    CheckInDeskUi.stylesInjected = true;
  }

  mount(): void {
    if (this.mounted || this.disposed) {
      return;
    }
    this.mounted = true;
    this.ensureStylesInjected();

    this.buildDock();
    this.buildOverlay();
    this.buildSettingsModal();

    this.unsubscribePrinter = this.printer.subscribe((snap) => this.syncPrinterState(snap));
    this.unsubscribeConfig = this.configManager.subscribe((cfg) => this.syncConfigState(cfg));
    this.syncConfigState(this.configManager.get());
    this.syncPrinterState(this.printer.getSnapshot());

    this.keydownHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (this.settingsBackdropEl.style.display === 'flex') {
          this.closeSettings();
        } else if (this.overlayEl.style.display === 'flex') {
          this.closeScanner();
        }
      }
    };
    document.addEventListener('keydown', this.keydownHandler);
  }

  unmount(): void {
    if (this.disposed) {
      return;
    }
    this.disposed = true;
    this.mounted = false;
    this.closeScanner();

    this.unsubscribePrinter?.();
    this.unsubscribePrinter = null;
    this.unsubscribeConfig?.();
    this.unsubscribeConfig = null;

    if (this.keydownHandler) {
      document.removeEventListener('keydown', this.keydownHandler);
      this.keydownHandler = null;
    }

    if (this.audioCtx) {
      const ctx = this.audioCtx;
      this.audioCtx = null;
      if (typeof ctx.close === 'function') {
        void ctx.close().catch(() => undefined);
      }
    }

    if (this.previewCanvasEl) {
      this.previewCanvasEl.width = 0;
      this.previewCanvasEl.height = 0;
    }

    this.dockEl?.remove();
    this.overlayEl?.remove();
    this.settingsBackdropEl?.remove();
  }

  private t(): Translations {
    return getTranslations(this.configManager.get().locale);
  }

  private buildDock(): void {
    const t = this.t();
    const dock = document.createElement('div');
    dock.id = 'gdgqr-dock';
    this.dockEl = dock;

    this.dockOpenBtn = document.createElement('button');
    this.dockOpenBtn.id = 'gdgqr-open-btn';
    this.dockOpenBtn.className = 'gdgqr-dock-btn';
    this.dockOpenBtn.textContent = t.dockOpenScanner;
    this.dockOpenBtn.addEventListener('click', () => void this.openScanner());

    this.dockPrinterBtn = document.createElement('button');
    this.dockPrinterBtn.id = 'gdgqr-dock-printer';
    this.dockPrinterBtn.className = 'gdgqr-dock-btn';
    this.dockPrinterBtn.title = t.dockPrinterTooltip;
    this.dockPrinterBtn.addEventListener('click', () => void this.togglePrinterConnection());

    this.dockSettingsBtn = document.createElement('button');
    this.dockSettingsBtn.id = 'gdgqr-dock-settings';
    this.dockSettingsBtn.className = 'gdgqr-dock-btn';
    this.dockSettingsBtn.textContent = '⚙️';
    this.dockSettingsBtn.title = t.dockSettingsTooltip;
    this.dockSettingsBtn.addEventListener('click', () => this.openSettings());

    dock.append(this.dockOpenBtn, this.dockPrinterBtn, this.dockSettingsBtn);
    document.body.appendChild(dock);
  }

  private buildOverlay(): void {
    const t = this.t();
    this.overlayEl = document.createElement('div');
    this.overlayEl.id = 'gdgqr-overlay';
    this.overlayEl.innerHTML = `
      <div id="gdgqr-topbar">
        <div class="gdgqr-topbar-group">
          <div id="gdgqr-printer-pill"><span class="gdgqr-dot"></span><span>${t.printerDisconnected}</span></div>
          <button type="button" class="gdgqr-btn primary" id="gdgqr-connect-btn"></button>
          <button type="button" class="gdgqr-btn" id="gdgqr-reprint-btn" disabled>${t.btnReprint}</button>
        </div>
        <div class="gdgqr-topbar-group">
          <button type="button" class="gdgqr-btn" id="gdgqr-dryrun-btn"></button>
          <button type="button" class="gdgqr-btn" id="gdgqr-settings-btn">${t.btnSettings}</button>
          <button type="button" class="gdgqr-btn" id="gdgqr-close-btn">${t.btnCloseEsc}</button>
        </div>
      </div>

      <div id="gdgqr-workspace">
        <div id="gdgqr-scanner-card">
          <div class="gdgqr-card-title">
            <span id="gdgqr-scanner-title">${t.scannerTitle}</span>
            <span id="gdgqr-scanner-subtitle" style="font-size:12px;color:#94a3b8;font-weight:500">${t.scannerSubtitle}</span>
          </div>
          <div id="gdgqr-video-wrap">
            <video playsinline muted></video>
          </div>
          <div id="gdgqr-status" class="info">${t.statusStart}</div>
        </div>

        <div id="gdgqr-preview-card">
          <div class="gdgqr-card-title">
            <span id="gdgqr-preview-title">${t.previewTitle}</span>
            <span id="gdgqr-preview-dim-badge" style="font-size:12px;color:#94a3b8;font-weight:500">50×30 mm</span>
          </div>
          <div id="gdgqr-sticker-stage">
            <canvas id="gdgqr-preview-canvas" style="display:none"></canvas>
            <div id="gdgqr-preview-empty">${t.previewEmpty}</div>
          </div>
          <div id="gdgqr-preview-meta">${t.previewWaiting}</div>

          <div id="gdgqr-fontsize-bar">
            <label id="gdgqr-fontsize-label" for="gdgqr-override-fontsize" style="font-size:12px;font-weight:600;color:#cbd5e1;white-space:nowrap">
              ${t.fontSizeLabel}
            </label>
            <select id="gdgqr-override-fontsize" class="gdgqr-select" style="flex:1;min-width:155px"></select>
            <button type="button" class="gdgqr-btn" id="gdgqr-reset-fontsize-btn" disabled title="${t.fontSizeResetTooltip}">
              ${t.fontSizeResetBtn}
            </button>
          </div>

          <div id="gdgqr-test-box">
            <div id="gdgqr-test-box-title" style="font-size:12px;font-weight:600;color:#cbd5e1">${t.testBoxTitle}</div>
            <div class="gdgqr-chip-row">
              <button type="button" class="gdgqr-chip" data-first="Adam" data-last="Jóźwiak">Adam Jóźwiak</button>
              <button type="button" class="gdgqr-chip" data-first="Grzegorz" data-last="Brzęczyszczykiewicz">Grzegorz Brzęczyszczykiewicz</button>
              <button type="button" class="gdgqr-chip" data-first="Aleksandra" data-last="Kowalska-Nowakowska">Aleksandra Kowalska-Nowakowska</button>
            </div>
            <div class="gdgqr-input-row">
              <input type="text" class="gdgqr-input" id="gdgqr-test-first" placeholder="${t.testFirstPlaceholder}" value="Adam" />
              <input type="text" class="gdgqr-input" id="gdgqr-test-last" placeholder="${t.testLastPlaceholder}" value="Jóźwiak" />
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="gdgqr-btn" id="gdgqr-test-preview-btn">${t.btnTestPreview}</button>
              <button type="button" class="gdgqr-btn primary" id="gdgqr-test-print-btn">${t.btnTestPrint}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.overlayEl);

    this.videoEl = this.overlayEl.querySelector('video')!;
    this.statusEl = this.overlayEl.querySelector('#gdgqr-status')!;
    const pillSpans = this.overlayEl.querySelectorAll<HTMLSpanElement>('#gdgqr-printer-pill > span');
    this.printerDotEl = pillSpans[0];
    this.printerLabelEl = pillSpans[1];
    this.connectBtn = this.overlayEl.querySelector('#gdgqr-connect-btn')!;
    this.reprintBtn = this.overlayEl.querySelector('#gdgqr-reprint-btn')!;
    this.dryRunBtn = this.overlayEl.querySelector('#gdgqr-dryrun-btn')!;
    this.previewCanvasEl = this.overlayEl.querySelector('#gdgqr-preview-canvas')!;
    this.previewEmptyEl = this.overlayEl.querySelector('#gdgqr-preview-empty')!;
    this.previewMetaEl = this.overlayEl.querySelector('#gdgqr-preview-meta')!;
    this.overrideFontSizeSelect = this.overlayEl.querySelector('#gdgqr-override-fontsize')!;
    this.resetFontSizeBtn = this.overlayEl.querySelector('#gdgqr-reset-fontsize-btn')!;
    this.testFirstInput = this.overlayEl.querySelector('#gdgqr-test-first')!;
    this.testLastInput = this.overlayEl.querySelector('#gdgqr-test-last')!;

    this.connectBtn.addEventListener('click', () => void this.togglePrinterConnection());
    this.reprintBtn.addEventListener('click', () => void this.handleManualReprint());
    this.dryRunBtn.addEventListener('click', () => {
      const next = !this.configManager.get().dryRun;
      this.configManager.update({ dryRun: next });
    });
    this.overlayEl.querySelector('#gdgqr-settings-btn')!.addEventListener('click', () => this.openSettings());
    this.overlayEl.querySelector('#gdgqr-close-btn')!.addEventListener('click', () => this.closeScanner());

    this.overrideFontSizeSelect.addEventListener('change', () => {
      const selected = sanitizeFontSizeOption(this.overrideFontSizeSelect.value);
      this.configManager.setFontSizeOverride(selected);
      const lastAttendee = this.printer.getSnapshot().lastAttendee;
      if (lastAttendee) {
        this.printer.renderPreview(lastAttendee, this.configManager.getEffectiveConfig());
      }
    });

    this.resetFontSizeBtn.addEventListener('click', () => {
      this.configManager.resetFontSizeOverride();
      const lastAttendee = this.printer.getSnapshot().lastAttendee;
      if (lastAttendee) {
        this.printer.renderPreview(lastAttendee, this.configManager.getEffectiveConfig());
      }
    });

    this.overlayEl.querySelectorAll<HTMLButtonElement>('.gdgqr-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        this.testFirstInput.value = chip.dataset.first ?? '';
        this.testLastInput.value = chip.dataset.last ?? '';
        this.handleTestPreview();
      });
    });

    this.overlayEl
      .querySelector('#gdgqr-test-preview-btn')!
      .addEventListener('click', () => this.handleTestPreview());
    this.overlayEl
      .querySelector('#gdgqr-test-print-btn')!
      .addEventListener('click', () => void this.handleTestPrint());
  }

  private buildSettingsModal(): void {
    const t = this.t();
    this.settingsBackdropEl = document.createElement('div');
    this.settingsBackdropEl.id = 'gdgqr-settings-backdrop';
    this.settingsBackdropEl.innerHTML = `
      <div id="gdgqr-settings-modal" role="dialog" aria-modal="true">
        <div class="gdgqr-card-title" style="font-size:16px">
          <span id="gdgqr-settings-title">${t.settingsTitle}</span>
          <button type="button" class="gdgqr-btn" id="gdgqr-cfg-close">✕</button>
        </div>

        <div class="gdgqr-field">
          <label id="gdgqr-lbl-locale" for="gdgqr-cfg-locale">${t.cfgLanguageLabel}</label>
          <select id="gdgqr-cfg-locale" class="gdgqr-select">
            ${SUPPORTED_LOCALES.map((l) => `<option value="${l.code}">${l.label}</option>`).join('')}
          </select>
        </div>

        <div class="gdgqr-field">
          <label id="gdgqr-lbl-transport" for="gdgqr-cfg-transport">${t.cfgTransportLabel}</label>
          <select id="gdgqr-cfg-transport" class="gdgqr-select">
            <option value="serial">${t.cfgTransportSerial}</option>
            <option value="bluetooth">${t.cfgTransportBluetooth}</option>
          </select>
          <small id="gdgqr-hint-transport">${t.cfgTransportHint}</small>
        </div>

        <div class="gdgqr-field">
          <label id="gdgqr-lbl-presets">${t.cfgPresetsLabel}</label>
          <div class="gdgqr-chip-row">
            <button type="button" class="gdgqr-chip gdgqr-size-preset" id="gdgqr-preset-default" data-w="50" data-h="30">50×30 mm${t.cfgPresetDefaultSuffix}</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="40" data-h="30">40×30 mm</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="50" data-h="50">50×50 mm</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="40" data-h="20">40×20 mm</button>
            <button type="button" class="gdgqr-chip gdgqr-size-preset" data-w="30" data-h="20">30×20 mm</button>
          </div>
        </div>

        <div class="gdgqr-input-row">
          <div class="gdgqr-field">
            <label id="gdgqr-lbl-width" for="gdgqr-cfg-width">${t.cfgWidthLabel}</label>
            <input type="number" id="gdgqr-cfg-width" class="gdgqr-input" min="15" max="100" />
          </div>
          <div class="gdgqr-field">
            <label id="gdgqr-lbl-height" for="gdgqr-cfg-height">${t.cfgHeightLabel}</label>
            <input type="number" id="gdgqr-cfg-height" class="gdgqr-input" min="15" max="100" />
          </div>
        </div>

        <div class="gdgqr-input-row">
          <div class="gdgqr-field">
            <label id="gdgqr-lbl-dir" for="gdgqr-cfg-dir">${t.cfgDirectionLabel}</label>
            <select id="gdgqr-cfg-dir" class="gdgqr-select">
              <option value="top">${t.cfgDirectionTop}</option>
              <option value="left">${t.cfgDirectionLeft}</option>
            </select>
          </div>
          <div class="gdgqr-field">
            <label id="gdgqr-lbl-density" for="gdgqr-cfg-density">${t.cfgDensityLabel}</label>
            <input type="number" id="gdgqr-cfg-density" class="gdgqr-input" min="1" max="5" />
          </div>
        </div>

        <div class="gdgqr-field">
          <label id="gdgqr-lbl-fontsize" for="gdgqr-cfg-fontsize">${t.cfgDefaultFontSizeLabel}</label>
          <select id="gdgqr-cfg-fontsize" class="gdgqr-select"></select>
          <small id="gdgqr-hint-fontsize">${t.cfgDefaultFontSizeHint}</small>
        </div>

        <div class="gdgqr-input-row">
          <div class="gdgqr-field">
            <label id="gdgqr-lbl-paper" for="gdgqr-cfg-paper">${t.cfgPaperLabel}</label>
            <select id="gdgqr-cfg-paper" class="gdgqr-select">
              <option value="${LabelType.WithGaps}">${t.cfgPaperWithGaps}</option>
              <option value="${LabelType.Black}">${t.cfgPaperBlack}</option>
              <option value="${LabelType.Transparent}">${t.cfgPaperTransparent}</option>
              <option value="${LabelType.Continuous}">${t.cfgPaperContinuous}</option>
            </select>
          </div>
          <div class="gdgqr-field">
            <label id="gdgqr-lbl-threshold" for="gdgqr-cfg-threshold">${t.cfgThresholdLabel}</label>
            <input type="number" id="gdgqr-cfg-threshold" class="gdgqr-input" min="32" max="240" />
          </div>
        </div>

        <label class="gdgqr-check-field">
          <input type="checkbox" id="gdgqr-cfg-autoprint" />
          <span id="gdgqr-lbl-autoprint">${t.cfgAutoPrintLabel}</span>
        </label>

        <label class="gdgqr-check-field">
          <input type="checkbox" id="gdgqr-cfg-dryrun" />
          <span id="gdgqr-lbl-dryrun">${t.cfgDryRunLabel}</span>
        </label>

        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:6px">
          <button type="button" class="gdgqr-btn" id="gdgqr-cfg-reset">${t.btnResetDefaults}</button>
          <div style="display:flex;gap:8px">
            <button type="button" class="gdgqr-btn" id="gdgqr-cfg-cancel">${t.btnCancel}</button>
            <button type="button" class="gdgqr-btn primary" id="gdgqr-cfg-save">${t.btnSaveSettings}</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(this.settingsBackdropEl);

    const cfgFontSelect = this.settingsBackdropEl.querySelector(
      '#gdgqr-cfg-fontsize',
    ) as HTMLSelectElement;
    this.populateFontSizeOptions(cfgFontSelect, DEFAULT_CONFIG.defaultFontSize);

    this.settingsBackdropEl.addEventListener('click', (e) => {
      if (e.target === this.settingsBackdropEl) this.closeSettings();
    });
    this.settingsBackdropEl.querySelector('#gdgqr-cfg-close')!.addEventListener('click', () => this.closeSettings());
    this.settingsBackdropEl.querySelector('#gdgqr-cfg-cancel')!.addEventListener('click', () => this.closeSettings());

    this.settingsBackdropEl.querySelectorAll<HTMLButtonElement>('.gdgqr-size-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        (this.settingsBackdropEl.querySelector('#gdgqr-cfg-width') as HTMLInputElement).value =
          btn.dataset.w ?? '50';
        (this.settingsBackdropEl.querySelector('#gdgqr-cfg-height') as HTMLInputElement).value =
          btn.dataset.h ?? '30';
      });
    });

    this.settingsBackdropEl.querySelector('#gdgqr-cfg-reset')!.addEventListener('click', () => {
      this.populateSettingsForm(DEFAULT_CONFIG);
    });

    this.settingsBackdropEl.querySelector('#gdgqr-cfg-save')!.addEventListener('click', () => {
      this.saveSettingsFromForm();
      this.closeSettings();
    });
  }

  private populateFontSizeOptions(
    selectEl: HTMLSelectElement,
    selectedValue: FontSizeOption,
    markDefaultValue?: FontSizeOption,
  ): void {
    const values: FontSizeOption[] = ['auto', ...FONT_SIZE_PRESETS_PX];
    if (typeof selectedValue === 'number' && !FONT_SIZE_PRESETS_PX.includes(selectedValue)) {
      values.push(selectedValue);
    }
    if (
      typeof markDefaultValue === 'number' &&
      !values.includes(markDefaultValue)
    ) {
      values.push(markDefaultValue);
    }

    selectEl.innerHTML = '';
    const t = this.t();
    for (const val of values) {
      const opt = document.createElement('option');
      opt.value = String(val);
      const baseLabel = val === 'auto' ? t.fontSizeAutoLabel : `${val} px`;
      const isDefault = markDefaultValue !== undefined && val === markDefaultValue;
      opt.textContent = isDefault ? `${baseLabel}${t.fontSizeDefaultSuffix}` : baseLabel;
      if (val === selectedValue) {
        opt.selected = true;
      }
      selectEl.appendChild(opt);
    }
  }

  private applyTranslations(t: Translations): void {
    if (this.dockOpenBtn) this.dockOpenBtn.textContent = t.dockOpenScanner;
    if (this.dockPrinterBtn) this.dockPrinterBtn.title = t.dockPrinterTooltip;
    if (this.dockSettingsBtn) this.dockSettingsBtn.title = t.dockSettingsTooltip;

    const setText = (root: HTMLElement | undefined, selector: string, text: string) => {
      const el = root?.querySelector(selector);
      if (el) el.textContent = text;
    };

    if (this.overlayEl) {
      setText(this.overlayEl, '#gdgqr-settings-btn', t.btnSettings);
      setText(this.overlayEl, '#gdgqr-close-btn', t.btnCloseEsc);
      setText(this.overlayEl, '#gdgqr-scanner-title', t.scannerTitle);
      setText(this.overlayEl, '#gdgqr-scanner-subtitle', t.scannerSubtitle);
      setText(this.overlayEl, '#gdgqr-preview-title', t.previewTitle);
      setText(this.overlayEl, '#gdgqr-preview-empty', t.previewEmpty);
      setText(this.overlayEl, '#gdgqr-fontsize-label', t.fontSizeLabel);
      setText(this.overlayEl, '#gdgqr-test-box-title', t.testBoxTitle);
      setText(this.overlayEl, '#gdgqr-test-preview-btn', t.btnTestPreview);
      setText(this.overlayEl, '#gdgqr-test-print-btn', t.btnTestPrint);
      if (this.resetFontSizeBtn) {
        this.resetFontSizeBtn.textContent = t.fontSizeResetBtn;
        this.resetFontSizeBtn.title = t.fontSizeResetTooltip;
      }
      if (this.testFirstInput) this.testFirstInput.placeholder = t.testFirstPlaceholder;
      if (this.testLastInput) this.testLastInput.placeholder = t.testLastPlaceholder;
      if (!this.printer.getSnapshot().lastAttendee && this.previewMetaEl) {
        this.previewMetaEl.textContent = t.previewWaiting;
      }
    }

    if (this.settingsBackdropEl) {
      setText(this.settingsBackdropEl, '#gdgqr-settings-title', t.settingsTitle);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-locale', t.cfgLanguageLabel);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-transport', t.cfgTransportLabel);
      setText(this.settingsBackdropEl, '#gdgqr-cfg-transport option[value="serial"]', t.cfgTransportSerial);
      setText(this.settingsBackdropEl, '#gdgqr-cfg-transport option[value="bluetooth"]', t.cfgTransportBluetooth);
      setText(this.settingsBackdropEl, '#gdgqr-hint-transport', t.cfgTransportHint);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-presets', t.cfgPresetsLabel);
      setText(this.settingsBackdropEl, '#gdgqr-preset-default', `50×30 mm${t.cfgPresetDefaultSuffix}`);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-width', t.cfgWidthLabel);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-height', t.cfgHeightLabel);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-dir', t.cfgDirectionLabel);
      setText(this.settingsBackdropEl, '#gdgqr-cfg-dir option[value="top"]', t.cfgDirectionTop);
      setText(this.settingsBackdropEl, '#gdgqr-cfg-dir option[value="left"]', t.cfgDirectionLeft);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-density', t.cfgDensityLabel);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-fontsize', t.cfgDefaultFontSizeLabel);
      setText(this.settingsBackdropEl, '#gdgqr-hint-fontsize', t.cfgDefaultFontSizeHint);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-paper', t.cfgPaperLabel);
      setText(this.settingsBackdropEl, `#gdgqr-cfg-paper option[value="${LabelType.WithGaps}"]`, t.cfgPaperWithGaps);
      setText(this.settingsBackdropEl, `#gdgqr-cfg-paper option[value="${LabelType.Black}"]`, t.cfgPaperBlack);
      setText(this.settingsBackdropEl, `#gdgqr-cfg-paper option[value="${LabelType.Transparent}"]`, t.cfgPaperTransparent);
      setText(this.settingsBackdropEl, `#gdgqr-cfg-paper option[value="${LabelType.Continuous}"]`, t.cfgPaperContinuous);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-threshold', t.cfgThresholdLabel);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-autoprint', t.cfgAutoPrintLabel);
      setText(this.settingsBackdropEl, '#gdgqr-lbl-dryrun', t.cfgDryRunLabel);
      setText(this.settingsBackdropEl, '#gdgqr-cfg-reset', t.btnResetDefaults);
      setText(this.settingsBackdropEl, '#gdgqr-cfg-cancel', t.btnCancel);
      setText(this.settingsBackdropEl, '#gdgqr-cfg-save', t.btnSaveSettings);
    }
  }

  private populateSettingsForm(cfg: BadgePrinterConfig): void {
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-locale') as HTMLSelectElement).value =
      cfg.locale;
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-transport') as HTMLSelectElement).value =
      cfg.transport;
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-width') as HTMLInputElement).value = String(
      cfg.labelWidthMm,
    );
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-height') as HTMLInputElement).value = String(
      cfg.labelHeightMm,
    );
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-dir') as HTMLSelectElement).value =
      cfg.printDirection;
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-density') as HTMLInputElement).value =
      String(cfg.density);
    this.populateFontSizeOptions(
      this.settingsBackdropEl.querySelector('#gdgqr-cfg-fontsize') as HTMLSelectElement,
      cfg.defaultFontSize,
    );
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-paper') as HTMLSelectElement).value = String(
      cfg.labelType,
    );
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-threshold') as HTMLInputElement).value =
      String(cfg.threshold);
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-autoprint') as HTMLInputElement).checked =
      cfg.autoPrint;
    (this.settingsBackdropEl.querySelector('#gdgqr-cfg-dryrun') as HTMLInputElement).checked =
      cfg.dryRun;
  }

  private saveSettingsFromForm(): void {
    const locale = sanitizeLocale(
      (this.settingsBackdropEl.querySelector('#gdgqr-cfg-locale') as HTMLSelectElement).value,
    );
    const transport = (
      this.settingsBackdropEl.querySelector('#gdgqr-cfg-transport') as HTMLSelectElement
    ).value as PrinterTransport;
    const labelWidthMm = Number(
      (this.settingsBackdropEl.querySelector('#gdgqr-cfg-width') as HTMLInputElement).value,
    );
    const labelHeightMm = Number(
      (this.settingsBackdropEl.querySelector('#gdgqr-cfg-height') as HTMLInputElement).value,
    );
    const printDirection = (
      this.settingsBackdropEl.querySelector('#gdgqr-cfg-dir') as HTMLSelectElement
    ).value as PrintDirection;
    const density = Number(
      (this.settingsBackdropEl.querySelector('#gdgqr-cfg-density') as HTMLInputElement).value,
    );
    const defaultFontSize = sanitizeFontSizeOption(
      (this.settingsBackdropEl.querySelector('#gdgqr-cfg-fontsize') as HTMLSelectElement).value,
    );
    const labelType = Number(
      (this.settingsBackdropEl.querySelector('#gdgqr-cfg-paper') as HTMLSelectElement).value,
    ) as LabelType;
    const threshold = Number(
      (this.settingsBackdropEl.querySelector('#gdgqr-cfg-threshold') as HTMLInputElement).value,
    );
    const autoPrint = (
      this.settingsBackdropEl.querySelector('#gdgqr-cfg-autoprint') as HTMLInputElement
    ).checked;
    const dryRun = (
      this.settingsBackdropEl.querySelector('#gdgqr-cfg-dryrun') as HTMLInputElement
    ).checked;

    this.configManager.update({
      locale,
      transport,
      labelWidthMm,
      labelHeightMm,
      printDirection,
      density,
      defaultFontSize,
      labelType,
      threshold,
      autoPrint,
      dryRun,
    });

    // Re-render live preview immediately if an attendee is already loaded
    const lastAttendee = this.printer.getSnapshot().lastAttendee;
    if (lastAttendee) {
      this.printer.renderPreview(lastAttendee, this.configManager.getEffectiveConfig());
    }
  }

  openSettings(): void {
    this.settingsOpen = true;
    this.populateSettingsForm(this.configManager.get());
    this.settingsBackdropEl.style.display = 'flex';
  }

  closeSettings(): void {
    this.settingsOpen = false;
    this.settingsBackdropEl.style.display = 'none';
  }

  private syncConfigState(cfg: BadgePrinterConfig): void {
    const t = getTranslations(cfg.locale);
    this.applyTranslations(t);

    const dimBadge = this.overlayEl?.querySelector('#gdgqr-preview-dim-badge');
    if (dimBadge) {
      dimBadge.textContent = t.previewDimBadge(
        cfg.labelWidthMm,
        cfg.labelHeightMm,
        cfg.printDirection,
        cfg.density,
      );
    }

    if (this.dryRunBtn) {
      this.dryRunBtn.textContent = cfg.dryRun ? t.btnDryRunOn : t.btnDryRunOff;
      this.dryRunBtn.classList.toggle('dryrun-on', cfg.dryRun);
    }

    if (this.overrideFontSizeSelect) {
      const effectiveFont = this.configManager.getEffectiveConfig().defaultFontSize;
      this.populateFontSizeOptions(
        this.overrideFontSizeSelect,
        effectiveFont,
        cfg.defaultFontSize,
      );
    }

    if (this.resetFontSizeBtn) {
      this.resetFontSizeBtn.disabled = !this.configManager.hasFontSizeOverride();
    }

    this.syncPrinterState(this.printer.getSnapshot());
  }

  private syncPrinterState(snap: PrinterSnapshot): void {
    const cfg = this.configManager.get();
    const t = getTranslations(cfg.locale);
    const transportLabel = cfg.transport === 'bluetooth' ? 'BT' : 'USB';

    let dotClass = '';
    let pillText = t.printerDisconnected;

    if (snap.status === 'connected') {
      dotClass = 'connected';
      const bat = snap.batteryPercent !== null ? ` · 🔋${snap.batteryPercent}%` : '';
      pillText = `${snap.deviceName ?? 'Niimbot B1'}${bat}`;
    } else if (snap.status === 'connecting') {
      dotClass = 'connecting';
      pillText = t.printerConnecting(transportLabel);
    } else if (snap.status === 'printing') {
      dotClass = 'printing';
      pillText = t.printerPrinting(snap.printProgressPercent);
    } else if (snap.status === 'error') {
      dotClass = 'error';
      pillText = t.printerError(snap.lastError ?? 'unknown');
    } else if (snap.lastError) {
      dotClass = 'error';
      pillText = snap.lastError;
    }

    if (this.printerDotEl && this.printerLabelEl) {
      this.printerDotEl.className = `gdgqr-dot ${dotClass}`.trim();
      this.printerLabelEl.textContent = pillText;
    }

    const isConnectedOrBusy = snap.status === 'connected' || snap.status === 'printing';
    if (this.connectBtn) {
      this.connectBtn.disabled = snap.status === 'connecting' || snap.status === 'printing';
      if (isConnectedOrBusy) {
        this.connectBtn.textContent = t.btnDisconnectPrinter;
        this.connectBtn.classList.remove('primary');
        this.connectBtn.classList.add('danger');
      } else {
        this.connectBtn.textContent = t.btnConnectPrinter(transportLabel);
        this.connectBtn.classList.add('primary');
        this.connectBtn.classList.remove('danger');
      }
    }

    if (this.dockPrinterBtn) {
      if (cfg.dryRun && !isConnectedOrBusy) {
        this.dockPrinterBtn.textContent = t.dockPrinterDryRun;
      } else if (isConnectedOrBusy) {
        this.dockPrinterBtn.textContent = t.dockPrinterConnected;
      } else {
        this.dockPrinterBtn.textContent = t.dockPrinterConnect(transportLabel);
      }
    }

    if (this.reprintBtn) {
      const canReprint = Boolean(snap.lastAttendee) && snap.status !== 'printing';
      this.reprintBtn.disabled = !canReprint;
      if (snap.lastAttendee) {
        const who = formatAttendeeDisplayName(snap.lastAttendee);
        this.reprintBtn.textContent = t.btnReprintAttendee(who);
      } else {
        this.reprintBtn.textContent = t.btnReprint;
      }
    }

    if (snap.lastRendered && snap.lastAttendee) {
      this.paintPreviewCanvas(
        snap.lastAttendee,
        snap.lastRendered,
        this.configManager.getEffectiveConfig(),
      );
    }
  }

  private paintPreviewCanvas(
    attendee: BadgeAttendee,
    rendered: RenderedBadge,
    cfg: BadgePrinterConfig,
  ): void {
    const t = getTranslations(cfg.locale);
    const { canvas, dimensions, fontSizePx, fontSizeMode, lines } = rendered;
    this.previewCanvasEl.width = canvas.width;
    this.previewCanvasEl.height = canvas.height;
    const ctx = this.previewCanvasEl.getContext('2d');
    if (ctx) {
      ctx.drawImage(canvas, 0, 0);
    }
    this.previewCanvasEl.style.display = 'block';
    this.previewEmptyEl.style.display = 'none';

    const who = formatAttendeeDisplayName(attendee);
    this.previewMetaEl.textContent = t.previewMeta({
      who,
      widthMm: dimensions.widthMm,
      heightMm: dimensions.heightMm,
      widthPx: dimensions.widthPx,
      heightPx: dimensions.heightPx,
      printheadColsPx: dimensions.printheadColsPx,
      fontSizePx,
      fontSizeMode,
      lineCount: lines.length,
      dryRun: cfg.dryRun,
    });
  }

  private async togglePrinterConnection(): Promise<void> {
    const t = this.t();
    if (this.printer.isConnected()) {
      await this.printer.disconnect();
      this.setStatus(t.statusPrinterDisconnected, 'info');
      return;
    }

    try {
      const connected = await this.printer.connect(this.configManager.get().transport);
      if (connected) {
        const name = this.printer.getSnapshot().deviceName ?? 'Niimbot B1';
        this.setStatus(t.statusPrinterConnected(name), 'ok');
        this.beep(980, 110);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.setStatus(t.statusPrinterConnectErr(msg), 'err');
      this.beep(220, 350);
    }
  }

  private async handleManualReprint(): Promise<void> {
    const cfg = this.configManager.getEffectiveConfig();
    const t = getTranslations(cfg.locale);
    try {
      const res = await this.printer.reprintLast(cfg);
      const who = formatAttendeeDisplayName(res.attendee);
      if (res.mode === 'dry-run') {
        this.setStatus(t.statusReprintDryRun(who), 'info');
      } else {
        this.setStatus(t.statusReprintOk(who), 'ok');
        this.beep(880, 120);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.setStatus(t.statusReprintErr(msg), 'err');
      this.beep(220, 350);
    }
  }

  private buildTestAttendee(): BadgeAttendee {
    return {
      id: 999_999,
      firstName: this.testFirstInput.value.trim() || 'Adam',
      lastName: this.testLastInput.value.trim() || 'Jóźwiak',
    };
  }

  private handleTestPreview(): void {
    const attendee = this.buildTestAttendee();
    const cfg = this.configManager.getEffectiveConfig();
    const t = getTranslations(cfg.locale);
    this.printer.renderPreview(attendee, cfg);
    this.setStatus(
      t.statusTestPreview(cfg.labelWidthMm, cfg.labelHeightMm, formatAttendeeDisplayName(attendee)),
      'info',
    );
  }

  private async handleTestPrint(): Promise<void> {
    const attendee = this.buildTestAttendee();
    const cfg = this.configManager.getEffectiveConfig();
    const t = getTranslations(cfg.locale);
    try {
      const res = await this.printer.printAttendeeBadge(attendee, cfg);
      const who = formatAttendeeDisplayName(attendee);
      if (res.mode === 'dry-run') {
        this.setStatus(t.statusTestPrintDryRun(who), 'warn');
      } else {
        this.setStatus(t.statusTestPrintOk(who), 'ok');
        this.beep(880, 120);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.setStatus(t.statusTestPrintErr(msg), 'err');
      this.beep(220, 350);
    }
  }

  private setStatus(text: string, kind: StatusKind): void {
    if (!this.statusEl) return;
    this.statusEl.textContent = text;
    this.statusEl.className = kind;
  }

  private ensureAudio(): AudioContext | null {
    if (this.disposed) return null;
    if (!this.audioCtx) {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      if (Ctor) {
        this.audioCtx = new Ctor();
      }
    }
    if (this.audioCtx?.state === 'suspended') {
      void this.audioCtx.resume().catch(() => undefined);
    }
    return this.audioCtx;
  }

  private scheduleTimeout(fn: () => void, delayMs: number): void {
    if (this.disposed) return;
    const timerId = window.setTimeout(() => {
      this.pendingTimeouts.delete(timerId);
      if (!this.disposed) {
        fn();
      }
    }, delayMs);
    this.pendingTimeouts.add(timerId);
  }

  private beep(freq: number, durationMs = 150): void {
    const ctx = this.ensureAudio();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.onended = () => {
        osc.onended = null;
        try {
          osc.disconnect();
        } catch {
          // Ignore already disconnected node
        }
        try {
          gain.disconnect();
        } catch {
          // Ignore already disconnected node
        }
      };
      const now = ctx.currentTime;
      osc.start(now);
      osc.stop(now + durationMs / 1000);
    } catch {
      // Audio feedback is non-critical
    }
  }

  private shouldPauseScanning(): boolean {
    if (this.settingsOpen || (typeof document !== 'undefined' && document.hidden)) {
      return true;
    }
    const active = typeof document !== 'undefined' ? document.activeElement : null;
    if (active && this.overlayEl?.contains(active)) {
      const tag = active.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return true;
      }
    }
    return false;
  }

  private scheduleNextScan(sessionId: number, delayMs: number): void {
    if (this.disposed || !this.scannerActive || sessionId !== this.openSessionId) {
      return;
    }
    if (this.scanTimer !== null) {
      window.clearTimeout(this.scanTimer);
    }
    this.scanTimer = window.setTimeout(() => {
      this.scanTimer = null;
      void this.runScanStep(sessionId);
    }, delayMs);
  }

  private scheduleNextRefresh(sessionId: number): void {
    if (this.disposed || !this.scannerActive || sessionId !== this.openSessionId) {
      return;
    }
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
    }
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = null;
      void this.coordinator
        .loadAttendees()
        .catch(() => undefined)
        .finally(() => this.scheduleNextRefresh(sessionId));
    }, REFRESH_MS);
  }

  private async runScanStep(sessionId: number): Promise<void> {
    if (this.disposed || !this.scannerActive || sessionId !== this.openSessionId) {
      return;
    }

    if (this.shouldPauseScanning()) {
      this.scheduleNextScan(sessionId, SCAN_PAUSED_DELAY_MS);
      return;
    }

    try {
      const rawCode = await this.qrDecoder.decodeFromVideo(this.videoEl);
      if (this.disposed || !this.scannerActive || sessionId !== this.openSessionId) {
        return;
      }
      if (rawCode) {
        console.info('[gdgqr] Zeskanowano QR:', rawCode);
        const outcome = await this.coordinator.handleScannedCode(rawCode);
        if (!this.disposed && sessionId === this.openSessionId) {
          this.presentScanOutcome(outcome);
        }
      }
    } finally {
      this.scheduleNextScan(sessionId, SCAN_IDLE_DELAY_MS);
    }
  }

  private presentScanOutcome(outcome: ScanOutcome): void {
    const t = this.t();
    switch (outcome.status) {
      case 'ignored-empty':
      case 'cooldown':
        return;

      case 'not-found':
        this.setStatus(t.outcomeNotFound(outcome.code), 'err');
        this.beep(220, 400);
        return;

      case 'wrong-event':
        this.setStatus(t.outcomeWrongEvent(outcome.wrongEventId), 'err');
        this.beep(220, 400);
        return;

      case 'already-checked-in':
        this.setStatus(t.outcomeAlreadyCheckedIn(outcome.displayName), 'warn');
        this.beep(440, 300);
        return;

      case 'checkin-error':
        this.setStatus(t.outcomeCheckInError(outcome.errorMessage), 'err');
        this.beep(220, 400);
        return;

      case 'checked-in-printed': {
        const ticket = outcome.attendee.ticketTitle ? ` · ${outcome.attendee.ticketTitle}` : '';
        this.setStatus(t.outcomeCheckedInPrinted(outcome.displayName, ticket), 'ok');
        this.beep(880, 140);
        this.scheduleTimeout(() => this.beep(1320, 150), 120);
        return;
      }

      case 'checked-in-dry-run': {
        const ticket = outcome.attendee.ticketTitle ? ` · ${outcome.attendee.ticketTitle}` : '';
        this.setStatus(t.outcomeCheckedInDryRun(outcome.displayName, ticket), 'ok');
        this.beep(880, 140);
        this.scheduleTimeout(() => this.beep(1320, 150), 120);
        return;
      }

      case 'checked-in-print-skipped': {
        const ticket = outcome.attendee.ticketTitle ? ` · ${outcome.attendee.ticketTitle}` : '';
        this.setStatus(t.outcomeCheckedInPrintSkipped(outcome.displayName, ticket), 'ok');
        this.beep(880, 140);
        this.scheduleTimeout(() => this.beep(1320, 150), 120);
        return;
      }

      case 'checked-in-print-error': {
        this.setStatus(
          t.outcomeCheckedInPrintError(
            outcome.displayName,
            outcome.isNotConnected,
            outcome.errorMessage,
          ),
          'warn',
        );
        this.beep(880, 120);
        this.scheduleTimeout(() => this.beep(440, 260), 150);
        return;
      }
    }
  }

  private static stopMediaStream(mediaStream: MediaStream | null): void {
    if (!mediaStream) return;
    mediaStream.getTracks().forEach((track) => {
      try {
        track.stop();
      } catch {
        // Ignore already-stopped track errors
      }
    });
  }

  async openScanner(): Promise<void> {
    if (this.disposed) return;

    const sessionId = ++this.openSessionId;
    this.stopTimers();
    CheckInDeskUi.stopMediaStream(this.stream);
    this.stream = null;
    this.videoEl.srcObject = null;

    const t = this.t();
    this.overlayEl.style.display = 'flex';
    this.ensureAudio();
    this.setStatus(t.statusLoadingAttendees, 'info');

    let acquiredStream: MediaStream | null = null;
    try {
      const count = await this.coordinator.loadAttendees();
      if (this.disposed || sessionId !== this.openSessionId) {
        return;
      }

      acquiredStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 1280, height: 720 },
      });
      if (this.disposed || sessionId !== this.openSessionId) {
        CheckInDeskUi.stopMediaStream(acquiredStream);
        return;
      }

      this.stream = acquiredStream;
      this.videoEl.srcObject = acquiredStream;
      await this.videoEl.play();

      if (this.disposed || sessionId !== this.openSessionId) {
        CheckInDeskUi.stopMediaStream(acquiredStream);
        if (this.stream === acquiredStream) {
          this.stream = null;
          this.videoEl.srcObject = null;
        }
        return;
      }

      const cfg = this.configManager.get();
      const readyT = getTranslations(cfg.locale);
      const printerHint = cfg.dryRun
        ? readyT.hintDryRun
        : this.printer.isConnected()
          ? readyT.hintPrinterReady
          : readyT.hintRememberPrinter;
      this.setStatus(readyT.statusReady(count, printerHint), 'info');

      this.stopTimers();
      this.scannerActive = true;
      this.scheduleNextScan(sessionId, SCAN_IDLE_DELAY_MS);
      this.scheduleNextRefresh(sessionId);
    } catch (err) {
      CheckInDeskUi.stopMediaStream(acquiredStream);
      if (this.stream === acquiredStream) {
        this.stream = null;
        this.videoEl.srcObject = null;
      }
      if (!this.disposed && sessionId === this.openSessionId) {
        const msg = err instanceof Error ? err.message : String(err);
        this.setStatus(`❌ ${msg}`, 'err');
      }
    }
  }

  private stopTimers(): void {
    this.scannerActive = false;
    if (this.scanTimer !== null) {
      window.clearTimeout(this.scanTimer);
      this.scanTimer = null;
    }
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    for (const timerId of this.pendingTimeouts) {
      window.clearTimeout(timerId);
    }
    this.pendingTimeouts.clear();
  }

  closeScanner(): void {
    this.openSessionId++;
    this.stopTimers();
    CheckInDeskUi.stopMediaStream(this.stream);
    this.stream = null;
    if (this.videoEl) {
      this.videoEl.srcObject = null;
    }
    this.qrDecoder.releaseResources();
    if (this.overlayEl) {
      this.overlayEl.style.display = 'none';
    }
    // Deliberately keeps Niimbot B1 printer connected across scanner open/close cycles!
  }
}
