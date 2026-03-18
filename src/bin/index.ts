#!/usr/bin/env node
// AI Kanban CLI - CLI entry point

import { Command } from 'commander';
import { VERSION } from '../index.js';
import {
  createBoard,
  listBoards,
  showBoard,
  deleteBoard,
  archiveBoard,
  exportBoardImage,
  listBoardImages,
  cleanupBoardImages
} from '../commands/board.js';
import {
  addColumn,
  renameColumn,
  moveColumn,
  deleteColumn,
  listColumns
} from '../commands/column.js';
import {
  addCard,
  showCard,
  editCard,
  moveCard,
  deleteCard,
  listCards,
  searchCards,
  deadlineSummary,
  exportSearchImage
} from '../commands/card.js';
import {
  validateBoard,
  validateAll,
  exportSchema
} from '../commands/schema.js';

const program = new Command();

// Global state for JSON output
let jsonOutput = false;

program
  .name('kanban')
  .description('A file-based Kanban CLI tool designed for AI agents')
  .version(VERSION)
  .option('--json', 'Output in JSON format', false)
  .option('-v, --verbose', 'Enable verbose output', false)
  .hook('preAction', (thisCommand) => {
    jsonOutput = thisCommand.opts().json;
  });

// Board commands
const boardCmd = program.command('board').description('Manage kanban boards');

boardCmd
  .command('create <name>')
  .description('Create a new board')
  .option('-c, --columns <columns...>', 'Custom column names')
  .action((name, options) => {
    try {
      const columns = options.columns?.map((col: string, idx: number) => ({
        name: col,
        order: idx
      }));
      const board = createBoard(name, columns);
      output(board, `Board '${name}' created successfully`);
    } catch (err) {
      handleError(err);
    }
  });

boardCmd
  .command('list')
  .description('List all boards')
  .action(() => {
    try {
      const boards = listBoards();
      output(boards, boards.length === 0 ? 'No boards found' : `Found ${boards.length} board(s)`);
    } catch (err) {
      handleError(err);
    }
  });

boardCmd
  .command('show <name>')
  .description('Show board details')
  .action((name) => {
    try {
      const board = showBoard(name);
      output(board, `Board: ${name}`);
    } catch (err) {
      handleError(err);
    }
  });

boardCmd
  .command('delete <name>')
  .description('Delete a board')
  .action((name) => {
    try {
      deleteBoard(name);
      output({ success: true }, `Board '${name}' deleted`);
    } catch (err) {
      handleError(err);
    }
  });

boardCmd
  .command('archive <name>')
  .description('Archive a board')
  .action((name) => {
    try {
      const archivePath = archiveBoard(name);
      output({ archivePath }, `Board '${name}' archived to ${archivePath}`);
    } catch (err) {
      handleError(err);
    }
  });

boardCmd
  .command('export <name>')
  .description('Export board as image')
  .option('--image', 'Generate image output', false)
  .option('-f, --format <format>', 'Image format (png|jpeg)', 'png')
  .option('-q, --quality <number>', 'JPEG quality (1-100)', parseInt)
  .option('-o, --output <path>', 'Output file path')
  .option('--open', 'Open image after generation', false)
  .option('--highlight <ids...>', 'Card IDs to highlight')
  .option('--overdue', 'Show only overdue cards', false)
  .action((name, options) => {
    try {
      if (!options.image) {
        throw new Error('Please specify --image to export as image');
      }

      const result = exportBoardImage(name, {
        format: options.format,
        quality: options.quality,
        output: options.output,
        highlight: options.highlight,
        overdue: options.overdue,
      });

      output(result, `Board '${name}' exported to ${result.path}`);

      // Open image if requested
      if (options.open) {
        const { execSync } = require('child_process');
        const platform = process.platform;
        if (platform === 'darwin') {
          execSync(`open "${result.path}"`);
        } else if (platform === 'win32') {
          execSync(`start "" "${result.path}"`);
        } else {
          execSync(`xdg-open "${result.path}"`);
        }
      }
    } catch (err) {
      handleError(err);
    }
  });

