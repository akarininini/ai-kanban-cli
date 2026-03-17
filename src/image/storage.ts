/**
 * Image file management utilities
 */

import { readdirSync, statSync, unlinkSync, mkdirSync, existsSync } from 'fs';
import { join, basename } from 'path';
import { getStoragePath } from '../storage/path.js';

export interface ImageInfo {
  filename: string;
  path: string;
  boardName: string;
  createdAt: Date;
  size: number;
}

const DEFAULT_RETENTION_DAYS = 7;
const IMAGES_DIR_NAME = 'images';

/**
 * Get the images directory path
 */
export function getImagesDir(): string {
  const storagePath = getStoragePath();
  return join(storagePath, IMAGES_DIR_NAME);
}

/**
 * Ensure the images directory exists
 */
export function ensureImagesDir(): string {
  const imagesDir = getImagesDir();
  if (!existsSync(imagesDir)) {
    mkdirSync(imagesDir, { recursive: true });
  }
  return imagesDir;
}

/**
 * List all generated images
 */
export function listImages(boardName?: string): ImageInfo[] {
  const imagesDir = getImagesDir();

  if (!existsSync(imagesDir)) {
    return [];
  }

  const entries = readdirSync(imagesDir, { withFileTypes: true });
  const images: ImageInfo[] = [];

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (!entry.name.endsWith('.png') && !entry.name.endsWith('.jpg')) continue;

    const filePath = join(imagesDir, entry.name);
    const stats = statSync(filePath);

    // Parse board name from filename (format: boardname-timestamp.ext)
    const nameWithoutExt = entry.name.replace(/\.(png|jpg)$/, '');
    const parts = nameWithoutExt.split('-');

    // Board name is everything before the timestamp (YYYY-MM-DDTHH-MM-SS)
    let extractedBoardName = 'unknown';
    for (let i = 0; i < parts.length - 1; i++) {
      const potentialTimestamp = parts.slice(i + 1).join('-');
      if (/^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}$/.test(potentialTimestamp)) {
        extractedBoardName = parts.slice(0, i + 1).join('-');
        break;
      }
    }

    // Filter by board name if specified
    if (boardName && extractedBoardName !== boardName) {
      continue;
    }

    images.push({
      filename: entry.name,
      path: filePath,
      boardName: extractedBoardName,
      createdAt: stats.birthtime,
      size: stats.size,
    });
  }

  // Sort by creation date, newest first
  return images.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

/**
 * Clean up old images
 */
export function cleanupImages(retentionDays: number = DEFAULT_RETENTION_DAYS): {
  removed: number;
  totalSize: number;
} {
  const images = listImages();
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

  let removed = 0;
  let totalSize = 0;

  for (const image of images) {
    if (image.createdAt < cutoffDate) {
      try {
        unlinkSync(image.path);
        removed++;
        totalSize += image.size;
      } catch {
        // Ignore errors during cleanup
      }
    }
  }

  return { removed, totalSize };
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
