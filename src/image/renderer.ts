/**
 * Board canvas rendering logic
 */

import { createCanvas, type Canvas, type CanvasRenderingContext2D } from 'canvas';
import { COLORS, DIMENSIONS, FONTS, getColumnColor } from './styles.js';
import { calculateBoardLayout, BoardLayout, CardLayout } from './layouts.js';
import type { Card } from '../types/index.js';

export interface RenderOptions {
  highlightCardIds?: string[];
  showOnlyOverdue?: boolean;
  maxCardsPerColumn?: number;
  searchKeyword?: string;
  noResults?: boolean;
}

/**
 * Render a board to a canvas
 */
export function renderBoard(
  boardName: string,
  columns: Array<{ name: string; order: number; cards: Card[] }>,
  options: RenderOptions = {}
): Canvas {
  // Create a temporary context for measurements
  const tempCanvas = createCanvas(1, 1);
  const tempCtx = tempCanvas.getContext('2d');

  // Calculate layout
  const highlightSet = new Set(options.highlightCardIds || []);
  const layout = calculateBoardLayout(tempCtx, boardName, columns, {
    highlightCardIds: highlightSet,
    showOnlyOverdue: options.showOnlyOverdue,
    maxCardsPerColumn: options.maxCardsPerColumn,
  });

  // Create actual canvas with calculated dimensions
  const canvas = createCanvas(layout.width, layout.height);
  const ctx = canvas.getContext('2d');

  // Draw background
  ctx.fillStyle = COLORS.boardBackground;
  ctx.fillRect(0, 0, layout.width, layout.height);

  // Draw header
  drawHeader(ctx, boardName, layout.width, options.searchKeyword, options.noResults);

  // Draw columns
  for (const columnLayout of layout.columns) {
    drawColumn(ctx, columnLayout);
  }

  return canvas;
}

/**
 * Draw board header
 */
function drawHeader(ctx: CanvasRenderingContext2D, boardName: string, width: number, searchKeyword?: string, noResults?: boolean): void {
  const { boardPadding, headerHeight, headerFontSize } = DIMENSIONS;

  ctx.fillStyle = COLORS.headerText;
  ctx.font = `bold ${headerFontSize}px ${FONTS.bold}`;
  ctx.textBaseline = 'middle';

  const textX = boardPadding;
  const textY = boardPadding + headerHeight / 2;

  ctx.fillText(boardName, textX, textY);

  // Draw search keyword subtitle if provided
  if (searchKeyword) {
    const subtitleFontSize = 14;
    ctx.font = `${subtitleFontSize}px ${FONTS.regular}`;
    ctx.fillStyle = noResults ? COLORS.overdue : COLORS.cardId;

    const subtitle = noResults
      ? `No results for: "${searchKeyword}"`
      : `Search: "${searchKeyword}"`;
    const subtitleWidth = ctx.measureText(subtitle).width;
    ctx.fillText(subtitle, width - boardPadding - subtitleWidth, textY);
  }
}

/**
 * Draw a column with its cards
 */
function drawColumn(ctx: CanvasRenderingContext2D, columnLayout: BoardLayout['columns'][0]): void {
  const { x, y, width, height, name, cards } = columnLayout;
  const { columnHeaderHeight, columnTitleFontSize, cardBorderRadius } = DIMENSIONS;

  // Draw column background
  ctx.fillStyle = COLORS.columnBg;
  drawRoundRect(ctx, x, y, width, height, 8);
  ctx.fill();

  // Draw column header
  const columnColor = getColumnColor(name);
  ctx.fillStyle = COLORS.columnHeaderBg;
  drawRoundRect(ctx, x, y, width, columnHeaderHeight, 8, true, false);
  ctx.fill();

  // Draw column title with accent bar
  ctx.fillStyle = columnColor;
  ctx.fillRect(x, y, 4, columnHeaderHeight);

  // Draw column name and card count
  ctx.fillStyle = COLORS.columnTitle;
  ctx.font = `bold ${columnTitleFontSize}px ${FONTS.bold}`;
  ctx.textBaseline = 'middle';

  const titleX = x + 12;
  const titleY = y + columnHeaderHeight / 2;
  const titleText = `${name} (${cards.length})`;
  ctx.fillText(titleText, titleX, titleY);

  // Draw cards
  for (const cardLayout of cards) {
    drawCard(ctx, cardLayout);
  }
}