boardCmd
  .command('images')
  .description('List or manage generated board images')
  .option('-b, --board <name>', 'Filter by board name')
  .option('--cleanup', 'Remove old images')
  .option('--days <number>', 'Retention days for cleanup', parseInt)
  .action((options) => {
    try {
      if (options.cleanup) {
        const result = cleanupBoardImages(options.days);
        output(result, `Cleaned up ${result.removed} image(s), freed ${formatSize(result.totalSize)}`);
      } else {
        const images = listBoardImages(options.board);
        const formattedImages = images.map(img => ({
          filename: img.filename,
          board: img.boardName,
          created: img.createdAt.toISOString(),
          size: formatSize(img.size),
          path: img.path,
        }));
        output(formattedImages, `Found ${images.length} image(s)`);
      }
    } catch (err) {
      handleError(err);
    }
  });

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// Column commands
const columnCmd = program.command('column').description('Manage board columns');

columnCmd
  .command('add <board> <name>')
  .description('Add a new column to a board')
  .action((board, name) => {
    try {
      const columns = addColumn(board, name);
      output(columns, `Column '${name}' added to board '${board}'`);
    } catch (err) {
      handleError(err);
    }
  });

columnCmd
  .command('rename <board> <old> <new>')
  .description('Rename a column')
  .action((board, oldName, newName) => {
    try {
      const columns = renameColumn(board, oldName, newName);
      output(columns, `Column renamed from '${oldName}' to '${newName}'`);
    } catch (err) {
      handleError(err);
    }
  });

columnCmd
  .command('move <board> <name>')
  .description('Move a column to a new position')
  .option('-p, --position <number>', 'New position', parseInt)
  .action((board, name, options) => {
    try {
      const columns = moveColumn(board, name, options.position ?? 0);
      output(columns, `Column '${name}' moved`);
    } catch (err) {
      handleError(err);
    }
  });

columnCmd
  .command('delete <board> <name>')
  .description('Delete a column')
  .action((board, name) => {
    try {
      const columns = deleteColumn(board, name);
      output(columns, `Column '${name}' deleted`);
    } catch (err) {
      handleError(err);
    }
  });

columnCmd
  .command('list <board>')
  .description('List columns in a board')
  .action((board) => {
    try {
      const columns = listColumns(board);
      output(columns, `Columns in '${board}'`);
    } catch (err) {
      handleError(err);
    }
  });

// Card commands
const cardCmd = program.command('card').description('Manage cards');

cardCmd
  .command('add <board> <column> <title>')
  .description('Create a new card')
  .option('-c, --content <content>', 'Card content/description')
  .option('-t, --tags <tags...>', 'Tags for the card')
  .option('-d, --due <date>', 'Due date (YYYY-MM-DD format)')
  .action((board, column, title, options) => {
    try {
      // Validate due date format if provided
      if (options.due && !/^\d{4}-\d{2}-\d{2}$/.test(options.due)) {
        throw new Error('Invalid date format. Use YYYY-MM-DD');
      }
      const card = addCard(board, column, title, options.content ?? '', options.tags ?? [], options.due);
      output(card, `Card '${card.id}' created`);
    } catch (err) {
      handleError(err);
    }
  });

cardCmd
  .command('show <board> <id>')
  .description('Show card details')
  .action((board, id) => {
    try {
      const card = showCard(board, id);
      output(card, `Card: ${card.title}`);
    } catch (err) {
      handleError(err);
    }
  });

cardCmd
  .command('edit <board> <id>')
  .description('Edit a card')
  .option('--title <title>', 'New title')
  .option('--content <content>', 'New content')
  .option('--tags <tags...>', 'New tags')
  .option('-d, --due <date>', 'Due date (YYYY-MM-DD format, or "none" to remove)')
  .action((board, id, options) => {
    try {
      const updates: { title?: string; content?: string; tags?: string[]; dueDate?: string | null } = {};
      if (options.title) updates.title = options.title;
      if (options.content) updates.content = options.content;
      if (options.tags) updates.tags = options.tags;

      // Handle due date
      if (options.due !== undefined) {
        if (options.due.toLowerCase() === 'none') {
          updates.dueDate = null; // Signal to remove
        } else if (!/^\d{4}-\d{2}-\d{2}$/.test(options.due)) {
          throw new Error('Invalid date format. Use YYYY-MM-DD');
        } else {
          updates.dueDate = options.due;
        }
      }

      const card = editCard(board, id, updates);
      output(card, `Card '${id}' updated`);
    } catch (err) {
      handleError(err);
    }
  });

