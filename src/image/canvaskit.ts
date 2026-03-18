/**
 * CanvasKit initialization and wrapper
 *
 * This module provides a unified interface to CanvasKit WASM
 * Uses CanvasKit's native Skia API for proper text rendering
 */

import CanvasKitInit from 'canvaskit-wasm';
import type { CanvasKit as CanvasKitType, Font, Paint, Typeface } from 'canvaskit-wasm';
import { NOTO_SANS_SC_BASE64 } from './fonts/NotoSansSC.js';

let canvasKitInstance: CanvasKitType | null = null;
let initPromise: Promise<CanvasKitType> | null = null;
let typeface: Typeface | null = null;

// Font configuration
const FONT_FAMILY = 'KanbanFont';

/**
 * Initialize CanvasKit (async)
 * Call this before using any canvas functions
 */
export async function initCanvasKit(): Promise<CanvasKitType> {
  if (canvasKitInstance) {
    return canvasKitInstance;
  }

  if (initPromise) {
    return initPromise;
  }

  initPromise = (CanvasKitInit as any)().then((ck: CanvasKitType) => {
    canvasKitInstance = ck;

    // Load font using native API
    try {
      // Convert base64 to Uint8Array - works in both Node.js and browser
      const base64 = NOTO_SANS_SC_BASE64;
      const binaryString = typeof atob === 'function'
        ? atob(base64)
        : Buffer.from(base64, 'base64').toString('binary');

      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      typeface = ck.Typeface.MakeTypefaceFromData(bytes.buffer as ArrayBuffer);
      if (!typeface) {
        console.error('Error: Failed to create typeface from font data');
      }
    } catch (err) {
      console.error('Error loading font:', err);
    }

    return ck;
  });

  return initPromise as Promise<CanvasKitType>;
}

/**
 * Get the font family name to use
 */
export function getFontFamily(): string {
  return FONT_FAMILY;
}

/**
 * Check if CanvasKit is initialized
 */
export function isCanvasKitReady(): boolean {
  return canvasKitInstance !== null;
}

/**
 * Get the CanvasKit instance (throws if not initialized)
 */
export function getCanvasKit(): CanvasKitType {
  if (!canvasKitInstance) {
    throw new Error('CanvasKit not initialized. Call initCanvasKit() first.');
  }
  return canvasKitInstance;
}

/**
 * Get the loaded typeface (may be null if font loading failed)
 */
export function getTypeface(): Typeface | null {
  return typeface;
}

/**
 * Create a Font object with the given size
 */
export function createFont(size: number, bold: boolean = false): Font | null {
  const ck = getCanvasKit();
  if (!typeface) {
    return null;
  }
  return new ck.Font(typeface, size);
}

/**
 * Create a Paint object for text
 */
export function createTextPaint(color: string): Paint {
  const ck = getCanvasKit();
  const paint = new ck.Paint();
  paint.setColor(ck.parseColorString(color));
  paint.setAntiAlias(true);
  return paint;
}

/**
 * Draw text using CanvasKit native API
 */
export function drawText(
  canvas: any, // SkCanvas
  text: string,
  x: number,
  y: number,
  fontSize: number,
  color: string,
  bold: boolean = false
): void {
  const ck = getCanvasKit();
  if (!typeface) {
    return;
  }

  const font = new ck.Font(typeface, fontSize);
  const paint = createTextPaint(color);

  canvas.drawText(text, x, y, paint, font);

  // Clean up
  font.delete();
  paint.delete();
}

/**
 * Measure text width (approximate)
 * Uses character-based estimation for simplicity
 */
export function measureTextWidth(text: string, fontSize: number): number {
  // Approximate width based on character types
  let width = 0;
  for (const char of text) {
    if (char.match(/[A-Z]/)) {
      width += 0.7;
    } else if (char.match(/[a-z]/)) {
      width += 0.5;
    } else if (char.match(/[0-9]/)) {
      width += 0.5;
    } else if (char.match(/[\u4e00-\u9fff]/)) {
      // Chinese characters
      width += 1.0;
    } else if (char === ' ') {
      width += 0.3;
    } else {
      width += 0.5;
    }
  }
  return width * fontSize;
}

/**
 * Create a native Skia surface for drawing
 */
export function createSurface(width: number, height: number): any {
  const ck = getCanvasKit();
  return ck.MakeSurface(width, height);
}

/**
 * Convert surface to PNG buffer
 */
export function surfaceToBuffer(surface: any): Buffer {
  const image = surface.makeImageSnapshot();
  const pngBytes = image.encodeToBytes();
  return Buffer.from(pngBytes);
}

// Re-export types
export type { CanvasKit, EmulatedCanvas2D } from 'canvaskit-wasm';
