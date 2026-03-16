import { mkdirSync, existsSync, writeFileSync, readFileSync } from 'fs';
import { join } from 'path';
import { getStoragePath, getBoardsPath, getBoardPath, getBoardMetadataPath } from './path.js';
import type { BoardMetadata, ColumnDefinition } from '../types/index.js';
import { stringify as stringifyYaml, parse as parseYaml } from 'yaml';

/**
 * Default columns for new boards
 */
const DEFAULT_COLUMNS: ColumnDefinition[] = [
  { name: 'Backlog', order: 0 },
  { name: 'In Progress', order: 1 },
  { name: 'Done', order: 2 },
];

/**
 * Ensure the storage directory structure exists
 */
export function ensureStorageExists(): void {
  const storagePath = getStoragePath();
  const boardsPath = getBoardsPath();

  if (!existsSync(storagePath)) {
    mkdirSync(storagePath, { recursive: true });
  }

  if (!existsSync(boardsPath)) {
    mkdirSync(boardsPath, { recursive: true });
  }
}

/**
 * Create a new board directory with default structure
 * @param name Board name
 * @param columns Optional custom columns (defaults to Backlog, In Progress, Done)
 * @returns Path to the created board directory
 */
export function createBoardDirectory(
  name: string,
  columns: ColumnDefinition[] = DEFAULT_COLUMNS
): string {
  ensureStorageExists();

  const boardPath = getBoardPath(name);

  if (existsSync(boardPath)) {
    throw new Error(`Board '${name}' already exists`);
  }

  // Create board directory
  mkdirSync(boardPath, { recursive: true });

  // Create column directories
  for (const column of columns) {
    const columnPath = join(boardPath, column.name);
    mkdirSync(columnPath, { recursive: true });
  }

  // Create board metadata file
  const metadata: BoardMetadata = {
    version: '1.0',
    name,
    created: new Date().toISOString(),
    columns,
  };

  writeBoardMetadata(name, metadata);

  return boardPath;
}

/**
 * Write board metadata to .kanban.yaml
 */
export function writeBoardMetadata(boardName: string, metadata: BoardMetadata): void {
  const metadataPath = getBoardMetadataPath(boardName);
  const yamlContent = stringifyYaml(metadata);
  writeFileSync(metadataPath, yamlContent, 'utf-8');
}

/**
 * Read board metadata from .kanban.yaml
 */
export function readBoardMetadata(boardName: string): BoardMetadata {
  const boardPath = getBoardPath(boardName);

  if (!existsSync(boardPath)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadataPath = getBoardMetadataPath(boardName);

  if (!existsSync(metadataPath)) {
    throw new Error(`Board '${boardName}' has no metadata file`);
  }

  const yamlContent = readFileSync(metadataPath, 'utf-8');
  return parseYaml(yamlContent) as BoardMetadata;
}

/**
 * Check if a board exists
 */
export function boardExists(boardName: string): boolean {
  const boardPath = getBoardPath(boardName);
  return existsSync(boardPath) && existsSync(getBoardMetadataPath(boardName));
}
