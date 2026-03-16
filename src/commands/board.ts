import { rmSync, renameSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { createBoardDirectory, readBoardMetadata, boardExists, listBoards as listBoardsStorage } from '../storage/index.js';
import { getBoardPath, getStoragePath } from '../storage/path.js';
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
