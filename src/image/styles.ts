/**
 * Color schemes and styling constants for board rendering
 */

export const COLORS = {
  // Background colors
  boardBackground: '#1a1a2e',
  columnHeaderBg: '#16213e',
  columnBg: '#0f0f23',
  cardBg: '#1f2937',

  // Text colors
  headerText: '#e2e8f0',
  columnTitle: '#f8fafc',
  cardTitle: '#f1f5f9',
  cardId: '#64748b',
  cardDescription: '#94a3b8',

  // Accent colors
  highlight: '#3b82f6',
  highlightBg: '#1e3a5f',
  overdue: '#ef4444',
  overdueBg: '#7f1d1d',
  border: '#334155',

  // Status colors for columns
  backlogColumn: '#6366f1',
  inProgressColumn: '#f59e0b',
  doneColumn: '#22c55e',
  defaultColumn: '#64748b',
} as const;

export const DIMENSIONS = {
  // Column layout
  columnWidth: 280,
  columnPadding: 12,
  columnGap: 16,

  // Card layout
  cardPadding: 12,
  cardGap: 10,
  cardMinHeight: 80,
  cardBorderRadius: 6,

  // Board layout
  boardPadding: 20,
  headerHeight: 50,
  columnHeaderHeight: 40,

  // Text
  titleFontSize: 16,
  bodyFontSize: 12,
  idFontSize: 10,
  headerFontSize: 24,
  columnTitleFontSize: 14,
} as const;

export const FONTS = {
  regular: 'KanbanFont, sans-serif',
  bold: 'KanbanFont, sans-serif',
  mono: 'KanbanFont, monospace',
} as const;

/**
 * Get column accent color based on column name
 */
export function getColumnColor(columnName: string): string {
  const name = columnName.toLowerCase();

  if (name.includes('backlog') || name.includes('todo') || name.includes('to do')) {
    return COLORS.backlogColumn;
  }
  if (name.includes('progress') || name.includes('doing') || name.includes('in progress')) {
    return COLORS.inProgressColumn;
  }
  if (name.includes('done') || name.includes('complete') || name.includes('finished')) {
    return COLORS.doneColumn;
  }

  return COLORS.defaultColumn;
}
