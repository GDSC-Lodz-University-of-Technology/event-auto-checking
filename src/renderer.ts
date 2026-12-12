import type { PrintDirection } from '@mmote/niimbluelib';
import {
  DEFAULT_CONFIG,
  MIN_FONT_SIZE_PX,
  sanitizeFontSizeOption,
  type BadgePrinterConfig,
  type FontSizeOption,
} from './config';

/** Niimbot B1 native thermal printhead resolution (203 dots per inch ≈ 8 px/mm). */
export const NIIMBOT_B1_DPI = 203;
/** Physical active dot count across the Niimbot B1 thermal printhead (~48 mm active area on 50 mm roll). */
export const NIIMBOT_B1_MAX_PRINTHEAD_PX = 384;
const MM_PER_INCH = 25.4;

/** Minimum single-line-per-segment font size before allowing 3–4 line wrapping on very long compound names. */
const SINGLE_LINE_KEEP_MIN_PX = 22;
const LINE_HEIGHT_RATIO = 1.22;
const MAX_AUTO_LINES = 4;

export interface BadgeAttendee {
  id: number;
  firstName: string;
  lastName: string;
  email?: string;
  ticketTitle?: string;
}

export interface LabelDimensionsPx {
  /** Canvas width in pixels. */
  widthPx: number;
  /** Canvas height in pixels. */
  heightPx: number;
  /** Active columns sent across the B1 printhead (always <= maxPrintheadPx). */
  printheadColsPx: number;
  /** Active rows fed along the label roll. */
  feedRowsPx: number;
  /** Configured physical width in mm. */
  widthMm: number;
  /** Configured physical height in mm. */
  heightMm: number;
  /** Print direction used to orient canvas relative to printhead. */
  printDirection: PrintDirection;
}

export interface TextLayoutResult {
  lines: string[];
  fontSizePx: number;
  fontSizeMode: 'auto' | 'manual';
  lineHeightPx: number;
  maxTextWidthPx: number;
  safeHeightPx: number;
}

export interface RenderedBadge {
  canvas: HTMLCanvasElement;
  dimensions: LabelDimensionsPx;
  lines: string[];
  fontSizePx: number;
  fontSizeMode: 'auto' | 'manual';
  lineHeightPx: number;
}

export interface RenderBadgeOptions {
  dpi?: number;
  maxPrintheadPx?: number;
  createCanvas?: (width: number, height: number) => HTMLCanvasElement;
  fontFamily?: string;
}

const DEFAULT_FONT_FAMILY = "'Inter', 'Segoe UI', 'Roboto', 'Noto Sans', Arial, sans-serif";

const SHARED_GRAPHEME_SEGMENTER: Intl.Segmenter | null =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

/**
 * Converts millimeters to integer pixels at the given printer DPI.
 */
export function mmToPx(mm: number, dpi: number = NIIMBOT_B1_DPI): number {
  return Math.max(8, Math.round((mm * dpi) / MM_PER_INCH));
}

/**
 * Computes canvas and printhead pixel dimensions for a label size and print direction.
 *
 * Important hardware detail for Niimbot B1:
 * A 50 mm wide label at 203 DPI is mathematically 400 px, but the B1 printhead has
 * physically 384 heating elements (~48 mm active width). Clamping the printhead-axis
 * dimension (`cols`) to 384 px prevents the printer firmware from clipping the right edge
 * and keeps centered text perfectly centered on 50x30 mm stock.
 */
export function computeLabelDimensionsPx(
  config: Pick<BadgePrinterConfig, 'labelWidthMm' | 'labelHeightMm' | 'printDirection'>,
  dpi: number = NIIMBOT_B1_DPI,
  maxPrintheadPx: number = NIIMBOT_B1_MAX_PRINTHEAD_PX,
): LabelDimensionsPx {
  const rawWidthPx = mmToPx(config.labelWidthMm, dpi);
  const rawHeightPx = mmToPx(config.labelHeightMm, dpi);

  if (config.printDirection === 'left') {
    const heightPx = Math.min(maxPrintheadPx, rawHeightPx);
    const widthPx = rawWidthPx;
    return {
      widthPx,
      heightPx,
      printheadColsPx: heightPx,
      feedRowsPx: widthPx,
      widthMm: config.labelWidthMm,
      heightMm: config.labelHeightMm,
      printDirection: config.printDirection,
    };
  }

  const widthPx = Math.min(maxPrintheadPx, rawWidthPx);
  const heightPx = rawHeightPx;
  return {
    widthPx,
    heightPx,
    printheadColsPx: widthPx,
    feedRowsPx: heightPx,
    widthMm: config.labelWidthMm,
    heightMm: config.labelHeightMm,
    printDirection: config.printDirection,
  };
}