cardCmd
  .command('move <board> <id> <column>')
  .description('Move a card to a different column')
  .action((board, id, column) => {
    try {
      const card = moveCard(board, id, column);
      output(card, `Card '${id}' moved to '${column}'`);
    } catch (err) {
      handleError(err);
    }
  });

cardCmd
  .command('delete <board> <id>')
  .description('Delete a card')
  .action((board, id) => {
    try {
      deleteCard(board, id);
      output({ success: true }, `Card '${id}' deleted`);
    } catch (err) {
      handleError(err);
    }
  });

cardCmd
  .command('list <board>')
  .description('List cards in a board')
  .option('-c, --column <column>', 'Filter by column')
  .option('-t, --tag <tag>', 'Filter by tag')
  .option('--overdue', 'Show only overdue cards')
  .option('--due-soon', 'Show cards due soon (within 3 days by default)')
  .option('--days <number>', 'Custom days for --due-soon filter', parseInt)
  .option('--sort <field>', 'Sort by field (deadline)')
  .action((board, options) => {
    try {
      const cards = listCards(board, {
        column: options.column,
        tag: options.tag,
        overdue: options.overdue,
        dueSoon: options.dueSoon,
        dueSoonDays: options.days,
        sort: options.sort
      });
      output(cards, `Found ${cards.length} card(s)`);
    } catch (err) {
      handleError(err);
    }
  });

cardCmd
  .command('search <board> <keyword>')
  .description('Search cards by keyword')
  .option('--image', 'Generate image output', false)
  .option('-f, --format <format>', 'Image format (png|jpeg)', 'png')
  .option('-o, --output <path>', 'Output file path')
  .option('--open', 'Open image after generation', false)
  .action((board, keyword, options) => {
    try {
      if (options.image) {
        const result = exportSearchImage(board, keyword, {
          format: options.format,
          output: options.output,
        });

        output(result, `Search results for '${keyword}' exported to ${result.path}`);

        // Open image if requested
        if (options.open) {
          const { execSync } = require('child_process');
          const platform = process.platform;
          if (platform === 'darwin') {
            execSync(`open "${result.path}"`);
          } else if (platform === 'win32') {
            execSync(`start "" "${result.path}"`);
          } else {
            execSync(`xdg-open "${result.path}"`);
          }
        }
      } else {
        const cards = searchCards(board, keyword);
        output(cards, `Found ${cards.length} card(s) matching '${keyword}'`);
      }
    } catch (err) {
      handleError(err);
    }
  });

cardCmd
  .command('deadline <board>')
  .description('Show deadline summary for a board')
  .action((board) => {
    try {
      const summary = deadlineSummary(board);
      output(summary, `Deadline summary for '${board}'`);
    } catch (err) {
      handleError(err);
    }
  });

// Schema commands
const schemaCmd = program.command('schema').description('Validate and export schemas');

schemaCmd
  .command('validate [board]')
  .description('Validate board structure')
  .option('-a, --all', 'Validate all boards')
  .action((board, options) => {
    try {
      if (options.all || !board) {
        const results = validateAll();
        output(results, `Validated ${results.length} board(s)`);
      } else {
        const result = validateBoard(board);
        output(result, result.valid ? `Board '${board}' is valid` : `Board '${board}' has errors`);
      }
    } catch (err) {
      handleError(err);
    }
  });

schemaCmd
  .command('export')
  .description('Export schema definitions')
  .option('-f, --format <format>', 'Output format (json|typescript)', 'json')
  .action((options) => {
    try {
      const schema = exportSchema(options.format);
      console.log(schema);
    } catch (err) {
      handleError(err);
    }
  });

// Helper functions
function output(data: unknown, message: string): void {
  if (jsonOutput) {
    console.log(JSON.stringify(data, null, 2));
  } else {
    console.log(message);
    if (typeof data === 'object' && data !== null) {
      console.log(JSON.stringify(data, null, 2));
    }
  }
}

function handleError(err: unknown): never {
  const message = err instanceof Error ? err.message : 'Unknown error';
  console.error(`Error: ${message}`);
  process.exit(1);
}

// Main entry point - wrap in async to initialize CanvasKit
async function main() {
  // Import and initialize CanvasKit before parsing commands
  const { initCanvasKit } = await import('../image/canvaskit.js');
  await initCanvasKit();

  program.parse();
}

main().catch((err) => {
  handleError(err);
});
