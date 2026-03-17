import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { boardExists, readBoardMetadata, listBoards } from '../storage/index.js';
import { getBoardPath } from '../storage/path.js';
import { BoardMetadataSchema, CardFrontmatterSchema } from '../schemas/index.js';
import { parse as parseYaml } from 'yaml';
import matter from 'gray-matter';
import { zodToJsonSchema } from 'zod-to-json-schema';

export interface ValidationResult {
  boardName: string;
  valid: boolean;
  errors: string[];
}

/**
 * Validate a single board's structure and files
 */
export function validateBoard(boardName: string): ValidationResult {
  if (!boardExists(boardName)) {
    throw new Error(`Board '${boardName}' not found`);
  }

  const errors: string[] = [];
  let metadataValid = false;

  // Validate board metadata
  try {
    const boardPath = getBoardPath(boardName);
    const metadataPath = join(boardPath, '.kanban.yaml');
    const yamlContent = readFileSync(metadataPath, 'utf-8');
    const metadata = parseYaml(yamlContent);

    const result = BoardMetadataSchema.safeParse(metadata);
    if (!result.success) {
      errors.push(`Board metadata: ${result.error.message}`);
    } else {
      metadataValid = true;
    }
  } catch (err) {
    errors.push(`Board metadata: ${err instanceof Error ? err.message : 'Unknown error'}`);
  }

  // Only validate cards if metadata is valid
  if (metadataValid) {
    const boardPath = getBoardPath(boardName);
    const metadata = readBoardMetadata(boardName);

    for (const column of metadata.columns) {
      const columnPath = join(boardPath, column.name);
      try {
        const entries = readdirSync(columnPath, { withFileTypes: true });

        for (const entry of entries) {
          if (entry.isFile() && entry.name.endsWith('.md')) {
            const cardPath = join(columnPath, entry.name);
            try {
              const content = readFileSync(cardPath, 'utf-8');
              const { data } = matter(content);

              const result = CardFrontmatterSchema.safeParse(data);
              if (!result.success) {
                errors.push(`Card ${entry.name}: ${result.error.message}`);
              }
            } catch (err) {
              errors.push(`Card ${entry.name}: ${err instanceof Error ? err.message : 'Parse error'}`);
            }
          }
        }
      } catch {
        // Column directory doesn't exist, skip
      }
    }
  }

  return {
    boardName,
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Validate all boards
 */
export function validateAll(): ValidationResult[] {
  const boards = listBoards();
  return boards.map(board => validateBoard(board.name));
}

/**
 * Export schemas in specified format
 */
export function exportSchema(format: 'json' | 'typescript'): string {
  if (format === 'json') {
    const jsonSchemas = {
      BoardMetadata: zodToJsonSchema(BoardMetadataSchema),
      CardFrontmatter: zodToJsonSchema(CardFrontmatterSchema),
    };
    return JSON.stringify(jsonSchemas, null, 2);
  }

  // TypeScript format
  return `// Auto-generated TypeScript types for AI Kanban

export interface ColumnDefinition {
  name: string;
  order: number;
}

export interface BoardMetadata {
  version: string;
  name: string;
  created: string;
  columns: ColumnDefinition[];
}

export interface CardFrontmatter {
  id: string;
  title: string;
  created: string;
  updated: string;
  tags: string[];
  column: string;
}
`;
}
