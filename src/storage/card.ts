import { writeFileSync, readFileSync, existsSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import type { Card, CardFrontmatter } from '../types/index.js';
import { getCardPath } from './path.js';
import { boardExists } from './board.js';

/**
 * Build card file content with frontmatter
 */
function buildCardContent(frontmatter: CardFrontmatter, content: string): string {
  const data: Record<string, unknown> = {
    id: frontmatter.id,
    title: frontmatter.title,
    created: frontmatter.created,
    updated: frontmatter.updated,
    tags: frontmatter.tags,
    column: frontmatter.column,
  };

  // Only include dueDate if it's defined
  if (frontmatter.dueDate !== undefined) {
    data.dueDate = frontmatter.dueDate;
  }

  const file = matter.stringify(content, data);
  return file;
}

/**
 * Write a card to the filesystem
 */
export function writeCard(boardName: string, card: Card): void {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const frontmatter: CardFrontmatter = {
    id: card.id,
    title: card.title,
    created: card.created,
    updated: card.updated,
    tags: card.tags,
    column: card.column,
    dueDate: card.dueDate,
  };

  const content = buildCardContent(frontmatter, card.content);
  const cardPath = getCardPath(boardName, card.column, card.id);

  writeFileSync(cardPath, content, 'utf-8');
}

/**
 * Read a card from the filesystem
 */
export function readCard(boardName: string, columnName: string, cardId: string): Card {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const cardPath = getCardPath(boardName, columnName, cardId);

  if (!existsSync(cardPath)) {
    throw new Error(`Card '${cardId}' not found in column '${columnName}'`);
  }

  const fileContent = readFileSync(cardPath, 'utf-8');
  const { data, content } = matter(fileContent);

  return {
    id: data.id as string,
    title: data.title as string,
    created: data.created as string,
    updated: data.updated as string,
    tags: (data.tags as string[]) || [],
    column: data.column as string,
    content: content.trim(),
    path: cardPath,
    dueDate: data.dueDate as string | undefined,
  };
}

/**
 * Check if a card exists
 */
export function cardExists(boardName: string, columnName: string, cardId: string): boolean {
  if (!boardExists(boardName)) {
    return false;
  }

  const cardPath = getCardPath(boardName, columnName, cardId);
  return existsSync(cardPath);
}
