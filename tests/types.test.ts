import { describe, it, expect } from 'vitest';
import type { Board, BoardMetadata, Column, Card, CardFrontmatter } from '../src/types/index.js';

describe('TypeScript interfaces', () => {
  describe('Board interface', () => {
    it('should define a valid Board object', () => {
      const board: Board = {
        name: 'my-project',
        path: '/home/user/.kanban/boards/my-project',
        metadata: {
          version: '1.0',
          name: 'my-project',
          created: '2024-01-15T10:30:00Z',
          columns: [
            { name: 'Backlog', order: 0 },
            { name: 'In Progress', order: 1 },
            { name: 'Done', order: 2 },
          ],
        },
      };
      expect(board.name).toBe('my-project');
      expect(board.metadata.columns).toHaveLength(3);
    });
  });

  describe('BoardMetadata interface', () => {
    it('should define valid BoardMetadata', () => {
      const metadata: BoardMetadata = {
        version: '1.0',
        name: 'test-board',
        created: '2024-01-15T10:30:00Z',
        columns: [
          { name: 'Backlog', order: 0 },
        ],
      };
      expect(metadata.version).toBe('1.0');
      expect(metadata.columns[0].name).toBe('Backlog');
    });
  });

  describe('Column interface', () => {
    it('should define a valid Column', () => {
      const column: Column = {
        name: 'In Progress',
        order: 1,
        path: '/home/user/.kanban/boards/my-project/In Progress',
      };
      expect(column.name).toBe('In Progress');
      expect(column.order).toBe(1);
    });
  });

  describe('Card interface', () => {
    it('should define a valid Card object', () => {
      const card: Card = {
        id: 'abc12345',
        title: 'Implement user login',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: ['feature', 'auth'],
        column: 'Backlog',
        content: '## Description\n\nImplement JWT-based authentication.',
        path: '/home/user/.kanban/boards/my-project/Backlog/abc12345.md',
      };
      expect(card.id).toBe('abc12345');
      expect(card.tags).toContain('feature');
    });

    it('should define a Card with dueDate', () => {
      const card: Card = {
        id: 'abc12345',
        title: 'Urgent task',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: ['urgent'],
        column: 'In Progress',
        content: 'Must be completed soon',
        path: '/home/user/.kanban/boards/my-project/In Progress/abc12345.md',
        dueDate: '2024-01-20',
      };
      expect(card.dueDate).toBe('2024-01-20');
    });

    it('should allow Card without dueDate (backward compatibility)', () => {
      const card: Card = {
        id: 'def67890',
        title: 'No deadline task',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '/home/user/.kanban/boards/my-project/Backlog/def67890.md',
      };
      expect(card.dueDate).toBeUndefined();
    });
  });

  describe('CardFrontmatter interface', () => {
    it('should define valid CardFrontmatter', () => {
      const frontmatter: CardFrontmatter = {
        id: 'xyz789',
        title: 'Test card',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: ['test'],
        column: 'Done',
      };
      expect(frontmatter.id).toBe('xyz789');
      expect(frontmatter.column).toBe('Done');
    });

    it('should define CardFrontmatter with dueDate', () => {
      const frontmatter: CardFrontmatter = {
        id: 'xyz789',
        title: 'Deadline task',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: ['urgent'],
        column: 'In Progress',
        dueDate: '2024-03-15',
      };
      expect(frontmatter.dueDate).toBe('2024-03-15');
    });

    it('should allow CardFrontmatter without dueDate', () => {
      const frontmatter: CardFrontmatter = {
        id: 'xyz789',
        title: 'No deadline',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: [],
        column: 'Backlog',
      };
      expect(frontmatter.dueDate).toBeUndefined();
    });
  });
});
