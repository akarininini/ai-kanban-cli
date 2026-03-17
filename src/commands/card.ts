import { readdirSync, rmSync, existsSync } from 'fs';
import { join } from 'path';
import { boardExists, readBoardMetadata, writeCard as writeCardStorage, readCard as readCardStorage, cardExists as cardExistsStorage, listCards as listCardsStorage } from '../storage/index.js';
import { getBoardPath, getCardPath } from '../storage/path.js';
import { listColumns } from '../storage/list.js';
import type { Card, CardFrontmatter } from '../types/index.js';
import { generateCardId } from '../utils/id.js';
import { isOverdue, isDueSoon, sortByDeadline, getTodayDate, groupByDeadline } from '../utils/deadline.js';
import { generateBoardImage, GenerateResult, GenerateOptions } from '../image/generator.js';
import { ensureImagesDir } from '../image/storage.js';

/**
 * Find which column a card belongs to
 */
function findCardColumn(boardName: string, cardId: string): string | null {
  const metadata = readBoardMetadata(boardName);

  for (const col of metadata.columns) {
    if (cardExistsStorage(boardName, col.name, cardId)) {
      return col.name;
    }
  }

  return null;
}

/**
 * Add a new card to a board
 */
export function addCard(
  boardName: string,
  columnName: string,
  title: string,
  content: string = '',
  tags: string[] = [],
  dueDate?: string
): Card {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);
  if (!metadata.columns.some(c => c.name === columnName)) {
    throw new Error(`Column '${columnName}' not found`);
  }

  const now = new Date().toISOString();
  const card: Card = {
    id: generateCardId(),
    title,
    created: now,
    updated: now,
    tags,
    column: columnName,
    content,
    path: '',
    ...(dueDate && { dueDate }),
  };

  writeCardStorage(boardName, card);

  return readCardStorage(boardName, columnName, card.id);
}

/**
 * Show a card's details
 */
export function showCard(boardName: string, cardId: string): Card {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const columnName = findCardColumn(boardName, cardId);
  if (!columnName) {
    throw new Error(`Card '${cardId}' not found`);
  }

  return readCardStorage(boardName, columnName, cardId);
}

/**
 * Edit a card
 */
export function editCard(
  boardName: string,
  cardId: string,
  updates: Partial<Pick<Card, 'title' | 'content' | 'tags'>> & { dueDate?: string | null }
): Card {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const columnName = findCardColumn(boardName, cardId);
  if (!columnName) {
    throw new Error(`Card '${cardId}' not found`);
  }

  const card = readCardStorage(boardName, columnName, cardId);

  // Handle dueDate update: null means remove, string means set, undefined means keep
  let newDueDate = card.dueDate;
  if (updates.dueDate === null) {
    newDueDate = undefined;
  } else if (updates.dueDate !== undefined) {
    newDueDate = updates.dueDate;
  }

  const updatedCard: Card = {
    ...card,
    title: updates.title ?? card.title,
    content: updates.content ?? card.content,
    tags: updates.tags ?? card.tags,
    updated: new Date().toISOString(),
    dueDate: newDueDate,
  };

  writeCardStorage(boardName, updatedCard);

  return readCardStorage(boardName, columnName, cardId);
}

/**
 * Move a card to a different column
 */
export function moveCard(boardName: string, cardId: string, targetColumn: string): Card {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);
  if (!metadata.columns.some(c => c.name === targetColumn)) {
    throw new Error(`Column '${targetColumn}' not found`);
  }

  const sourceColumn = findCardColumn(boardName, cardId);
  if (!sourceColumn) {
    throw new Error(`Card '${cardId}' not found`);
  }

  if (sourceColumn === targetColumn) {
    return readCardStorage(boardName, sourceColumn, cardId);
  }

  const card = readCardStorage(boardName, sourceColumn, cardId);
  const oldPath = getCardPath(boardName, sourceColumn, cardId);

  // Update card with new column
  const updatedCard: Card = {
    ...card,
    column: targetColumn,
    updated: new Date().toISOString(),
  };

  // Write to new location
  writeCardStorage(boardName, updatedCard);

  // Delete from old location
  if (existsSync(oldPath)) {
    rmSync(oldPath);
  }

  return readCardStorage(boardName, targetColumn, cardId);
}

