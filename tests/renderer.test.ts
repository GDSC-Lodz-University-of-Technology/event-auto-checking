import { ImageEncoder, LabelType, PageColorType } from '@mmote/niimbluelib';
import { describe, expect, it } from 'vitest';
import { ConfigManager, DEFAULT_CONFIG, type KeyValueStorage } from '../src/config';
import {
  NIIMBOT_B1_MAX_PRINTHEAD_PX,
  applyMonochromeThreshold,
  computeLabelDimensionsPx,
  renderBadgeLabel,
} from '../src/renderer';
import { createFakeCanvasFactory } from './helpers/fakeCanvas';

function createMemoryStorage(): KeyValueStorage {
  const store = new Map<string, unknown>();
  return {
    getValue<T>(key: string, defaultValue: T): T {
      return (store.has(key) ? store.get(key) : defaultValue) as T;
    },
    setValue<T>(key: string, value: T): void {
      store.set(key, JSON.parse(JSON.stringify(value)));
    },
  };
}

describe('ConfigManager & sanitizeConfig', () => {
  it('defaults to 50x30 mm, Web Serial transport, top print direction, and density 3', () => {
    const manager = new ConfigManager(createMemoryStorage());
    const cfg = manager.get();

    expect(cfg.transport).toBe('serial');
    expect(cfg.labelWidthMm).toBe(50);
    expect(cfg.labelHeightMm).toBe(30);
    expect(cfg.printDirection).toBe('top');
    expect(cfg.density).toBe(3);
    expect(cfg.defaultFontSize).toBe('auto');
    expect(cfg.labelType).toBe(LabelType.WithGaps);
    expect(cfg.dryRun).toBe(false);
  });

  it('supports runtime fontSizeOverride without overwriting persistent defaultFontSize, and resets cleanly', () => {
    const storage = createMemoryStorage();
    const manager = new ConfigManager(storage);

    expect(manager.get().defaultFontSize).toBe('auto');
    expect(manager.hasFontSizeOverride()).toBe(false);

    // Temporary override in printing section
    manager.setFontSizeOverride(36);
    expect(manager.hasFontSizeOverride()).toBe(true);
    expect(manager.getEffectiveConfig().defaultFontSize).toBe(36);
    // Persistent config in storage remains 'auto'
    expect(manager.get().defaultFontSize).toBe('auto');
    expect(new ConfigManager(storage).get().defaultFontSize).toBe('auto');

    // Reset button restores default
    manager.resetFontSizeOverride();
    expect(manager.hasFontSizeOverride()).toBe(false);
    expect(manager.getEffectiveConfig().defaultFontSize).toBe('auto');

    // Updating persistent defaultFontSize in settings persists and clears stale overrides
    manager.setFontSizeOverride(28);
    manager.update({ defaultFontSize: 44 });
    expect(manager.get().defaultFontSize).toBe(44);
    expect(manager.hasFontSizeOverride()).toBe(false);
    expect(manager.getEffectiveConfig().defaultFontSize).toBe(44);
    expect(new ConfigManager(storage).get().defaultFontSize).toBe(44);
  });

  it('persists updates and clamps out-of-range values to safe B1 limits', () => {
    const storage = createMemoryStorage();
    const manager = new ConfigManager(storage);

    const updated = manager.update({
      labelWidthMm: 40,
      labelHeightMm: 20,
      density: 99, // should clamp to B1 max 5
      printDirection: 'left',
      dryRun: true,
    });

    expect(updated.labelWidthMm).toBe(40);
    expect(updated.labelHeightMm).toBe(20);
    expect(updated.density).toBe(5);
    expect(updated.printDirection).toBe('left');
    expect(updated.dryRun).toBe(true);

    // Reloading from storage restores persisted config
    const reloaded = new ConfigManager(storage);
    expect(reloaded.get()).toEqual(updated);
  });
});

