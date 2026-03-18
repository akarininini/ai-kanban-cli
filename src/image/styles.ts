/**
 * Color schemes and styling constants for board rendering
 * Warm color palette theme
 */

export const COLORS = {
  // Background colors - warm browns
  boardBackground: '#2d2418',
  columnHeaderBg: '#3d2e1f',
  columnBg: '#1f1a14',
  cardBg: '#3a2a1c',

  // Text colors - warm whites and tans
  headerText: '#f5e6d3',
  columnTitle: '#fff8f0',
  cardTitle: '#ffe4c9',
  cardId: '#a08060',
  cardDescription: '#c9a87c',

  // Accent colors - warm oranges and reds
  highlight: '#e07830',
  highlightBg: '#5c3d20',
  overdue: '#d94040',
  overdueBg: '#5c2020',
  border: '#5c4030',

  // Status colors for columns - warm palette
  backlogColumn: '#c9a050',    // golden yellow
  inProgressColumn: '#e07040', // coral orange
  doneColumn: '#70a050',       // warm green
  defaultColumn: '#a08060',    // warm tan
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
