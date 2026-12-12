import { LabelType, type PrintDirection } from '@mmote/niimbluelib';
import { sanitizeLocale, type Locale } from './i18n';

export type PrinterTransport = 'serial' | 'bluetooth';

/** `'auto'` scales dynamically based on name length; a number locks a specific font size in px. */
export type FontSizeOption = 'auto' | number;

export const FONT_SIZE_PRESETS_PX: readonly number[] = Object.freeze([
  20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72,
]);

export const MIN_FONT_SIZE_PX = 14;
export const MAX_FONT_SIZE_PX = 96;

export interface BadgePrinterConfig {
  /** UI language ('pl' or 'en'). */
  locale: Locale;
  /** Connection transport: 'serial' (Web Serial USB, recommended for event desks) or 'bluetooth' fallback. */
  transport: PrinterTransport;
  /** Physical label width in millimeters (default: 50 mm). */
  labelWidthMm: number;
  /** Physical label height in millimeters (default: 30 mm). */
  labelHeightMm: number;
  /** Print direction for ImageEncoder: 'top' (B1 native feed) or 'left' (rotated 90° CW). */
  printDirection: PrintDirection;
  /** Thermal print density for Niimbot B1 (1..5, default: 3). */
  density: number;
  /** Niimbot paper/label type (default: LabelType.WithGaps = 1). */
  labelType: LabelType;
  /** Luminance threshold (32..240) for crisp 1-bit monochrome thermal binarization. */
  threshold: number;
  /** Default badge font size: 'auto' (calculated from name length) or fixed size in pixels. */
  defaultFontSize: FontSizeOption;
  /** Automatically print badge immediately upon successful Bevy check-in. */
  autoPrint: boolean;
  /** Dry-run mode: render 50x30 mm preview canvas without sending packets to physical printer. */
  dryRun: boolean;
  /** Duplicate raw QR scan cooldown window in milliseconds. */
  cooldownMs: number;
}

export interface KeyValueStorage {
  getValue<T>(key: string, defaultValue: T): T;
  setValue<T>(key: string, value: T): void;
}

declare global {
  function GM_addStyle(css: string): HTMLStyleElement;
  function GM_getValue<T>(key: string, defaultValue: T): T;
  function GM_setValue<T>(key: string, value: T): void;
  function GM_registerMenuCommand(name: string, listener: () => void): number;
  const unsafeWindow: (Window & typeof globalThis) | undefined;
}

export const CONFIG_STORAGE_KEY = 'gdg_niimbot_b1_config_v1';

export const DEFAULT_CONFIG: Readonly<BadgePrinterConfig> = Object.freeze({
  locale: 'pl',
  transport: 'serial',
  labelWidthMm: 50,
  labelHeightMm: 30,
  printDirection: 'top',
  density: 3,
  labelType: LabelType.WithGaps,
  threshold: 160,
  defaultFontSize: 'auto',
  autoPrint: true,
  dryRun: false,
  cooldownMs: 4000,
});

const VALID_LABEL_TYPES = new Set<LabelType>([
  LabelType.WithGaps,
  LabelType.Black,
  LabelType.Continuous,
  LabelType.Transparent,
]);

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  return Math.round(clampNumber(value, min, max, fallback));
}

export function sanitizeFontSizeOption(
  value: unknown,
  fallback: FontSizeOption = DEFAULT_CONFIG.defaultFontSize,
): FontSizeOption {
  if (value === 'auto') {
    return 'auto';
  }
  if (value === undefined || value === null || value === '') {
    return fallback;
  }
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) {
    return fallback;
  }
  return Math.round(Math.min(MAX_FONT_SIZE_PX, Math.max(MIN_FONT_SIZE_PX, num)));
}

/**
 * Validates and clamps partial user input into a safe BadgePrinterConfig.
 */
export function sanitizeConfig(
  raw: Partial<Record<keyof BadgePrinterConfig, unknown>> | null | undefined,
): BadgePrinterConfig {
  const src = raw ?? {};
  const transport: PrinterTransport = src.transport === 'bluetooth' ? 'bluetooth' : 'serial';
  const printDirection: PrintDirection = src.printDirection === 'left' ? 'left' : 'top';
  const candidateLabelType = Number(src.labelType) as LabelType;
  const labelType = VALID_LABEL_TYPES.has(candidateLabelType)
    ? candidateLabelType
    : DEFAULT_CONFIG.labelType;

  return {
    locale: sanitizeLocale(src.locale),
    transport,
    labelWidthMm: clampInt(src.labelWidthMm, 15, 100, DEFAULT_CONFIG.labelWidthMm),
    labelHeightMm: clampInt(src.labelHeightMm, 15, 100, DEFAULT_CONFIG.labelHeightMm),
    printDirection,
    density: clampInt(src.density, 1, 5, DEFAULT_CONFIG.density),
    labelType,
    threshold: clampInt(src.threshold, 32, 240, DEFAULT_CONFIG.threshold),
    defaultFontSize: sanitizeFontSizeOption(src.defaultFontSize, DEFAULT_CONFIG.defaultFontSize),
    autoPrint: typeof src.autoPrint === 'boolean' ? src.autoPrint : DEFAULT_CONFIG.autoPrint,
    dryRun: typeof src.dryRun === 'boolean' ? src.dryRun : DEFAULT_CONFIG.dryRun,
    cooldownMs: clampInt(src.cooldownMs, 500, 30_000, DEFAULT_CONFIG.cooldownMs),
  };
}

