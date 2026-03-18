import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { createBoard, listBoards, showBoard, deleteBoard, archiveBoard, exportBoardImage } from '../src/commands/board.js';
import { addCard, showCard, editCard, moveCard, deleteCard, listCards, searchCards, exportSearchImage } from '../src/commands/card.js';
import { addColumn, renameColumn, moveColumn, deleteColumn, listColumns } from '../src/commands/column.js';
import { validateBoard, validateAll, exportSchema } from '../src/commands/schema.js';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync } from 'fs';
import { join } from 'path';

describe('Integration tests', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;
  let testCounter = 0;

  beforeEach(() => {
    testCounter++;
    tempDir = join(tmpdir(), `kanban-integration-test-${Date.now()}-${testCounter}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('Complete workflow', () => {
    it('should support full board lifecycle', () => {
      // Create board
      const board = createBoard('my-project');
      expect(board.name).toBe('my-project');
      expect(board.metadata.columns).toHaveLength(3);

      // Add column
      const columns = addColumn('my-project', 'Review');
      expect(columns).toHaveLength(4);
      expect(columns.some(c => c.name === 'Review')).toBe(true);

      // Add cards
      const card1 = addCard('my-project', 'Backlog', 'Task 1', 'First task content', ['feature']);
      expect(card1.title).toBe('Task 1');
      expect(card1.tags).toContain('feature');

      const card2 = addCard('my-project', 'Backlog', 'Task 2', 'Second task', ['bug', 'urgent']);
      expect(card2.tags).toEqual(['bug', 'urgent']);

      // Move card
      const movedCard = moveCard('my-project', card1.id, 'In Progress');
      expect(movedCard.column).toBe('In Progress');

      // Edit card
      const editedCard = editCard('my-project', card1.id, { title: 'Updated Task 1' });
      expect(editedCard.title).toBe('Updated Task 1');

      // List cards
      const allCards = listCards('my-project');
      expect(allCards).toHaveLength(2);

      // Search cards
      const searchResults = searchCards('my-project', 'Task');
      expect(searchResults).toHaveLength(2);

      // Validate board
      const validation = validateBoard('my-project');
      expect(validation.valid).toBe(true);

      // Delete card
      deleteCard('my-project', card1.id);
      const remainingCards = listCards('my-project');
      expect(remainingCards).toHaveLength(1);

      // Archive board
      const archivePath = archiveBoard('my-project');
      expect(existsSync(archivePath)).toBe(true);

      // Verify board is gone
      const boards = listBoards();
      expect(boards).toHaveLength(0);
    });

    it('should handle column operations', () => {
      createBoard('column-test');

      // Rename column
      const columns = renameColumn('column-test', 'Backlog', 'To Do');
      expect(columns.some(c => c.name === 'To Do')).toBe(true);

      // Move column
      const movedColumns = moveColumn('column-test', 'Done', 0);
      expect(movedColumns[0].name).toBe('Done');

      // Delete column (need to add one first to have more than 1)
      addColumn('column-test', 'New Column');
      const afterDelete = deleteColumn('column-test', 'New Column');
      expect(afterDelete.some(c => c.name === 'New Column')).toBe(false);
    });

    it('should prevent deleting last column', () => {
      createBoard('single-column');
      deleteColumn('single-column', 'In Progress');
      deleteColumn('single-column', 'Done');
      expect(() => deleteColumn('single-column', 'Backlog')).toThrow('at least one column');
    });
  });

  describe('Schema operations', () => {
    it('should export schemas', () => {
      const jsonSchema = exportSchema('json');
      expect(jsonSchema).toContain('BoardMetadata');
      expect(jsonSchema).toContain('CardFrontmatter');

      const tsSchema = exportSchema('typescript');
      expect(tsSchema).toContain('interface BoardMetadata');
      expect(tsSchema).toContain('interface CardFrontmatter');
    });

    it('should validate all boards', () => {
      createBoard('board-1');
      createBoard('board-2');

      const results = validateAll();
      expect(results).toHaveLength(2);
      expect(results.every(r => r.valid)).toBe(true);
    });
  });

  describe('Image export', () => {
    it('should export board as image', () => {
      createBoard('image-test');
      addCard('image-test', 'Backlog', 'Task 1');
      addCard('image-test', 'In Progress', 'Task 2');

      const outputPath = join(tempDir, 'image-test.png');
      const result = exportBoardImage('image-test', { output: outputPath });

      expect(result.path).toBe(outputPath);
      expect(existsSync(result.path)).toBe(true);
      expect(result.format).toBe('png');
      expect(result.size).toBeGreaterThan(0);
    });

    it('should export search results as image', () => {
      createBoard('search-image-test');
      addCard('search-image-test', 'Backlog', 'Implement login');
      addCard('search-image-test', 'Backlog', 'Fix checkout bug');

      const outputPath = join(tempDir, 'search.png');
      const result = exportSearchImage('search-image-test', 'login', { output: outputPath });

      expect(result.path).toBe(outputPath);
      expect(existsSync(result.path)).toBe(true);
      expect(result.format).toBe('png');
    });

    it('should export search results as JPEG', () => {
      createBoard('search-jpeg-test');
      addCard('search-jpeg-test', 'Backlog', 'Test card');

      const outputPath = join(tempDir, 'search.jpg');
      const result = exportSearchImage('search-jpeg-test', 'Test', { format: 'jpeg', output: outputPath });

      expect(result.path).toBe(outputPath);
      expect(result.format).toBe('jpeg');
    });

    it('should export search results to custom path', () => {
      createBoard('search-path-test');
      addCard('search-path-test', 'Backlog', 'Find me');
      const customPath = join(tempDir, 'my-search.png');

      const result = exportSearchImage('search-path-test', 'Find', { output: customPath });

      expect(result.path).toBe(customPath);
      expect(existsSync(customPath)).toBe(true);
    });

    it('should handle search with no results', () => {
      createBoard('no-results-test');
      addCard('no-results-test', 'Backlog', 'Some card');

      const outputPath = join(tempDir, 'no-results.png');
      const result = exportSearchImage('no-results-test', 'nonexistent', { output: outputPath });

      expect(existsSync(result.path)).toBe(true);
      expect(result.size).toBeGreaterThan(0);
    });

    it('should export board with deadline on cards', () => {
      createBoard('deadline-test');
      const today = new Date().toISOString().split('T')[0];
      const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      addCard('deadline-test', 'Backlog', 'Task with deadline', 'Content', [], today);
      addCard('deadline-test', 'In Progress', 'Future task', 'Content', [], futureDate);
      addCard('deadline-test', 'Done', 'No deadline task', 'Content');

      const outputPath = join(tempDir, 'deadline.png');
      const result = exportBoardImage('deadline-test', { output: outputPath });

      expect(result.path).toBe(outputPath);
      expect(existsSync(result.path)).toBe(true);
      expect(result.size).toBeGreaterThan(0);
    });

    it('should handle cards with long text without overflow', () => {
      createBoard('long-text-test');

      // Very long title
      const longTitle = 'This is an extremely long title that should be truncated to fit within the card boundaries without causing any overflow issues in the exported image';
      addCard('long-text-test', 'Backlog', longTitle);

      // Very long content
      const longContent = 'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum';
      addCard('long-text-test', 'In Progress', 'Long content card', longContent);

      const outputPath = join(tempDir, 'long-text.png');
      const result = exportBoardImage('long-text-test', { output: outputPath });

      expect(result.path).toBe(outputPath);
      expect(existsSync(result.path)).toBe(true);
      expect(result.size).toBeGreaterThan(0);
    });
  });
});