describe('computeLabelDimensionsPx & renderBadgeLabel', () => {
  it('sizes default 50x30 mm ("top") to 384x240 px, clamping width to B1 384-dot printhead', () => {
    const dims = computeLabelDimensionsPx({
      labelWidthMm: 50,
      labelHeightMm: 30,
      printDirection: 'top',
    });

    expect(dims.widthPx).toBe(384);
    expect(dims.heightPx).toBe(240);
    expect(dims.printheadColsPx).toBeLessThanOrEqual(NIIMBOT_B1_MAX_PRINTHEAD_PX);
    expect(dims.feedRowsPx).toBe(240);
  });

  it('sizes 50x30 mm ("left" rotated 90° CW) to 400x240 px while keeping printhead cols <= 384', () => {
    const dims = computeLabelDimensionsPx({
      labelWidthMm: 50,
      labelHeightMm: 30,
      printDirection: 'left',
    });

    expect(dims.widthPx).toBe(400);
    expect(dims.heightPx).toBe(240);
    expect(dims.printheadColsPx).toBe(240);
    expect(dims.printheadColsPx).toBeLessThanOrEqual(NIIMBOT_B1_MAX_PRINTHEAD_PX);
    expect(dims.feedRowsPx).toBe(400);
  });

  it('supports custom configurable label sizes such as 40x30 mm (320x240 px)', () => {
    const dims = computeLabelDimensionsPx({
      labelWidthMm: 40,
      labelHeightMm: 30,
      printDirection: 'top',
    });

    expect(dims.widthPx).toBe(320);
    expect(dims.heightPx).toBe(240);
  });

  it('preserves full UTF-8 and Polish diacritics (including decomposed combining marks)', () => {
    const { createCanvas, inspect } = createFakeCanvasFactory();

    // Intentionally pass NFD decomposed "Jo\u0301z\u0301wiak" alongside Polish letters
    const rendered = renderBadgeLabel(
      {
        id: 101,
        firstName: 'Łukasz',
        lastName: 'Jo\u0301z\u0301wiak-Żółć',
      },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    // Hyphenated surname wraps cleanly at the hyphen while preserving every NFC diacritic
    const reconstructed = rendered.lines.reduce(
      (acc, line) => (acc.endsWith('-') ? `${acc}${line}` : `${acc} ${line}`).trim(),
      '',
    );
    expect(reconstructed).toBe('Łukasz Jóźwiak-Żółć');
    const drawn = inspect(rendered.canvas).drawnTexts.map((d) => d.text);
    expect(drawn).toEqual(rendered.lines);
  });

  it('auto-fits and wraps long hyphenated or multi-part names cleanly without overflowing', () => {
    const { createCanvas } = createFakeCanvasFactory();

    const shortBadge = renderBadgeLabel(
      { id: 1, firstName: 'Adam', lastName: 'Szkup' },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    const longHyphenBadge = renderBadgeLabel(
      {
        id: 2,
        firstName: 'Aleksandra Maria',
        lastName: 'Kowalska-Nowakowska',
      },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    const veryLongWordBadge = renderBadgeLabel(
      {
        id: 3,
        firstName: 'Grzegorz',
        lastName: 'Brzęczyszczykiewicz',
      },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    // Longer names scale down cleanly compared to short names
    expect(longHyphenBadge.fontSizePx).toBeLessThan(shortBadge.fontSizePx);
    expect(veryLongWordBadge.fontSizePx).toBeLessThan(shortBadge.fontSizePx);

    // Every badge stays within 4 lines and inside vertical canvas bounds
    expect(longHyphenBadge.lines.length).toBeLessThanOrEqual(4);
    expect(longHyphenBadge.lines.length * longHyphenBadge.lineHeightPx).toBeLessThanOrEqual(
      longHyphenBadge.dimensions.heightPx,
    );
    expect(veryLongWordBadge.lines).toEqual(['Grzegorz', 'Brzęczyszczykiewicz']);
  });

  it('dynamically scales font size monotonically based on attendee name length while keeping 2 lines', () => {
    const { createCanvas } = createFakeCanvasFactory();

    const short5 = renderBadgeLabel(
      { id: 10, firstName: 'Adam', lastName: 'Szkup' }, // max 5 chars
      DEFAULT_CONFIG,
      { createCanvas },
    );
    const medium10 = renderBadgeLabel(
      { id: 11, firstName: 'Andrei', lastName: 'Nalichayeu' }, // max 10 chars
      DEFAULT_CONFIG,
      { createCanvas },
    );
    const long14 = renderBadgeLabel(
      { id: 12, firstName: 'Przemysław', lastName: 'Świętochowski' }, // max 13 chars
      DEFAULT_CONFIG,
      { createCanvas },
    );
    const veryLong19 = renderBadgeLabel(
      { id: 13, firstName: 'Grzegorz', lastName: 'Brzęczyszczykiewicz' }, // max 19 chars
      DEFAULT_CONFIG,
      { createCanvas },
    );

    expect(short5.fontSizeMode).toBe('auto');
    expect(short5.lines).toHaveLength(2);
    expect(medium10.lines).toHaveLength(2);
    expect(long14.lines).toHaveLength(2);
    expect(veryLong19.lines).toHaveLength(2);

    expect(short5.fontSizePx).toBeGreaterThan(medium10.fontSizePx);
    expect(medium10.fontSizePx).toBeGreaterThan(long14.fontSizePx);
    expect(long14.fontSizePx).toBeGreaterThan(veryLong19.fontSizePx);
  });

  it('wraps extra-long compound/hyphenated names (30+ chars) to 3–4 lines instead of shrinking below 22px', () => {
    const { createCanvas } = createFakeCanvasFactory();

    const compound = renderBadgeLabel(
      {
        id: 14,
        firstName: 'Aleksandra Katarzyna',
        lastName: 'Kowalska-Nowakowska-Wiśniewska',
      },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    expect(compound.lines.length).toBeGreaterThanOrEqual(3);
    expect(compound.lines.length).toBeLessThanOrEqual(4);
    expect(compound.fontSizePx).toBeGreaterThanOrEqual(22);
  });

  it('honors manual pixel font-size override and wraps safely within label width', () => {
    const { createCanvas } = createFakeCanvasFactory();

    const manual32 = renderBadgeLabel(
      { id: 15, firstName: 'Adam', lastName: 'Jóźwiak' },
      { ...DEFAULT_CONFIG, defaultFontSize: 32 },
      { createCanvas },
    );
    const manual56 = renderBadgeLabel(
      { id: 15, firstName: 'Adam', lastName: 'Jóźwiak' },
      { ...DEFAULT_CONFIG, defaultFontSize: 56 },
      { createCanvas },
    );

    expect(manual32.fontSizeMode).toBe('manual');
    expect(manual32.fontSizePx).toBe(32);
    expect(manual56.fontSizeMode).toBe('manual');
    expect(manual56.fontSizePx).toBe(56);
  });

  it('handles extreme 200+ character unbroken strings gracefully with ellipsis capping', () => {
    const { createCanvas } = createFakeCanvasFactory();

    const extreme = renderBadgeLabel(
      {
        id: 4,
        firstName: 'Konstantynopolitańczykowianeczka'.repeat(4),
        lastName: 'BrzęczyszczykiewiczównaNowakowska'.repeat(4),
      },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    expect(extreme.lines.length).toBe(4);
    expect(extreme.fontSizePx).toBe(14);
    expect(extreme.lines[extreme.lines.length - 1].endsWith('…')).toBe(true);
  });

  it('falls back to email when first and last name are blank', () => {
    const { createCanvas } = createFakeCanvasFactory();
    const rendered = renderBadgeLabel(
      {
        id: 42,
        firstName: '   ',
        lastName: '',
        email: 'devfest@gdglodz.pl',
      },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    expect(rendered.lines.join('')).toContain('devfest@gdglodz.pl');
  });

  it('thresholds all anti-aliased pixels into strict 1-bit monochrome (#000000 or #ffffff)', () => {
    const { createCanvas, inspect } = createFakeCanvasFactory();
    const rendered = renderBadgeLabel(
      { id: 7, firstName: 'Adam', lastName: 'Jóźwiak' },
      DEFAULT_CONFIG,
      { createCanvas },
    );

    const { pixels } = inspect(rendered.canvas);
    let blackCount = 0;
    let whiteCount = 0;
    let invalidPixelCount = 0;

    for (let i = 0; i < pixels.length; i += 4) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      const a = pixels[i + 3];

      if (a !== 255 || r !== g || g !== b || (r !== 0 && r !== 255)) {
        invalidPixelCount++;
      } else if (r === 0) {
        blackCount++;
      } else {
        whiteCount++;
      }
    }

    expect(invalidPixelCount).toBe(0);
    expect(blackCount).toBeGreaterThan(0);
    expect(whiteCount).toBeGreaterThan(0);
  });

  it('encodes cleanly through @mmote/niimbluelib ImageEncoder.encodeCanvas within B1 384-dot limit', () => {
    const { createCanvas } = createFakeCanvasFactory();

    const topBadge = renderBadgeLabel(
      { id: 8, firstName: 'Adam', lastName: 'Jóźwiak' },
      { ...DEFAULT_CONFIG, printDirection: 'top' },
      { createCanvas },
    );
    const encodedTop = ImageEncoder.encodeCanvas(
      topBadge.canvas,
      PageColorType.SingleColor,
      'top',
    );
    expect(encodedTop.cols).toBe(384);
    expect(encodedTop.rows).toBe(240);
    expect(encodedTop.rowsData.some((r) => r.dataType === 'pixels' && r.blackPixelsCount > 0)).toBe(
      true,
    );

    const leftBadge = renderBadgeLabel(
      { id: 9, firstName: 'Adam', lastName: 'Jóźwiak' },
      { ...DEFAULT_CONFIG, printDirection: 'left' },
      { createCanvas },
    );
    const encodedLeft = ImageEncoder.encodeCanvas(
      leftBadge.canvas,
      PageColorType.SingleColor,
      'left',
    );
    expect(encodedLeft.cols).toBe(240);
    expect(encodedLeft.cols).toBeLessThanOrEqual(NIIMBOT_B1_MAX_PRINTHEAD_PX);
    expect(encodedLeft.rows).toBe(400);
  });

  it('composites semi-transparent pixels over white before thresholding', () => {
    const buf = new Uint8ClampedArray([0, 0, 0, 0, 0, 0, 0, 255]);
    applyMonochromeThreshold(buf, 160);

    expect(Array.from(buf)).toEqual([255, 255, 255, 255, 0, 0, 0, 255]);
  });
});
