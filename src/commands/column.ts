import { mkdirSync, renameSync, rmSync, existsSync } from 'fs';
import { join } from 'path';
import { boardExists, readBoardMetadata, writeBoardMetadata } from '../storage/index.js';
import { getBoardPath } from '../storage/path.js';
import { listColumns as listColumnsStorage } from '../storage/list.js';
import type { Column, ColumnDefinition } from '../types/index.js';

/**
 * List all columns in a board
 */
export function listColumns(boardName: string): Column[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }
  return listColumnsStorage(boardName);
}

/**
 * Add a new column to a board
 */
export function addColumn(boardName: string, columnName: string): Column[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);

  if (metadata.columns.some(c => c.name === columnName)) {
    throw new Error(`Column '${columnName}' already exists`);
  }

  const newColumn: ColumnDefinition = {
    name: columnName,
    order: metadata.columns.length,
  };

  metadata.columns.push(newColumn);
  writeBoardMetadata(boardName, metadata);

  // Create column directory
  const boardPath = getBoardPath(boardName);
  const columnPath = join(boardPath, columnName);
  mkdirSync(columnPath, { recursive: true });

  return listColumns(boardName);
}

/**
 * Rename a column
 */
export function renameColumn(boardName: string, oldName: string, newName: string): Column[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);
  const column = metadata.columns.find(c => c.name === oldName);

  if (!column) {
    throw new Error(`Column '${oldName}' not found`);
  }

  if (metadata.columns.some(c => c.name === newName)) {
    throw new Error(`Column '${newName}' already exists`);
  }

  // Rename directory
  const boardPath = getBoardPath(boardName);
  const oldPath = join(boardPath, oldName);
  const newPath = join(boardPath, newName);

  if (existsSync(oldPath)) {
    renameSync(oldPath, newPath);
  }

  // Update metadata
  column.name = newName;
  writeBoardMetadata(boardName, metadata);

  return listColumns(boardName);
}

/**
 * Move a column to a new position
 */
export function moveColumn(boardName: string, columnName: string, newPosition: number): Column[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);
  const columnIndex = metadata.columns.findIndex(c => c.name === columnName);

  if (columnIndex === -1) {
    throw new Error(`Column '${columnName}' not found`);
  }

  // Clamp position to valid range
  const clampedPosition = Math.max(0, Math.min(newPosition, metadata.columns.length - 1));

  // Remove column from current position
  const [column] = metadata.columns.splice(columnIndex, 1);

  // Insert at new position
  metadata.columns.splice(clampedPosition, 0, column!);

  // Update order values
  metadata.columns.forEach((col, idx) => {
    col.order = idx;
  });

  writeBoardMetadata(boardName, metadata);

  return listColumns(boardName);
}

/**
 * Delete a column from a board
 */
export function deleteColumn(boardName: string, columnName: string): Column[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);
  const columnIndex = metadata.columns.findIndex(c => c.name === columnName);

  if (columnIndex === -1) {
    throw new Error(`Column '${columnName}' not found`);
  }

  if (metadata.columns.length <= 1) {
    throw new Error('Board must have at least one column');
  }

  // Remove column directory
  const boardPath = getBoardPath(boardName);
  const columnPath = join(boardPath, columnName);

  if (existsSync(columnPath)) {
    rmSync(columnPath, { recursive: true, force: true });
  }

  // Remove from metadata
  metadata.columns.splice(columnIndex, 1);

  // Update order values
  metadata.columns.forEach((col, idx) => {
    col.order = idx;
  });

  writeBoardMetadata(boardName, metadata);

  return listColumns(boardName);
}
