/**
 * Canvas to PNG conversion (always PNG at maximum quality)
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname } from 'path';
import { renderBoard, RenderOptions } from './renderer.js';
import { initCanvasKit } from './canvaskit.js';
import type { Card } from '../types/index.js';

export interface GenerateOptions extends RenderOptions {
  outputPath: string; // Required output path
}

export interface GenerateResult {
  path: string;
  format: 'png'; // Always PNG
  width: number;
  height: number;
  size: number; // bytes
}

/**
 * Generate a board image and save to file (always PNG at maximum quality)
 * This function requires CanvasKit to be initialized first
 */
export function generateBoardImage(
  boardName: string,
  columns: Array<{ name: string; order: number; cards: Card[] }>,
  options: GenerateOptions
): GenerateResult {
  const { outputPath, ...renderOptions } = options;

  // Render board to canvas
  const result = renderBoard(boardName, columns, renderOptions);

  // Ensure directory exists
  const dir = dirname(outputPath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }

  // Get buffer and write to file
  const buffer = result.toBuffer();
  writeFileSync(outputPath, buffer);

  return {
    path: outputPath,
    format: 'png',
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