/**
 * Draw a single card
 */
function drawCard(ctx: CanvasRenderingContext2D, cardLayout: CardLayout): void {
  const { x, y, width, height, card, isHighlighted, isOverdue } = cardLayout;
  const { cardPadding, cardBorderRadius, titleFontSize, idFontSize, bodyFontSize } = DIMENSIONS;

  // Determine card background color
  let bgColor: string = COLORS.cardBg;
  let borderColor: string = COLORS.border;

  if (isOverdue) {
    bgColor = COLORS.overdueBg;
    borderColor = COLORS.overdue;
  } else if (isHighlighted) {
    bgColor = COLORS.highlightBg;
    borderColor = COLORS.highlight;
  }

  // Draw card background
  ctx.fillStyle = bgColor;
  drawRoundRect(ctx, x, y, width, height, cardBorderRadius);
  ctx.fill();

  // Draw card border
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = isHighlighted || isOverdue ? 2 : 1;
  drawRoundRect(ctx, x, y, width, height, cardBorderRadius);
  ctx.stroke();

  // Draw card content
  const contentX = x + cardPadding;
  let contentY = y + cardPadding;
  const contentWidth = width - cardPadding * 2;

  // Draw title
  ctx.fillStyle = COLORS.cardTitle;
  ctx.font = `bold ${titleFontSize}px ${FONTS.bold}`;
  ctx.textBaseline = 'top';

  const titleLines = wrapText(ctx, card.title, contentWidth, titleFontSize);
  for (const line of titleLines.slice(0, 2)) {
    ctx.fillText(line, contentX, contentY);
    contentY += titleFontSize * 1.4;
  }

  // Draw ID
  contentY += 4;
  ctx.fillStyle = COLORS.cardId;
  ctx.font = `${idFontSize}px ${FONTS.mono}`;
  ctx.fillText(`#${card.id}`, contentX, contentY);
  contentY += idFontSize * 1.4;

  // Draw content preview
  if (card.content) {
    contentY += 4;
    ctx.fillStyle = COLORS.cardDescription;
    ctx.font = `${bodyFontSize}px ${FONTS.regular}`;

    const preview = card.content.slice(0, 100);
    const previewLines = wrapText(ctx, preview, contentWidth, bodyFontSize);

    for (const line of previewLines.slice(0, 2)) {
      ctx.fillText(line, contentX, contentY);
      contentY += bodyFontSize * 1.4;
    }
  }

  // Draw overdue indicator
  if (isOverdue) {
    ctx.fillStyle = COLORS.overdue;
    ctx.font = `bold ${idFontSize}px ${FONTS.bold}`;
    const overdueText = 'OVERDUE';
    const overdueWidth = ctx.measureText(overdueText).width;
    ctx.fillText(overdueText, x + width - overdueWidth - cardPadding, y + cardPadding + idFontSize);
  }
}

/**
 * Wrap text to fit within a maximum width
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  fontSize: number
): string[] {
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

  return lines;
}

/**
 * Draw a rounded rectangle
 */
function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  roundTop: boolean = true,
  roundBottom: boolean = true
): void {
  ctx.beginPath();

  if (roundTop) {
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  } else {
    ctx.moveTo(x, y);
    ctx.lineTo(x + width, y);
  }

  if (roundBottom) {
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  } else {
    ctx.lineTo(x + width, y + height);
    ctx.lineTo(x, y + height);
  }

  if (roundTop) {
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
  } else {
    ctx.lineTo(x, y);
  }

  ctx.closePath();
}
