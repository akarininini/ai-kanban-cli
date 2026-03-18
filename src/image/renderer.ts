/**
 * Board canvas rendering logic
 * Uses CanvasKit native Skia API for proper text rendering
 */

import {
  getCanvasKit,
  getTypeface,
  createSurface,
  surfaceToBuffer,
  measureTextWidth,
} from './canvaskit.js';
import { COLORS, DIMENSIONS, getColumnColor } from './styles.js';
import { calculateBoardLayout, BoardLayout, CardLayout } from './layouts.js';
import { truncateText, formatDate } from './text-utils.js';
import type { Card } from '../types/index.js';

export interface RenderOptions {
  highlightCardIds?: string[];
  showOnlyOverdue?: boolean;
  maxCardsPerColumn?: number;
  searchKeyword?: string;
  noResults?: boolean;
  /** Scale factor for high-DPI rendering (default: 2 for 2x/144 DPI) */
  scaleFactor?: number;
}

export interface RenderResult {
  width: number;
  height: number;
  toBuffer(): Buffer;
}

/**
 * Render a board using CanvasKit native API
 */
export function renderBoard(
  boardName: string,
  columns: Array<{ name: string; order: number; cards: Card[] }>,
  options: RenderOptions = {}
): RenderResult {
  const ck = getCanvasKit();
  const typeface = getTypeface();

  // Default scale factor for high-DPI rendering (2x = 144 DPI)
  const scaleFactor = options.scaleFactor ?? 2;

  // Create a temporary context for measurements
  const tempSurface = ck.MakeSurface(1, 1);
  if (!tempSurface) {
    throw new Error('Failed to create temporary surface');
  }
  const tempCanvas = tempSurface.getCanvas();

  // Calculate layout using temp canvas for text measurements
  const highlightSet = new Set(options.highlightCardIds || []);
  const layout = calculateBoardLayoutNative(
    tempCanvas,
    typeface,
    boardName,
    columns,
    {
      highlightCardIds: highlightSet,
      showOnlyOverdue: options.showOnlyOverdue,
      maxCardsPerColumn: options.maxCardsPerColumn,
    }
  );

  tempSurface.dispose();

  // Create actual surface with scaled dimensions for high-DPI rendering
  const scaledWidth = Math.round(layout.width * scaleFactor);
  const scaledHeight = Math.round(layout.height * scaleFactor);
  const surface = createSurface(scaledWidth, scaledHeight);
  const canvas = surface.getCanvas();

  // Scale the canvas to match the scale factor
  canvas.scale(scaleFactor, scaleFactor);

  // Clear with background color
  canvas.clear(ck.parseColorString(COLORS.boardBackground));

  // Draw header
  drawHeaderNative(canvas, typeface, boardName, layout.width, options.searchKeyword, options.noResults);

  // Draw columns
  for (const columnLayout of layout.columns) {
    drawColumnNative(canvas, typeface, columnLayout);
  }

  // Return result with buffer method
  return {
    width: scaledWidth,
    height: scaledHeight,
    toBuffer: () => {
      const buffer = surfaceToBuffer(surface);
      surface.dispose();
      return buffer;
    },
  };
}

/**
 * Calculate board layout using native CanvasKit
 */
function calculateBoardLayoutNative(
  canvas: any,
  typeface: any,
  boardName: string,
  columns: Array<{ name: string; order: number; cards: Card[] }>,
  options: { highlightCardIds?: Set<string>; showOnlyOverdue?: boolean; maxCardsPerColumn?: number }
): BoardLayout {
  // Use the existing layout calculator with a wrapper for text measurement
  const mockCtx = {
    measureText: (text: string) => {
      const width = measureTextWidth(text, 14);
      return { width };
    },
  };

  return calculateBoardLayout(mockCtx as any, boardName, columns, options);
}

/**
 * Draw header using native API
 */