/**
 * Normalizes whitespace and applies Unicode NFC normalization so combining
 * diacritics (e.g. Polish ą, ć, ę, ł, ń, ó, ś, ź, ż) render reliably.
 */
export function normalizeBadgeText(text: string | undefined | null): string {
  if (!text) return '';
  return text.normalize('NFC').replace(/\s+/g, ' ').trim();
}

/**
 * Extracts logical name segments (typically [firstName, lastName]) for badge layout,
 * falling back to email or attendee ID if name fields are blank.
 */
export function resolveAttendeeNameSegments(attendee: BadgeAttendee): string[] {
  const first = normalizeBadgeText(attendee.firstName);
  const last = normalizeBadgeText(attendee.lastName);

  if (first && last) return [first, last];
  if (first) return [first];
  if (last) return [last];

  const email = normalizeBadgeText(attendee.email);
  if (email) return [email];

  return [`#${attendee.id}`];
}

/**
 * Splits a string into user-perceived grapheme clusters so multi-codepoint
 * UTF-8 characters / diacritics are never sliced mid-character.
 */
export function splitGraphemes(text: string): string[] {
  if (SHARED_GRAPHEME_SEGMENTER) {
    return Array.from(SHARED_GRAPHEME_SEGMENTER.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Tokenizes a name segment into wrappable units (splitting at spaces and
 * keeping trailing hyphens attached so "Kowalska-Nowakowska" wraps cleanly
 * into "Kowalska-" + "Nowakowska").
 */
function tokenizeForWrap(segment: string): Array<{ text: string; joinWithSpace: boolean }> {
  const words = segment.split(' ').filter(Boolean);
  const tokens: Array<{ text: string; joinWithSpace: boolean }> = [];

  for (let wIdx = 0; wIdx < words.length; wIdx++) {
    const word = words[wIdx];
    const parts = word.split(/(?<=-)/).filter(Boolean);
    for (let pIdx = 0; pIdx < parts.length; pIdx++) {
      tokens.push({
        text: parts[pIdx],
        joinWithSpace: pIdx === 0 && wIdx > 0,
      });
    }
  }
  return tokens;
}

function breakLongTokenByGraphemes(
  token: string,
  maxWidthPx: number,
  measureWidth: (text: string) => number,
): string[] {
  const graphemes = splitGraphemes(token);
  const chunks: string[] = [];
  let current = '';

  for (const g of graphemes) {
    const next = current + g;
    if (current.length > 0 && measureWidth(next) > maxWidthPx) {
      chunks.push(current);
      current = g;
    } else {
      current = next;
    }
  }
  if (current) {
    chunks.push(current);
  }
  return chunks;
}

function wrapSegment(
  segment: string,
  maxWidthPx: number,
  measureWidth: (text: string) => number,
  allowHardGraphemeBreak: boolean,
): string[] | null {
  if (measureWidth(segment) <= maxWidthPx) {
    return [segment];
  }

  const tokens = tokenizeForWrap(segment);
  const lines: string[] = [];
  let currentLine = '';

  for (const token of tokens) {
    if (measureWidth(token.text) > maxWidthPx) {
      if (!allowHardGraphemeBreak) {
        return null;
      }
      if (currentLine) {
        lines.push(currentLine);
        currentLine = '';
      }
      const broken = breakLongTokenByGraphemes(token.text, maxWidthPx, measureWidth);
      for (let i = 0; i < broken.length - 1; i++) {
        lines.push(broken[i]);
      }
      currentLine = broken[broken.length - 1] ?? '';
      continue;
    }

    if (!currentLine) {
      currentLine = token.text;
      continue;
    }

    const candidate = `${currentLine}${token.joinWithSpace ? ' ' : ''}${token.text}`;
    if (measureWidth(candidate) <= maxWidthPx) {
      currentLine = candidate;
    } else {
      lines.push(currentLine);
      currentLine = token.text;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

function truncateLineWithEllipsis(
  line: string,
  maxWidthPx: number,
  measureWidth: (text: string) => number,
): string {
  const ellipsis = '…';
  if (measureWidth(line) <= maxWidthPx) return line;
  const graphemes = splitGraphemes(line);
  while (graphemes.length > 1) {
    graphemes.pop();
    const candidate = `${graphemes.join('').trimEnd()}${ellipsis}`;
    if (measureWidth(candidate) <= maxWidthPx) {
      return candidate;
    }
  }
  return ellipsis;
}

function capLinesWithEllipsis(
  rawLines: string[],
  maxLinesCount: number,
  maxTextWidthPx: number,
  measureWidth: (text: string) => number,
): string[] {
  const clamped = rawLines.slice(0, maxLinesCount);
  if (rawLines.length > maxLinesCount) {
    const overflowTail = rawLines.slice(maxLinesCount - 1).join(' ');
    clamped[maxLinesCount - 1] = truncateLineWithEllipsis(
      overflowTail,
      maxTextWidthPx,
      measureWidth,
    );
  }
  return clamped;
}

/**
 * Computes an adaptive upper font-size bound based on name grapheme length
 * so very short names (3–5 chars), medium names (7–11 chars), and longer names
 * scale proportionally across the label before exact pixel fitting.
 */
export function computeLengthBasedFontCeilingPx(
  segments: string[],
  maxTextWidthPx: number,
  safeHeightPx: number,
): number {
  const longestChars = Math.max(1, ...segments.map((s) => splitGraphemes(s).length));
  const lineCount = Math.max(1, segments.length);

  // Vertical ceiling so lines + diacritics fit comfortably inside safeHeightPx
  const verticalMaxPx = Math.min(
    68,
    Math.floor(safeHeightPx / (lineCount * LINE_HEIGHT_RATIO)),
  );

  // Gentle character-count curve for short-to-medium names (1..7 chars) so 3-char names
  // can use the full 68px ceiling while 6–7 char names already taper slightly if needed,
  // and 8+ char names are bounded smoothly by both character geometry and pixel measurement.
  const conservativeMinAdvanceRatio = 0.32; // narrow glyphs like 'i'/'l' still bounded cleanly
  const horizontalMaxPx = Math.ceil(
    maxTextWidthPx / Math.max(1, longestChars * conservativeMinAdvanceRatio),
  );

  return Math.max(MIN_FONT_SIZE_PX, Math.min(verticalMaxPx, horizontalMaxPx));
}

/**
 * Computes optimal font size and line wrapping for an attendee's name:
 * - When `fontSizeSetting === 'auto'`:
 *   1. Phase 1 keeps First Name on line 1 and Surname on line 2, scaling font size with
 *      1px precision based on name length down to 22px.
 *   2. Phase 2 wraps very long compound/hyphenated names (e.g. 25+ chars) across 3–4 lines
 *      so they print at a much more readable size instead of shrinking below 22px.
 *   3. Phase 3 handles extreme 200+ char unbroken tokens at minimum font size with ellipsis.
 * - When `fontSizeSetting` is an explicit pixel number:
 *   Locks that exact pixel font size and wraps lines within `maxTextWidthPx`.
 */
export function layoutBadgeText(
  segments: string[],
  widthPx: number,
  heightPx: number,
  measureAtFontSize: (text: string, fontSizePx: number) => number,
  fontSizeSetting: FontSizeOption = 'auto',
): TextLayoutResult {
  const paddingX = Math.max(10, Math.round(widthPx * 0.055));
  const paddingY = Math.max(10, Math.round(heightPx * 0.09));
  const maxTextWidthPx = Math.max(40, widthPx - paddingX * 2);
  const safeHeightPx = Math.max(32, heightPx - paddingY * 2);

  const normalizedOption = sanitizeFontSizeOption(fontSizeSetting, 'auto');

  // Manual fixed pixel font size override
  if (normalizedOption !== 'auto') {
    const manualFontPx = normalizedOption;
    const measure = (text: string) => measureAtFontSize(text, manualFontPx);
    const rawLines: string[] = [];
    for (const seg of segments) {
      const wrapped = wrapSegment(seg, maxTextWidthPx, measure, true) ?? [seg];
      rawLines.push(...wrapped);
    }

    const lineHeightPx = Math.round(manualFontPx * LINE_HEIGHT_RATIO);
    const maxFittingLines = Math.max(1, Math.floor(heightPx / lineHeightPx));
    const lines = capLinesWithEllipsis(rawLines, maxFittingLines, maxTextWidthPx, measure);

    return {
      lines,
      fontSizePx: manualFontPx,
      fontSizeMode: 'manual',
      lineHeightPx,
      maxTextWidthPx,
      safeHeightPx,
    };
  }

  // Phase 1: Binary search (O(log N)) to keep each logical segment (First Name / Surname)
  // on its own single line, scaling font size with 1px precision based on name length & pixel width.
  const singleLineCeilingPx = computeLengthBasedFontCeilingPx(
    segments,
    maxTextWidthPx,
    safeHeightPx,
  );
  const singleLineFloorPx = Math.max(MIN_FONT_SIZE_PX, SINGLE_LINE_KEEP_MIN_PX);

  if (segments.length <= MAX_AUTO_LINES && singleLineCeilingPx >= singleLineFloorPx) {
    let lo = singleLineFloorPx;
    let hi = singleLineCeilingPx;
    let bestPx = -1;

    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const lineHeightPx = Math.round(mid * LINE_HEIGHT_RATIO);
      const fitsVertically = segments.length * lineHeightPx <= safeHeightPx;
      const fitsHorizontally =
        fitsVertically && segments.every((seg) => measureAtFontSize(seg, mid) <= maxTextWidthPx);

      if (fitsHorizontally) {
        bestPx = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }

    if (bestPx !== -1) {
      return {
        lines: [...segments],
        fontSizePx: bestPx,
        fontSizeMode: 'auto',
        lineHeightPx: Math.round(bestPx * LINE_HEIGHT_RATIO),
        maxTextWidthPx,
        safeHeightPx,
      };
    }
  }

  // Phase 2: Binary search (O(log N)) for very long compound/hyphenated names that would
  // shrink below 22px on 2 lines, wrapping cleanly across up to 4 lines for legibility.
  const multiLineCeilingPx = Math.max(
    MIN_FONT_SIZE_PX,
    Math.min(68, Math.floor(safeHeightPx * 0.44)),
  );

  const tryMultiLineFit = (fontSizePx: number): string[] | null => {
    const isMinSize = fontSizePx === MIN_FONT_SIZE_PX;
    const measure = (text: string) => measureAtFontSize(text, fontSizePx);
    const allLines: string[] = [];

    for (const seg of segments) {
      const wrapped = wrapSegment(seg, maxTextWidthPx, measure, isMinSize);
      if (!wrapped) {
        return null;
      }
      allLines.push(...wrapped);
    }

    const lineHeightPx = Math.round(fontSizePx * LINE_HEIGHT_RATIO);
    if (allLines.length <= MAX_AUTO_LINES && allLines.length * lineHeightPx <= safeHeightPx) {
      return allLines;
    }
    return null;
  };

  let mlLo = MIN_FONT_SIZE_PX;
  let mlHi = multiLineCeilingPx;
  let bestMultiPx = -1;
  let bestMultiLines: string[] | null = null;

  while (mlLo <= mlHi) {
    const mid = (mlLo + mlHi) >> 1;
    const candidateLines = tryMultiLineFit(mid);
    if (candidateLines) {
      bestMultiPx = mid;
      bestMultiLines = candidateLines;
      mlLo = mid + 1;
    } else {
      mlHi = mid - 1;
    }
  }

  if (bestMultiPx !== -1 && bestMultiLines) {
    return {
      lines: bestMultiLines,
      fontSizePx: bestMultiPx,
      fontSizeMode: 'auto',
      lineHeightPx: Math.round(bestMultiPx * LINE_HEIGHT_RATIO),
      maxTextWidthPx,
      safeHeightPx,
    };
  }

  // Phase 3: Extreme fallback at minimum font size — cap to MAX_AUTO_LINES and ellipsize cleanly.
  const fallbackFontPx = MIN_FONT_SIZE_PX;
  const fallbackMeasure = (text: string) => measureAtFontSize(text, fallbackFontPx);
  const rawLines: string[] = [];
  for (const seg of segments) {
    const wrapped = wrapSegment(seg, maxTextWidthPx, fallbackMeasure, true) ?? [seg];
    rawLines.push(...wrapped);
  }

  const lineHeightPx = Math.round(fallbackFontPx * LINE_HEIGHT_RATIO);
  const maxFittingLines = Math.max(
    1,
    Math.min(MAX_AUTO_LINES, Math.floor(safeHeightPx / lineHeightPx)),
  );
  const clampedLines = capLinesWithEllipsis(
    rawLines,
    maxFittingLines,
    maxTextWidthPx,
    fallbackMeasure,
  );

  return {
    lines: clampedLines,
    fontSizePx: fallbackFontPx,
    fontSizeMode: 'auto',
    lineHeightPx,
    maxTextWidthPx,
    safeHeightPx,
  };
}

/**
 * Converts RGBA pixel buffer in-place to pure 1-bit monochrome (#000000 or #ffffff).
 *
 * Critical for @mmote/niimbluelib ImageEncoder in PageColorType.SingleColor mode:
 * ImageEncoder treats ANY pixel !== 0xffffff as solid black, which would otherwise
 * turn browser anti-aliased gray glyph fringes into thick black halos.
 */
export function applyMonochromeThreshold(
  rgba: Uint8ClampedArray,
  threshold: number = DEFAULT_CONFIG.threshold,
): void {
  for (let i = 0; i < rgba.length; i += 4) {
    const alpha = rgba[i + 3] / 255;
    const r = rgba[i] * alpha + 255 * (1 - alpha);
    const g = rgba[i + 1] * alpha + 255 * (1 - alpha);
    const b = rgba[i + 2] * alpha + 255 * (1 - alpha);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    const mono = luminance < threshold ? 0 : 255;
    rgba[i] = mono;
    rgba[i + 1] = mono;
    rgba[i + 2] = mono;
    rgba[i + 3] = 255;
  }
}

function buildFontSpec(fontSizePx: number, fontFamily: string): string {
  return `700 ${fontSizePx}px ${fontFamily}`;
}

export type BadgeRenderConfig = Pick<
  BadgePrinterConfig,
  'labelWidthMm' | 'labelHeightMm' | 'printDirection' | 'threshold'
> & {
  defaultFontSize?: FontSizeOption;
};

/**
 * Renders an attendee's name and surname onto a 1-bit monochrome HTMLCanvasElement
 * sized for the configured Niimbot B1 label (default: 50x30 mm -> 384x240 px @ 203 DPI).
 */
export function renderBadgeLabel(
  attendee: BadgeAttendee,
  config: BadgeRenderConfig = DEFAULT_CONFIG,
  options: RenderBadgeOptions = {},
): RenderedBadge {
  const dpi = options.dpi ?? NIIMBOT_B1_DPI;
  const maxPrintheadPx = options.maxPrintheadPx ?? NIIMBOT_B1_MAX_PRINTHEAD_PX;
  const fontFamily = options.fontFamily ?? DEFAULT_FONT_FAMILY;

  const dimensions = computeLabelDimensionsPx(config, dpi, maxPrintheadPx);
  const canvas = options.createCanvas
    ? options.createCanvas(dimensions.widthPx, dimensions.heightPx)
    : document.createElement('canvas');

  canvas.width = dimensions.widthPx;
  canvas.height = dimensions.heightPx;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Failed to acquire 2D canvas context for badge rendering');
  }

  const segments = resolveAttendeeNameSegments(attendee);
  const layout = layoutBadgeText(
    segments,
    dimensions.widthPx,
    dimensions.heightPx,
    (text, fontSizePx) => {
      ctx.font = buildFontSpec(fontSizePx, fontFamily);
      return ctx.measureText(text).width;
    },
    config.defaultFontSize ?? 'auto',
  );

  // 1. Solid pure-white background (0xffffff)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, dimensions.widthPx, dimensions.heightPx);

  // 2. Centered bold black typography
  ctx.fillStyle = '#000000';
  ctx.font = buildFontSpec(layout.fontSizePx, fontFamily);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const totalBlockHeight = layout.lines.length * layout.lineHeightPx;
  const startCenterY = (dimensions.heightPx - totalBlockHeight) / 2 + layout.lineHeightPx / 2;
  const centerX = Math.round(dimensions.widthPx / 2);

  for (let i = 0; i < layout.lines.length; i++) {
    const lineY = Math.round(startCenterY + i * layout.lineHeightPx);
    ctx.fillText(layout.lines[i], centerX, lineY);
  }

  // 3. Threshold anti-aliased edges to crisp 1-bit monochrome
  const imageData = ctx.getImageData(0, 0, dimensions.widthPx, dimensions.heightPx);
  applyMonochromeThreshold(imageData.data, config.threshold);
  ctx.putImageData(imageData, 0, 0);

  return {
    canvas,
    dimensions,
    lines: layout.lines,
    fontSizePx: layout.fontSizePx,
    fontSizeMode: layout.fontSizeMode,
    lineHeightPx: layout.lineHeightPx,
  };
}
