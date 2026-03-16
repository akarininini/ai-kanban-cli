/**
 * Core type definitions for AI Kanban CLI
 */

/**
 * Column definition within board metadata
 */
export interface ColumnDefinition {
  name: string;
  order: number;
}

/**
 * Board metadata stored in .kanban.yaml
 */
export interface BoardMetadata {
  version: string;
  name: string;
  created: string; // ISO-8601 timestamp
  columns: ColumnDefinition[];
}

/**
 * Complete board representation
 */
export interface Board {
  name: string;
  path: string;
  metadata: BoardMetadata;
}

/**
 * Column with filesystem path
 */
export interface Column {
  name: string;
  order: number;
  path: string;
}

/**
 * Card frontmatter stored in markdown files
 */
export interface CardFrontmatter {
  id: string;
  title: string;
  created: string; // ISO-8601 timestamp
  updated: string; // ISO-8601 timestamp
  tags: string[];
  column: string;
}

/**
 * Complete card representation
 */
export interface Card {
  id: string;
  title: string;
  created: string;
  updated: string;
  tags: string[];
  column: string;
  content: string; // Markdown body content
  path: string;
}
