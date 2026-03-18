import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { addCard, showCard, editCard, moveCard, deleteCard, listCards, searchCards, deadlineSummary, exportSearchImage } from '../src/commands/card.js';
import { createBoard } from '../src/commands/board.js';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync, readFileSync } from 'fs';
import { join } from 'path';

describe('Card commands', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;
  let testCounter = 0;

  beforeEach(() => {
    testCounter++;
    tempDir = join(tmpdir(), `kanban-card-test-${Date.now()}-${testCounter}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
    createBoard('test-board');
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('addCard', () => {
    it('should create a card in specified column', () => {
      const card = addCard('test-board', 'Backlog', 'Implement feature X');

      expect(card.title).toBe('Implement feature X');
      expect(card.column).toBe('Backlog');
      expect(card.id).toHaveLength(8);
    });

    it('should create card with content', () => {
      const card = addCard('test-board', 'Backlog', 'Test', 'This is the description');

      expect(card.content).toBe('This is the description');
    });

    it('should create card with tags', () => {
      const card = addCard('test-board', 'Backlog', 'Test', '', ['feature', 'backend']);

      expect(card.tags).toEqual(['feature', 'backend']);
    });

    it('should throw if board does not exist', () => {
      expect(() => addCard('nonexistent', 'Backlog', 'Test')).toThrow('not found');
    });

    it('should throw if column does not exist', () => {
      expect(() => addCard('test-board', 'Nonexistent', 'Test')).toThrow('not found');
    });

    it('should create card with dueDate', () => {
      const card = addCard('test-board', 'Backlog', 'Urgent task', '', [], '2024-03-20');

      expect(card.dueDate).toBe('2024-03-20');
    });

    it('should create card without dueDate (backward compatibility)', () => {
      const card = addCard('test-board', 'Backlog', 'Regular task');

      expect(card.dueDate).toBeUndefined();
    });
  });

  describe('showCard', () => {
    it('should return card details', () => {
      const created = addCard('test-board', 'Backlog', 'Test Card');
      const card = showCard('test-board', created.id);

      expect(card.title).toBe('Test Card');
      expect(card.id).toBe(created.id);
    });

    it('should throw if card does not exist', () => {
      expect(() => showCard('test-board', 'nonexist')).toThrow('not found');
    });
  });

  describe('editCard', () => {
    it('should update card title', () => {
      const created = addCard('test-board', 'Backlog', 'Original Title');
      const card = editCard('test-board', created.id, { title: 'New Title' });

      expect(card.title).toBe('New Title');
    });

    it('should update card content', () => {
      const created = addCard('test-board', 'Backlog', 'Test');
      const card = editCard('test-board', created.id, { content: 'New content' });

      expect(card.content).toBe('New content');
    });

    it('should update card tags', () => {
      const created = addCard('test-board', 'Backlog', 'Test');
      const card = editCard('test-board', created.id, { tags: ['updated'] });

      expect(card.tags).toEqual(['updated']);
    });

    it('should update timestamp', async () => {
      const created = addCard('test-board', 'Backlog', 'Test');
      // Small delay to ensure timestamp difference
      await new Promise(r => setTimeout(r, 10));
      const card = editCard('test-board', created.id, { title: 'Updated' });

      expect(new Date(card.updated).getTime()).toBeGreaterThanOrEqual(new Date(created.updated).getTime());
    });

    it('should set dueDate on existing card', () => {
      const created = addCard('test-board', 'Backlog', 'Test');
      const card = editCard('test-board', created.id, { dueDate: '2024-03-20' });

      expect(card.dueDate).toBe('2024-03-20');
    });

    it('should remove dueDate when set to null', () => {
      const created = addCard('test-board', 'Backlog', 'Test', '', [], '2024-03-20');
      const card = editCard('test-board', created.id, { dueDate: null });

      expect(card.dueDate).toBeUndefined();
    });

    it('should keep existing dueDate when not specified', () => {
      const created = addCard('test-board', 'Backlog', 'Test', '', [], '2024-03-20');
      const card = editCard('test-board', created.id, { title: 'Updated title' });

      expect(card.dueDate).toBe('2024-03-20');
    });
  });

  describe('moveCard', () => {
    it('should move card to different column', () => {
      const created = addCard('test-board', 'Backlog', 'Test');
      const card = moveCard('test-board', created.id, 'In Progress');

      expect(card.column).toBe('In Progress');
    });

    it('should throw if target column does not exist', () => {
      const created = addCard('test-board', 'Backlog', 'Test');
      expect(() => moveCard('test-board', created.id, 'Nonexistent')).toThrow('not found');
    });
  });

  describe('deleteCard', () => {
    it('should delete a card', () => {
      const created = addCard('test-board', 'Backlog', 'Test');
      deleteCard('test-board', created.id);

      expect(() => showCard('test-board', created.id)).toThrow('not found');
    });

    it('should throw if card does not exist', () => {
      expect(() => deleteCard('test-board', 'nonexist')).toThrow('not found');
    });
  });

  describe('listCards', () => {
    it('should list all cards in a board', () => {
      addCard('test-board', 'Backlog', 'Card 1');
      addCard('test-board', 'In Progress', 'Card 2');

      const cards = listCards('test-board');
      expect(cards).toHaveLength(2);
    });

    it('should filter by column', () => {
      addCard('test-board', 'Backlog', 'Card 1');
      addCard('test-board', 'In Progress', 'Card 2');

      const cards = listCards('test-board', { column: 'Backlog' });
      expect(cards).toHaveLength(1);
      expect(cards[0].column).toBe('Backlog');
    });

    it('should filter by tag', () => {
      addCard('test-board', 'Backlog', 'Card 1', '', ['feature']);
      addCard('test-board', 'Backlog', 'Card 2', '', ['bug']);

      const cards = listCards('test-board', { tag: 'feature' });
      expect(cards).toHaveLength(1);
      expect(cards[0].tags).toContain('feature');
    });

    it('should filter overdue cards', () => {
      // Create cards with different due dates relative to "today"
      // Since we can't control today, we use relative dates
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

      addCard('test-board', 'Backlog', 'Overdue task', '', [], yesterday);
      addCard('test-board', 'Backlog', 'Future task', '', [], tomorrow);
      addCard('test-board', 'Backlog', 'No deadline');

      const cards = listCards('test-board', { overdue: true });
      expect(cards).toHaveLength(1);
      expect(cards[0].title).toBe('Overdue task');
    });

    it('should filter due soon cards', () => {
      const today = new Date().toISOString().split('T')[0];
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];

      addCard('test-board', 'Backlog', 'Due soon task', '', [], tomorrow);
      addCard('test-board', 'Backlog', 'Far future task', '', [], nextWeek);
      addCard('test-board', 'Backlog', 'No deadline');

      const cards = listCards('test-board', { dueSoon: true });
      expect(cards.length).toBeGreaterThanOrEqual(1);
    });

    it('should filter due soon cards with custom days', () => {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const in5Days = new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0];
      const in10Days = new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0];

      addCard('test-board', 'Backlog', 'Tomorrow task', '', [], tomorrow);
      addCard('test-board', 'Backlog', '5 days task', '', [], in5Days);
      addCard('test-board', 'Backlog', '10 days task', '', [], in10Days);

      const cards = listCards('test-board', { dueSoon: true, dueSoonDays: 7 });
      expect(cards.length).toBe(2);
    });

    it('should sort by deadline', () => {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const in3Days = new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0];
      const in7Days = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];

      addCard('test-board', 'Backlog', 'Week task', '', [], in7Days);
      addCard('test-board', 'Backlog', 'Tomorrow task', '', [], tomorrow);
      addCard('test-board', 'Backlog', '3 days task', '', [], in3Days);
      addCard('test-board', 'Backlog', 'No deadline');

      const cards = listCards('test-board', { sort: 'deadline' });
      expect(cards[0].title).toBe('Tomorrow task');
      expect(cards[1].title).toBe('3 days task');
      expect(cards[2].title).toBe('Week task');
      expect(cards[3].title).toBe('No deadline');
    });
  });

  describe('searchCards', () => {
    it('should search in title', () => {
      addCard('test-board', 'Backlog', 'Implement login');
      addCard('test-board', 'Backlog', 'Fix bug');

      const cards = searchCards('test-board', 'login');
      expect(cards).toHaveLength(1);
      expect(cards[0].title).toBe('Implement login');
    });

    it('should search in content', () => {
      addCard('test-board', 'Backlog', 'Card 1', 'Contains keyword important');
      addCard('test-board', 'Backlog', 'Card 2', 'Different content');

      const cards = searchCards('test-board', 'important');
      expect(cards).toHaveLength(1);
    });

    it('should be case-insensitive', () => {
      addCard('test-board', 'Backlog', 'LOGIN Feature');

      const cards = searchCards('test-board', 'login');
      expect(cards).toHaveLength(1);
    });
  });

  describe('deadlineSummary', () => {
    it('should group cards by deadline status', () => {
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const in5Days = new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0];

      addCard('test-board', 'Backlog', 'Overdue task', '', [], yesterday);
      addCard('test-board', 'Backlog', 'Due today', '', [], today);
      addCard('test-board', 'Backlog', 'Due this week', '', [], in5Days);
      addCard('test-board', 'Backlog', 'No deadline');

      const summary = deadlineSummary('test-board');

      expect(summary.overdue).toHaveLength(1);
      expect(summary.dueToday).toHaveLength(1);
      expect(summary.dueThisWeek).toHaveLength(1);
      expect(summary.noDeadline).toHaveLength(1);
    });

    it('should return empty arrays for board with no cards', () => {
      const summary = deadlineSummary('test-board');

      expect(summary.overdue).toHaveLength(0);
      expect(summary.dueToday).toHaveLength(0);
      expect(summary.dueThisWeek).toHaveLength(0);
      expect(summary.noDeadline).toHaveLength(0);
    });

    it('should throw if board does not exist', () => {
      expect(() => deadlineSummary('nonexistent')).toThrow('not found');
    });
  });

  describe('exportSearchImage', () => {
    it('should generate image with matched cards highlighted', () => {
      addCard('test-board', 'Backlog', 'Implement login feature');
      addCard('test-board', 'Backlog', 'Fix bug in checkout');

      const outputPath = join(tempDir, 'search-result.png');
      const result = exportSearchImage('test-board', 'login', { output: outputPath });

      expect(result.path).toBe(outputPath);
      expect(existsSync(result.path)).toBe(true);
      expect(result.format).toBe('png');
      expect(result.size).toBeGreaterThan(0);
    });

    it('should generate JPEG image when format specified', () => {
      addCard('test-board', 'Backlog', 'Test card');

      const outputPath = join(tempDir, 'search-result.jpg');
      const result = exportSearchImage('test-board', 'Test', { format: 'jpeg', output: outputPath });

      expect(result.path).toBe(outputPath);
      expect(result.format).toBe('jpeg');
    });

    it('should save to custom output path', () => {
      addCard('test-board', 'Backlog', 'Test card');
      const customPath = join(tempDir, 'custom-search.png');

      const result = exportSearchImage('test-board', 'Test', { output: customPath });

      expect(result.path).toBe(customPath);
      expect(existsSync(customPath)).toBe(true);
    });

    it('should throw if board does not exist', () => {
      expect(() => exportSearchImage('nonexistent', 'keyword', { output: join(tempDir, 'test.png') })).toThrow('not found');
    });

    it('should handle no results case', () => {
      addCard('test-board', 'Backlog', 'Some card');

      const outputPath = join(tempDir, 'no-results.png');
      const result = exportSearchImage('test-board', 'nonexistent-keyword', { output: outputPath });

      expect(existsSync(result.path)).toBe(true);
      expect(result.size).toBeGreaterThan(0);
    });
  });
});