/**
 * Default storage adapter backed by Tampermonkey GM_getValue/GM_setValue
 * with automatic fallback to window.localStorage for standalone/test environments.
 */
export function createDefaultStorage(): KeyValueStorage {
  const memoryFallback = new Map<string, unknown>();

  return {
    getValue<T>(key: string, defaultValue: T): T {
      if (typeof GM_getValue === 'function') {
        try {
          return GM_getValue(key, defaultValue);
        } catch {
          // Fall through to localStorage
        }
      }
      try {
        if (typeof localStorage !== 'undefined') {
          const raw = localStorage.getItem(key);
          if (raw !== null) {
            return JSON.parse(raw) as T;
          }
        }
      } catch {
        // Fall through to memory fallback
      }
      return (memoryFallback.has(key) ? memoryFallback.get(key) : defaultValue) as T;
    },

    setValue<T>(key: string, value: T): void {
      memoryFallback.set(key, value);
      if (typeof GM_setValue === 'function') {
        try {
          GM_setValue(key, value);
          return;
        } catch {
          // Fall through to localStorage
        }
      }
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(key, JSON.stringify(value));
        }
      } catch {
        // Ignore quota / security errors in restricted environments
      }
    },
  };
}

export class ConfigManager {
  private current: BadgePrinterConfig;
  /** Transient printing-panel font size override; null means use `current.defaultFontSize`. */
  private fontSizeOverride: FontSizeOption | null = null;
  private readonly storage: KeyValueStorage;
  private readonly listeners = new Set<(config: BadgePrinterConfig) => void>();

  constructor(storage: KeyValueStorage = createDefaultStorage()) {
    this.storage = storage;
    const saved = this.storage.getValue<Partial<BadgePrinterConfig> | null>(CONFIG_STORAGE_KEY, null);
    this.current = sanitizeConfig(saved);
  }

  /** Returns the persistent configuration saved in Tampermonkey storage. */
  get(): BadgePrinterConfig {
    return { ...this.current };
  }

  /** Returns the active configuration for rendering/printing, applying any temporary font-size override. */
  getEffectiveConfig(): BadgePrinterConfig {
    if (this.fontSizeOverride === null) {
      return { ...this.current };
    }
    return {
      ...this.current,
      defaultFontSize: this.fontSizeOverride,
    };
  }

  getFontSizeOverride(): FontSizeOption | null {
    return this.fontSizeOverride;
  }

  hasFontSizeOverride(): boolean {
    return (
      this.fontSizeOverride !== null &&
      this.fontSizeOverride !== this.current.defaultFontSize
    );
  }

  /** Sets a temporary runtime font-size override in the printing section without overwriting saved settings. */
  setFontSizeOverride(override: FontSizeOption | null): void {
    const normalized =
      override === null ? null : sanitizeFontSizeOption(override, this.current.defaultFontSize);
    const nextOverride = normalized === this.current.defaultFontSize ? null : normalized;
    if (this.fontSizeOverride === nextOverride) {
      return;
    }
    this.fontSizeOverride = nextOverride;
    this.notifyListeners();
  }

  /** Clears any temporary font-size override back to `defaultFontSize` from settings. */
  resetFontSizeOverride(): void {
    this.setFontSizeOverride(null);
  }

  update(patch: Partial<BadgePrinterConfig>): BadgePrinterConfig {
    const defaultFontChanged =
      patch.defaultFontSize !== undefined &&
      sanitizeFontSizeOption(patch.defaultFontSize, this.current.defaultFontSize) !==
        this.current.defaultFontSize;

    this.current = sanitizeConfig({ ...this.current, ...patch });
    this.storage.setValue(CONFIG_STORAGE_KEY, this.current);

    if (defaultFontChanged || this.fontSizeOverride === this.current.defaultFontSize) {
      this.fontSizeOverride = null;
    }

    this.notifyListeners();
    return this.get();
  }

  private notifyListeners(): void {
    const snapshot = this.get();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }

  subscribe(listener: (config: BadgePrinterConfig) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}