/**
 * Delete a card
 */
export function deleteCard(boardName: string, cardId: string): void {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const columnName = findCardColumn(boardName, cardId);
  if (!columnName) {
    throw new Error(`Card '${cardId}' not found`);
  }

  const cardPath = getCardPath(boardName, columnName, cardId);
  if (existsSync(cardPath)) {
    rmSync(cardPath);
  }
}

/**
 * List cards with optional filters
 */
export function listCards(
  boardName: string,
  options?: {
    column?: string;
    tag?: string;
    overdue?: boolean;
    dueSoon?: boolean;
    dueSoonDays?: number;
    sort?: string;
  }
): Card[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const metadata = readBoardMetadata(boardName);
  let allCards: Card[] = [];

  const columnsToList = options?.column
    ? [options.column]
    : metadata.columns.map(c => c.name);

  for (const colName of columnsToList) {
    if (metadata.columns.some(c => c.name === colName)) {
      const cards = listCardsStorage(boardName, colName);
      allCards = allCards.concat(cards);
    }
  }

  if (options?.tag) {
    allCards = allCards.filter(card => options.tag && card.tags.includes(options.tag));
  }

  // Deadline filters
  const today = getTodayDate();

  if (options?.overdue) {
    allCards = allCards.filter(card => isOverdue(card, today));
  }

  if (options?.dueSoon) {
    const days = options.dueSoonDays ?? 3;
    allCards = allCards.filter(card => isDueSoon(card, today, days));
  }

  // Sorting
  if (options?.sort === 'deadline') {
    allCards = sortByDeadline(allCards);
  }

  return allCards;
}

/**
 * Search cards by keyword in title and content
 */
export function searchCards(boardName: string, keyword: string): Card[] {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const allCards = listCards(boardName);
  const lowerKeyword = keyword.toLowerCase();

  return allCards.filter(card =>
    card.title.toLowerCase().includes(lowerKeyword) ||
    card.content.toLowerCase().includes(lowerKeyword)
  );
}

/**
 * Get deadline summary for a board
 */
export function deadlineSummary(boardName: string): {
  overdue: Card[];
  dueToday: Card[];
  dueThisWeek: Card[];
  noDeadline: Card[];
} {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const allCards = listCards(boardName);
  const today = getTodayDate();

  return groupByDeadline(allCards, today);
}

/**
 * Export search results as image
 */
export interface ExportSearchImageOptions {
  format?: 'png' | 'jpeg';
  quality?: number;
  output?: string;
}

export function exportSearchImage(
  boardName: string,
  keyword: string,
  options: ExportSearchImageOptions = {}
): GenerateResult {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  // Ensure images directory exists
  ensureImagesDir();

  // Get search results
  const matchedCards = searchCards(boardName, keyword);
  const matchedCardIds = matchedCards.map(card => card.id);

  // Get board structure
  const metadata = readBoardMetadata(boardName);
  const columns = listColumns(boardName);

  // Get all cards for each column
  const columnsWithCards = columns.map(col => ({
    name: col.name,
    order: col.order,
    cards: listCardsStorage(boardName, col.name),
  }));

  // Truncate keyword for filename (max 20 chars)
  const keywordForFilename = keyword.length > 20 ? keyword.slice(0, 20) : keyword;

  // Generate image with highlighted cards and search keyword
  const generateOptions: GenerateOptions = {
    format: options.format || metadata.image?.format || 'png',
    quality: options.quality || 90,
    outputPath: options.output,
    highlightCardIds: matchedCardIds,
    searchKeyword: keyword,
    noResults: matchedCards.length === 0,
  };

  return generateBoardImage(boardName, columnsWithCards, generateOptions);
}