function drawHeaderNative(
  canvas: any,
  typeface: any,
  boardName: string,
  width: number,
  searchKeyword?: string,
  noResults?: boolean
): void {
  const ck = getCanvasKit();
  const { boardPadding, headerHeight, headerFontSize } = DIMENSIONS;

  // Draw board name
  const paint = new ck.Paint();
  paint.setColor(ck.parseColorString(COLORS.headerText));
  paint.setAntiAlias(true);

  const font = new ck.Font(typeface, headerFontSize);

  const textY = boardPadding + headerHeight / 2;
  canvas.drawText(boardName, boardPadding, textY, paint, font);

  // Draw search keyword if provided
  if (searchKeyword) {
    const subtitleFontSize = 14;
    const subFont = new ck.Font(typeface, subtitleFontSize);

    const color = noResults ? COLORS.overdue : COLORS.cardId;
    paint.setColor(ck.parseColorString(color));

    const subtitle = noResults
      ? `No results for: "${searchKeyword}"`
      : `Search: "${searchKeyword}"`;

    const subtitleWidth = measureTextWidth(subtitle, subtitleFontSize);
    canvas.drawText(subtitle, width - boardPadding - subtitleWidth, textY, paint, subFont);

    subFont.delete();
  }

  paint.delete();
  font.delete();
}

/**
 * Draw a column using native API
 */
function drawColumnNative(
  canvas: any,
  typeface: any,
  columnLayout: BoardLayout['columns'][0]
): void {
  const ck = getCanvasKit();
  const { x, y, width, height, name, cards } = columnLayout;
  const { columnHeaderHeight, columnTitleFontSize, cardBorderRadius } = DIMENSIONS;

  // Draw column background
  const bgPaint = new ck.Paint();
  bgPaint.setColor(ck.parseColorString(COLORS.columnBg));
  bgPaint.setAntiAlias(true);
  drawRoundRectNative(canvas, bgPaint, x, y, width, height, 8);

  // Draw column header background
  bgPaint.setColor(ck.parseColorString(COLORS.columnHeaderBg));
  drawRoundRectNative(canvas, bgPaint, x, y, width, columnHeaderHeight, 8, true, false);

  // Draw accent bar
  const columnColor = getColumnColor(columnLayout.index);
  const accentPaint = new ck.Paint();
  accentPaint.setColor(ck.parseColorString(columnColor));
  accentPaint.setAntiAlias(true);
  canvas.drawRect(ck.LTRBRect(x, y, x + 4, y + columnHeaderHeight), accentPaint);

  // Draw column title
  const titlePaint = new ck.Paint();
  titlePaint.setColor(ck.parseColorString(COLORS.columnTitle));
  titlePaint.setAntiAlias(true);

  const titleFont = new ck.Font(typeface, columnTitleFontSize);
  const titleText = `${name} (${cards.length})`;
  const titleY = y + columnHeaderHeight / 2;
  canvas.drawText(titleText, x + 12, titleY, titlePaint, titleFont);

  // Draw cards
  for (const cardLayout of cards) {
    drawCardNative(canvas, typeface, cardLayout);
  }

  // Clean up
  bgPaint.delete();
  accentPaint.delete();
  titlePaint.delete();
  titleFont.delete();
}

/**
 * Draw a card using native API
 */
