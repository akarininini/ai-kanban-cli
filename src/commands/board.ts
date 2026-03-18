import { rmSync, renameSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { createBoardDirectory, readBoardMetadata, boardExists, listBoards as listBoardsStorage } from '../storage/index.js';
import { getBoardPath, getStoragePath } from '../storage/path.js';
import { listColumns, listCards } from '../storage/list.js';
import { generateBoardImage, GenerateResult, GenerateOptions } from '../image/generator.js';
import type { Board, ColumnDefinition } from '../types/index.js';

/**
 * Create a new board
 */
export function createBoard(name: string, columns?: ColumnDefinition[]): Board {
  const boardPath = createBoardDirectory(name, columns);
  const metadata = readBoardMetadata(name);

  return {
    name,
    path: boardPath,
    metadata,
  };
}

/**
 * List all boards
 */
export function listBoards(): Board[] {
  return listBoardsStorage();
}

/**
 * Show details of a specific board
 */
export function showBoard(name: string): Board {
  if (!boardExists(name)) {
    throw new Error(`Board '${name}' not found`);
  }

  const metadata = readBoardMetadata(name);

  return {
    name,
    path: getBoardPath(name),
    metadata,
  };
}

/**
 * Delete a board
 */
export function deleteBoard(name: string): void {
  if (!boardExists(name)) {
    throw new Error(`Board '${name}' not found`);
  }

  const boardPath = getBoardPath(name);
  rmSync(boardPath, { recursive: true, force: true });
}

/**
 * Archive a board (move to archive directory)
 */
export function archiveBoard(name: string): string {
  if (!boardExists(name)) {
    throw new Error(`Board '${name}' not found`);
  }

  const storagePath = getStoragePath();
  const archivePath = join(storagePath, 'archive');

  // Ensure archive directory exists
  if (!existsSync(archivePath)) {
    mkdirSync(archivePath, { recursive: true });
  }

  const boardPath = getBoardPath(name);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const archivedBoardPath = join(archivePath, `${name}-${timestamp}`);

  renameSync(boardPath, archivedBoardPath);

  return archivedBoardPath;
}

/**
 * Export board as image
 */
export interface ExportBoardImageOptions {
  format?: 'png' | 'jpeg';
  quality?: number;
  output: string; // Required output path
  highlight?: string[];
  overdue?: boolean;
  /** DPI for rendering (72, 144, 216, etc.). Higher values produce sharper images. */
  dpi?: number;
}

export function exportBoardImage(name: string, options: ExportBoardImageOptions): GenerateResult {
  if (!boardExists(name)) {
    throw new Error(`Board '${name}' not found`);
  }

  // Get board structure
  const metadata = readBoardMetadata(name);
  const columns = listColumns(name);

  // Get all cards for each column
  const columnsWithCards = columns.map(col => ({
    name: col.name,
    order: col.order,
    cards: listCards(name, col.name),
  }));

  // Generate image
  // Convert DPI to scale factor (72 DPI = 1x, 144 DPI = 2x, etc.)
  const scaleFactor = options.dpi ? Math.round(options.dpi / 72) : 2; // Default to 144 DPI (2x)

  const generateOptions: GenerateOptions = {
    format: options.format || metadata.image?.format || 'png',
    quality: options.quality || 90,
    outputPath: options.output,
    highlightCardIds: options.highlight,
    showOnlyOverdue: options.overdue,
    scaleFactor,
  };

  return generateBoardImage(name, columnsWithCards, generateOptions);
}
