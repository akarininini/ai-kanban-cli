import { homedir } from 'os';
import { join } from 'path';

/**
 * Get the base storage path for all kanban data
 * Uses KANBAN_HOME env var if set, otherwise defaults to ~/.kanban
 */
export function getStoragePath(): string {
  const kanbanHome = process.env.KANBAN_HOME;

  if (kanbanHome) {
    // Expand ~ to home directory
    if (kanbanHome.startsWith('~')) {
      return join(homedir(), kanbanHome.slice(1));
    }
    return kanbanHome;
  }

  return join(homedir(), '.kanban');
}

/**
 * Get the path to the boards directory
 */
export function getBoardsPath(): string {
  return join(getStoragePath(), 'boards');
}

/**
 * Get the path to a specific board
 */
export function getBoardPath(boardName: string): string {
  return join(getBoardsPath(), boardName);
}

/**
 * Get the path to a specific column within a board
 */
export function getColumnPath(boardName: string, columnName: string): string {
  return join(getBoardPath(boardName), columnName);
}

/**
 * Get the path to a specific card file
 */
export function getCardPath(boardName: string, columnName: string, cardId: string): string {
  return join(getColumnPath(boardName, columnName), `${cardId}.md`);
}

/**
 * Get the path to board metadata file
 */
export function getBoardMetadataPath(boardName: string): string {
  return join(getBoardPath(boardName), '.kanban.yaml');
}
