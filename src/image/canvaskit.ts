/**
 * CanvasKit initialization and wrapper
 *
 * This module provides a unified interface to CanvasKit WASM
 */

import CanvasKitInit from 'canvaskit-wasm';
import type { CanvasKit, EmulatedCanvas2D } from 'canvaskit-wasm';

let canvasKitInstance: CanvasKit | null = null;
let initPromise: Promise<CanvasKit> | null = null;

/**
 * Initialize CanvasKit (async)
 * Call this before using any canvas functions
 */
export async function initCanvasKit(): Promise<CanvasKit> {
  if (canvasKitInstance) {
    return canvasKitInstance;
  }

  if (initPromise) {
    return initPromise;
  }

  initPromise = CanvasKitInit().then((ck) => {
    canvasKitInstance = ck;
    return ck;
  });

  return initPromise;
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
export function getCanvasKit(): CanvasKit {
  if (!canvasKitInstance) {
    throw new Error('CanvasKit not initialized. Call initCanvasKit() first.');
  }
  return canvasKitInstance;
}

/**
 * Create a new canvas (sync - requires CanvasKit to be initialized first)
 */
export function createCanvas(width: number, height: number): EmulatedCanvas2D {
  const ck = getCanvasKit();
  return ck.MakeCanvas(width, height);
}

/**
 * Convert data URL to Buffer
 */
export function dataURLToBuffer(dataURL: string): Buffer {
  const base64 = dataURL.split(',')[1];
  return Buffer.from(base64, 'base64');
}

// Re-export types
export type { EmulatedCanvas2D } from 'canvaskit-wasm';
