/**
 * Canvas to PNG/JPEG conversion
 */

import { writeFileSync, mkdirSync, existsSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { renderBoard, RenderOptions } from './renderer.js';
import { getImagesDir } from './storage.js';
import { initCanvasKit } from './canvaskit.js';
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
 * This function requires CanvasKit to be initialized first
 */
export function generateBoardImage(
  boardName: string,
  columns: Array<{ name: string; order: number; cards: Card[] }>,
  options: GenerateOptions = {}
): GenerateResult {
  const {
    format = 'png',
    outputPath,
    ...renderOptions
  } = options;

  // Render board to canvas
  const result = renderBoard(boardName, columns, renderOptions);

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

  // Get buffer and write to file
  const buffer = result.toBuffer();
  writeFileSync(finalPath, buffer);

  return {
    path: finalPath,
    format,
    width: result.width,
    height: result.height,
    size: buffer.length,
  };
}

/**
 * Initialize the image generation system
 * Call this before using any image generation functions
 */
export async function initializeImageGeneration(): Promise<void> {
  await initCanvasKit();
}
