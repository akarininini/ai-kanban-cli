/**
 * Canvas to PNG/JPEG conversion
 */

import { writeFileSync, mkdirSync, existsSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { renderBoard, RenderOptions } from './renderer.js';
import { getImagesDir } from './storage.js';
import { initCanvasKit, dataURLToBuffer, type EmulatedCanvas2D } from './canvaskit.js';
import type { Card } from '../types/index.js';

export type ImageFormat = 'png' | 'jpeg';

export interface GenerateOptions extends RenderOptions {
  format?: ImageFormat;
  quality?: number; // 1-100, for JPEG only
  outputPath?: string;
}

export interface GenerateResult {
  path: string;
  format: ImageFormat;
  width: number;
  height: number;
  size: number; // bytes
}

/**
 * Generate a board image and save to file
 * This function is synchronous but requires CanvasKit to be initialized first
 */
export function generateBoardImage(
  boardName: string,
  columns: Array<{ name: string; order: number; cards: Card[] }>,
  options: GenerateOptions = {}
): GenerateResult {
  const {
    format = 'png',
    quality = 90,
    outputPath,
    ...renderOptions
  } = options;

  // Render board to canvas
  const canvas = renderBoard(boardName, columns, renderOptions);

  // Determine output path
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const extension = format === 'jpeg' ? 'jpg' : 'png';
  const defaultFilename = `${boardName}-${timestamp}.${extension}`;

  const finalPath = outputPath
    ? outputPath
    : join(getImagesDir(), defaultFilename);

  // Ensure directory exists
  const dir = dirname(finalPath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  // Generate image data URL and convert to buffer
  const codec = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const qualityParam = format === 'jpeg' ? quality / 100 : 1.0;
  const dataURL = canvas.toDataURL(codec, qualityParam);
  const buffer = dataURLToBuffer(dataURL);

  // Write to file
  writeFileSync(finalPath, buffer);

  // Get file size
  const stats = statSync(finalPath);
  const size = stats.size;

  return {
    path: finalPath,
    format,
    width: canvas.width,
    height: canvas.height,
    size,
  };
}

/**
 * Initialize the image generation system
 * Call this before using any image generation functions
 */
export async function initializeImageGeneration(): Promise<void> {
  await initCanvasKit();
}

/**
 * Convert canvas to buffer (async)
 */
export async function canvasToBuffer(
  canvas: EmulatedCanvas2D,
  format: ImageFormat,
  quality: number
): Promise<Buffer> {
  const codec = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const qualityParam = format === 'jpeg' ? quality / 100 : 1.0;
  const dataURL = canvas.toDataURL(codec, qualityParam);
  return dataURLToBuffer(dataURL);
}

/**
 * Get buffer for canvas (useful for streaming) - async
 */
export async function canvasToBufferDirect(
  canvas: EmulatedCanvas2D,
  format: ImageFormat = 'png',
  quality: number = 90
): Promise<Buffer> {
  return canvasToBuffer(canvas, format, quality);
}
