/**
 * Color schemes and styling constants for board rendering
 * Light+ inspired theme (similar to VS Code Light+)
 */

/**
 * Color palette for automatic column color assignment
 * 12 visually distinct colors that cycle when exceeded
 */
export const COLUMN_COLOR_PALETTE = [
  '#d97706', // amber
  '#0288d1', // light blue
  '#2e7d32', // green
  '#7c3aed', // violet
  '#db2777', // pink
  '#dc2626', // red
  '#ea580c', // orange
  '#0891b2', // cyan
  '#059669', // emerald
  '#4f46e5', // indigo
  '#be185d', // fuchsia
  '#b45309', // yellow-brown
] as const;

export const COLORS = {
  // Background colors - light warm tones
  boardBackground: '#ffffff',
  columnHeaderBg: '#f3f3f3',
  columnBg: '#fafafa',
  cardBg: '#ffffff',

  // Text colors - dark for light background
  headerText: '#1a1a1a',
  columnTitle: '#1a1a1a',
  cardTitle: '#1a1a1a',
  cardId: '#6e6e6e',
  cardDescription: '#5a5a5a',

  // Accent colors
  highlight: '#0066cc',
  highlightBg: '#e6f2ff',
  overdue: '#d32f2f',
  overdueBg: '#ffebee',
  border: '#e0e0e0',

  // Status colors for columns - warm but light
  backlogColumn: '#d97706',    // amber
  inProgressColumn: '#0288d1', // light blue
  doneColumn: '#2e7d32',       // green
  defaultColumn: '#757575',    // gray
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
 * Get column accent color based on column index
 * Colors cycle through the palette when index exceeds length
 */
export function getColumnColor(columnIndex: number): string {
  return COLUMN_COLOR_PALETTE[columnIndex % COLUMN_COLOR_PALETTE.length];
}

/**
 * Get column accent color based on column name (legacy fallback)
 * @deprecated Use getColumnColor with index instead for consistent coloring
 */
export function getColumnColorByName(columnName: string): string {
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
