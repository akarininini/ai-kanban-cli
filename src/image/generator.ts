/**
 * Canvas to PNG/JPEG conversion
 */

import { Canvas } from 'canvas';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { renderBoard, RenderOptions } from './renderer.js';
import { getImagesDir } from './storage.js';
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

  // Generate image buffer
  const buffer = canvasToBuffer(canvas, format, quality);

  // Write to file
  writeFileSync(finalPath, buffer);

  return {
    path: finalPath,
    format,
    width: canvas.width,
    height: canvas.height,
    size: buffer.length,
  };
}

/**
 * Convert canvas to buffer
 */
function canvasToBuffer(canvas: Canvas, format: ImageFormat, quality: number): Buffer {
  if (format === 'jpeg') {
    // canvas toBuffer for JPEG accepts 'image/jpeg' mime type
    return canvas.toBuffer('image/jpeg', { quality: quality / 100 });
  }

  return canvas.toBuffer('image/png');
}

/**
 * Get buffer for canvas (useful for streaming)
 */
export function canvasToBufferDirect(
  canvas: Canvas,
  format: ImageFormat = 'png',
  quality: number = 90
): Buffer {
  return canvasToBuffer(canvas, format, quality);
}
