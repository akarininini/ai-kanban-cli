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
 * Export board as image (always PNG at maximum quality)
 */
export interface ExportBoardImageOptions {
  output: string; // Required output path
  highlight?: string[];
  overdue?: boolean;
}

export function exportBoardImage(name: string, options: ExportBoardImageOptions): GenerateResult {
  if (!boardExists(name)) {
    throw new Error(`Board '${name}' not found`);
  }

  // Get board structure
  const columns = listColumns(name);

  // Get all cards for each column
  const columnsWithCards = columns.map(col => ({
    name: col.name,
    order: col.order,
    cards: listCards(name, col.name),
  }));

  // Generate image at maximum quality (PNG, 2x scale)
  const generateOptions: GenerateOptions = {
    outputPath: options.output,
    highlightCardIds: options.highlight,
    showOnlyOverdue: options.overdue,
    scaleFactor: 2, // Always render at 2x for sharp output
  };

  return generateBoardImage(name, columnsWithCards, generateOptions);
}
