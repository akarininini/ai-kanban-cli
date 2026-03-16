import { readdirSync, statSync } from 'fs';
import { join } from 'path';
import { getBoardsPath, getBoardPath } from './path.js';
import { boardExists, readBoardMetadata } from './board.js';
import { readCard } from './card.js';
import type { Board, Column, Card } from '../types/index.js';

/**
 * List all boards
 */
export function listBoards(): Board[] {
  const boardsPath = getBoardsPath();

  if (!statSync(boardsPath, { throwIfNoEntry: false })) {
    return [];
  }

  const entries = readdirSync(boardsPath, { withFileTypes: true });
  const boards: Board[] = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const boardName = entry.name;
      try {
        const metadata = readBoardMetadata(boardName);
        boards.push({
          name: boardName,
          path: getBoardPath(boardName),
          metadata,
        });
      } catch {
        // Skip boards without valid metadata
      }
    }
  }

  return boards;
}

/**
 * List all columns in a board
 */
export function listColumns(boardName: string): Column[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);
  const boardPath = getBoardPath(boardName);

  return metadata.columns.map(col => ({
    name: col.name,
    order: col.order,
    path: join(boardPath, col.name),
  }));
}

/**
 * List all cards in a specific column
 */
export function listCards(boardName: string, columnName: string): Card[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const boardPath = getBoardPath(boardName);
  const columnPath = join(boardPath, columnName);

  try {
    const entries = readdirSync(columnPath, { withFileTypes: true });
    const cards: Card[] = [];

    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith('.md')) {
        const cardId = entry.name.replace('.md', '');
        try {
          const card = readCard(boardName, columnName, cardId);
          cards.push(card);
        } catch {
          // Skip invalid card files
        }
      }
    }

    return cards;
  } catch {
    return [];
  }
}
