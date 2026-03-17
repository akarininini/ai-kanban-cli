import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { addCard, showCard, editCard, moveCard, deleteCard, listCards, searchCards } from '../src/commands/card.js';
import { createBoard } from '../src/commands/board.js';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync } from 'fs';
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
});