function drawCardNative(
  canvas: any,
  typeface: any,
  cardLayout: CardLayout
): void {
  const ck = getCanvasKit();
  const { x, y, width, height, card, isHighlighted, isOverdue } = cardLayout;
  const { cardPadding, cardBorderRadius, titleFontSize, idFontSize, bodyFontSize } = DIMENSIONS;

  // Determine colors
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
  const bgPaint = new ck.Paint();
  bgPaint.setColor(ck.parseColorString(bgColor));
  bgPaint.setAntiAlias(true);
  drawRoundRectNative(canvas, bgPaint, x, y, width, height, cardBorderRadius);

  // Draw card border
  const borderPaint = new ck.Paint();
  borderPaint.setColor(ck.parseColorString(borderColor));
  borderPaint.setAntiAlias(true);
  borderPaint.setStyle(ck.PaintStyle.Stroke);
  borderPaint.setStrokeWidth(isHighlighted || isOverdue ? 2 : 1);
  drawRoundRectNative(canvas, borderPaint, x, y, width, height, cardBorderRadius);

  const contentX = x + cardPadding;
  const contentWidth = width - cardPadding * 2;
  let contentY = y + cardPadding + titleFontSize;

  // Draw title (max 1 line with truncation)
  const titlePaint = new ck.Paint();
  titlePaint.setColor(ck.parseColorString(COLORS.cardTitle));
  titlePaint.setAntiAlias(true);
  const titleFont = new ck.Font(typeface, titleFontSize);

  const titleLines = wrapTextNative(card.title, contentWidth, titleFontSize);
  const truncatedTitleLines = truncateText(
    titleLines,
    1,
    contentWidth,
    (text) => measureTextWidth(text, titleFontSize)
  );

  for (const line of truncatedTitleLines) {
    canvas.drawText(line, contentX, contentY, titlePaint, titleFont);
    contentY += titleFontSize * 1.4;
  }

  // Draw ID and deadline on same line
  contentY += 4;
  const idPaint = new ck.Paint();
  idPaint.setColor(ck.parseColorString(COLORS.cardId));
  idPaint.setAntiAlias(true);
  const idFont = new ck.Font(typeface, idFontSize);
  canvas.drawText(`#${card.id}`, contentX, contentY, idPaint, idFont);

  // Draw deadline on the right side of ID line
  if (card.dueDate) {
    const deadlinePaint = new ck.Paint();
    deadlinePaint.setColor(ck.parseColorString(isOverdue ? COLORS.overdue : COLORS.cardId));
    deadlinePaint.setAntiAlias(true);
    const deadlineFont = new ck.Font(typeface, idFontSize);
    const deadlineText = `Due: ${formatDate(card.dueDate)}`;
    const deadlineWidth = measureTextWidth(deadlineText, idFontSize);
    canvas.drawText(deadlineText, x + width - deadlineWidth - cardPadding, contentY, deadlinePaint, deadlineFont);
    deadlinePaint.delete();
    deadlineFont.delete();
  }

  contentY += idFontSize * 1.4;

  // Draw content preview (max 3 lines with truncation)
  if (card.content) {
    contentY += 4;
    const bodyPaint = new ck.Paint();
    bodyPaint.setColor(ck.parseColorString(COLORS.cardDescription));
    bodyPaint.setAntiAlias(true);
    const bodyFont = new ck.Font(typeface, bodyFontSize);

    const preview = card.content.slice(0, 200);
    const previewLines = wrapTextNative(preview, contentWidth, bodyFontSize);
    const truncatedPreviewLines = truncateText(
      previewLines,
      3,
      contentWidth,
      (text) => measureTextWidth(text, bodyFontSize)
    );

    for (const line of truncatedPreviewLines) {
      canvas.drawText(line, contentX, contentY, bodyPaint, bodyFont);
      contentY += bodyFontSize * 1.4;
    }

    bodyPaint.delete();
    bodyFont.delete();
  }

  // Draw overdue indicator at top right
  if (isOverdue) {
    const overduePaint = new ck.Paint();
    overduePaint.setColor(ck.parseColorString(COLORS.overdue));
    overduePaint.setAntiAlias(true);
    const overdueFont = new ck.Font(typeface, idFontSize);

    const overdueText = 'OVERDUE';
    const overdueWidth = measureTextWidth(overdueText, idFontSize);
    canvas.drawText(overdueText, x + width - overdueWidth - cardPadding, y + cardPadding + idFontSize, overduePaint, overdueFont);

    overduePaint.delete();
    overdueFont.delete();
  }

  // Clean up
  bgPaint.delete();
  borderPaint.delete();
  titlePaint.delete();
  titleFont.delete();
  idPaint.delete();
  idFont.delete();
}

/**
 * Draw a rounded rectangle using native API
 */
function drawRoundRectNative(
  canvas: any,
  paint: any,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  roundTop: boolean = true,
  roundBottom: boolean = true
): void {
  const ck = getCanvasKit();

  const path = new ck.Path();

  if (roundTop) {
    path.moveTo(x + radius, y);
    path.lineTo(x + width - radius, y);
    path.quadTo(x + width, y, x + width, y + radius);
  } else {
    path.moveTo(x, y);
    path.lineTo(x + width, y);
  }

  if (roundBottom) {
    path.lineTo(x + width, y + height - radius);
    path.quadTo(x + width, y + height, x + width - radius, y + height);
    path.lineTo(x + radius, y + height);
    path.quadTo(x, y + height, x, y + height - radius);
  } else {
    path.lineTo(x + width, y + height);
    path.lineTo(x, y + height);
  }

  if (roundTop) {
    path.lineTo(x, y + radius);
    path.quadTo(x, y, x + radius, y);
  } else {
    path.lineTo(x, y);
  }

  path.close();
  canvas.drawPath(path, paint);
  path.delete();
}

/**
 * Wrap text to fit within a maximum width
 * Handles both space-separated words and Chinese characters
 */
function wrapTextNative(
  text: string,
  maxWidth: number,
  fontSize: number
): string[] {
  const lines: string[] = [];
  let currentLine = '';

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const testLine = currentLine + char;
    const lineWidth = measureTextWidth(testLine, fontSize);

    if (lineWidth > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = char;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}
