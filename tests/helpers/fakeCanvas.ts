import { splitGraphemes } from '../../src/renderer';

export interface DrawnTextCall {
  text: string;
  x: number;
  y: number;
  font: string;
}

export interface FakeCanvasInspection {
  drawnTexts: DrawnTextCall[];
  pixels: Uint8ClampedArray;
}

function parseFontSizePx(fontSpec: string): number {
  const match = fontSpec.match(/(\d+(?:\.\d+)?)px/);
  return match ? Number(match[1]) : 16;
}

function parseHexOrCssColor(style: string): [number, number, number] {
  const clean = style.trim().toLowerCase();
  if (clean === '#ffffff' || clean === '#fff' || clean === 'white') {
    return [255, 255, 255];
  }
  if (clean === '#000000' || clean === '#000' || clean === 'black') {
    return [0, 0, 0];
  }
  const hex6 = clean.match(/^#([0-9a-f]{6})$/);
  if (hex6) {
    const val = parseInt(hex6[1], 16);
    return [(val >> 16) & 0xff, (val >> 8) & 0xff, val & 0xff];
  }
  return [0, 0, 0];
}

/**
 * Deterministic 2D Canvas fake for jsdom unit tests.
 * Accurately simulates font-size proportional text measurement (including UTF-8 graphemes)
 * and writes synthetic core + anti-aliased gray pixels into an RGBA buffer so
 * 1-bit monochrome thresholding and ImageEncoder tests operate on real pixel data.
 */
export function createFakeCanvasFactory(): {
  createCanvas: (width: number, height: number) => HTMLCanvasElement;
  inspect: (canvas: HTMLCanvasElement) => FakeCanvasInspection;
} {
  const inspections = new WeakMap<HTMLCanvasElement, FakeCanvasInspection>();

  const createCanvas = (initialWidth: number, initialHeight: number): HTMLCanvasElement => {
    let width = initialWidth;
    let height = initialHeight;
    let pixels = new Uint8ClampedArray(width * height * 4);
    const drawnTexts: DrawnTextCall[] = [];

    let fillStyle = '#000000';
    let font = '700 24px sans-serif';
    let textAlign: CanvasTextAlign = 'start';
    let textBaseline: CanvasTextBaseline = 'alphabetic';

    const resizeBuffer = () => {
      pixels = new Uint8ClampedArray(Math.max(1, width) * Math.max(1, height) * 4);
      inspection.pixels = pixels;
    };

    const fakeCtx = {
      get fillStyle() {
        return fillStyle;
      },
      set fillStyle(val: string) {
        fillStyle = String(val);
      },
      get font() {
        return font;
      },
      set font(val: string) {
        font = String(val);
      },
      get textAlign() {
        return textAlign;
      },
      set textAlign(val: CanvasTextAlign) {
        textAlign = val;
      },
      get textBaseline() {
        return textBaseline;
      },
      set textBaseline(val: CanvasTextBaseline) {
        textBaseline = val;
      },

      measureText(text: string): TextMetrics {
        const fontSize = parseFontSizePx(font);
        const graphemes = splitGraphemes(text);
        // Realistic average bold sans-serif advance width (~0.58 * fontSize per grapheme)
        const measuredWidth = graphemes.reduce((acc, ch) => {
          if (ch === ' ') return acc + fontSize * 0.28;
          if ('iIl1.,:;\'|!'.includes(ch)) return acc + fontSize * 0.34;
          if ('mMwW'.includes(ch)) return acc + fontSize * 0.82;
          return acc + fontSize * 0.58;
        }, 0);
        return { width: measuredWidth } as TextMetrics;
      },

      fillRect(x: number, y: number, w: number, h: number): void {
        const [r, g, b] = parseHexOrCssColor(fillStyle);
        const x0 = Math.max(0, Math.floor(x));
        const y0 = Math.max(0, Math.floor(y));
        const x1 = Math.min(width, Math.ceil(x + w));
        const y1 = Math.min(height, Math.ceil(y + h));
        for (let py = y0; py < y1; py++) {
          for (let px = x0; px < x1; px++) {
            const idx = (py * width + px) * 4;
            pixels[idx] = r;
            pixels[idx + 1] = g;
            pixels[idx + 2] = b;
            pixels[idx + 3] = 255;
          }
        }
      },

      fillText(text: string, x: number, y: number): void {
        drawnTexts.push({ text, x, y, font });
        const fontSize = parseFontSizePx(font);
        const textWidth = this.measureText(text).width;
        const startX =
          textAlign === 'center' ? Math.round(x - textWidth / 2) : Math.round(x);
        const startY =
          textBaseline === 'middle' ? Math.round(y - fontSize / 2) : Math.round(y);
        const endX = Math.min(width - 1, Math.max(0, Math.round(startX + textWidth)));
        const endY = Math.min(height - 1, Math.max(0, Math.round(startY + fontSize * 0.8)));

        // Paint solid black glyph core + synthetic anti-aliased gray border pixels
        for (let py = Math.max(0, startY); py <= endY; py++) {
          for (let px = Math.max(0, startX); px <= endX; px++) {
            const isEdge =
              py === Math.max(0, startY) ||
              py === endY ||
              px === Math.max(0, startX) ||
              px === endX;
            const shade = isEdge ? 190 : 0; // 190 = light anti-aliased fringe, 0 = pure black core
            const idx = (py * width + px) * 4;
            pixels[idx] = shade;
            pixels[idx + 1] = shade;
            pixels[idx + 2] = shade;
            pixels[idx + 3] = 255;
          }
        }
      },

      getImageData(_sx: number, _sy: number, sw: number, sh: number): ImageData {
        const copy = new Uint8ClampedArray(pixels.length);
        copy.set(pixels);
        return {
          data: copy,
          width: sw,
          height: sh,
          colorSpace: 'srgb',
        } as ImageData;
      },

      putImageData(imageData: ImageData): void {
        pixels.set(imageData.data.subarray(0, pixels.length));
      },

      drawImage(): void {
        // No-op in unit tests
      },
    };

    const canvas = {
      get width() {
        return width;
      },
      set width(val: number) {
        width = val;
        resizeBuffer();
      },
      get height() {
        return height;
      },
      set height(val: number) {
        height = val;
        resizeBuffer();
      },
      getContext(contextId: string) {
        return contextId === '2d' ? fakeCtx : null;
      },
    } as unknown as HTMLCanvasElement;

    const inspection: FakeCanvasInspection = {
      drawnTexts,
      pixels,
    };
    inspections.set(canvas, inspection);
    return canvas;
  };

  return {
    createCanvas,
    inspect(canvas: HTMLCanvasElement): FakeCanvasInspection {
      const found = inspections.get(canvas);
      if (!found) {
        throw new Error('Canvas was not created by createFakeCanvasFactory');
      }
      return found;
    },
  };
}
