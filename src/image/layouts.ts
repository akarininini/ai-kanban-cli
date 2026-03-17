/**
 * Layout calculations for columns and cards
 */

import type { CanvasRenderingContext2D } from 'canvas';
import { DIMENSIONS } from './styles.js';
import type { Card } from '../types/index.js';

export interface CardLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  card: Card;
  isHighlighted: boolean;
  isOverdue: boolean;
}

export interface ColumnLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  cards: CardLayout[];
}

export interface BoardLayout {
  width: number;
  height: number;
  columns: ColumnLayout[];
  headerHeight: number;
}

/**
 * Calculate text dimensions
 */
export function measureText(
  ctx: CanvasRenderingContext2D,
  text: string,
  fontSize: number,
  maxWidth: number
): { lines: string[]; height: number } {
  ctx.font = `${fontSize}px sans-serif`;

  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const metrics = ctx.measureText(testLine);

    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  const lineHeight = fontSize * 1.4;
  const height = lines.length * lineHeight;

  return { lines, height };
}

/**
 * Calculate card height based on content
 */
export function calculateCardHeight(
  ctx: CanvasRenderingContext2D,
  card: Card,
  maxWidth: number
): number {
  const { cardPadding, titleFontSize, idFontSize, cardMinHeight } = DIMENSIONS;
  const contentWidth = maxWidth - cardPadding * 2;

  // Title height (usually 1-2 lines)
  const titleHeight = measureText(ctx, card.title, titleFontSize, contentWidth).height;

  // ID height
  const idHeight = idFontSize * 1.4;

  // Content preview (first 100 chars, max 2 lines)
  const contentPreview = card.content.slice(0, 100);
  const contentHeight = contentPreview
    ? measureText(ctx, contentPreview, DIMENSIONS.bodyFontSize, contentWidth).height
    : 0;

  const totalHeight = cardPadding * 2 + titleHeight + 8 + idHeight + (contentPreview ? contentHeight + 8 : 0);

  return Math.max(totalHeight, cardMinHeight);
}

/**
 * Calculate layout for a board with its columns and cards
 */
export function calculateBoardLayout(
  ctx: CanvasRenderingContext2D,
  _boardName: string,
  columns: Array<{ name: string; order: number; cards: Card[] }>,
  options: {
    highlightCardIds?: Set<string>;
    showOnlyOverdue?: boolean;
    maxCardsPerColumn?: number;
  } = {}
): BoardLayout {
  const {
    columnWidth,
    columnGap,
    columnPadding,
    columnHeaderHeight,
    cardGap,
    boardPadding,
    headerHeight,
  } = DIMENSIONS;

  const { highlightCardIds = new Set(), showOnlyOverdue = false, maxCardsPerColumn } = options;

  // Calculate total columns width
  const totalColumnsWidth = columns.length * columnWidth + (columns.length - 1) * columnGap;
  const boardWidth = boardPadding * 2 + totalColumnsWidth;

  // Calculate each column's layout
  const columnLayouts: ColumnLayout[] = [];
  let maxHeight = 0;

  const startX = boardPadding;
  const columnStartY = boardPadding + headerHeight + columnGap;

  for (let i = 0; i < columns.length; i++) {
    const column = columns[i];
    const x = startX + i * (columnWidth + columnGap);
    const y = columnStartY;

    // Filter and limit cards
    let cards = column.cards;
    if (showOnlyOverdue) {
      cards = cards.filter(isCardOverdue);
    }
    if (maxCardsPerColumn) {
      cards = cards.slice(0, maxCardsPerColumn);
    }

    // Calculate card positions
    const cardLayouts: CardLayout[] = [];
    let cardY = y + columnHeaderHeight + columnPadding;

    for (const card of cards) {
      const cardHeight = calculateCardHeight(ctx, card, columnWidth - columnPadding * 2);
      const isOverdue = isCardOverdue(card);

      cardLayouts.push({
        x: x + columnPadding,
        y: cardY,
        width: columnWidth - columnPadding * 2,
        height: cardHeight,
        card,
        isHighlighted: highlightCardIds.has(card.id),
        isOverdue,
      });

      cardY += cardHeight + cardGap;
    }

    const columnHeight = columnHeaderHeight + columnPadding * 2 + cardLayouts.length * (cardGap) +
      cardLayouts.reduce((sum, c) => sum + c.height, 0);

    columnLayouts.push({
      x,
      y,
      width: columnWidth,
      height: columnHeight,
      name: column.name,
      cards: cardLayouts,
    });

    maxHeight = Math.max(maxHeight, columnHeight);
  }

  const boardHeight = boardPadding * 2 + headerHeight + columnGap + maxHeight;

  return {
    width: boardWidth,
    height: boardHeight,
    columns: columnLayouts,
    headerHeight,
  };
}

/**
 * Check if a card is overdue
 */
export function isCardOverdue(card: Card): boolean {
  if (!card.dueDate) return false;

  const dueDate = new Date(card.dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return dueDate < today;
}
