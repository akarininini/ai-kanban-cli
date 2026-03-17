import { describe, it, expect } from 'vitest';
import { BoardMetadataSchema, ColumnDefinitionSchema, CardFrontmatterSchema } from '../src/schemas/index.js';

describe('Zod schemas', () => {
  describe('ColumnDefinitionSchema', () => {
    it('should validate a valid column definition', () => {
      const result = ColumnDefinitionSchema.safeParse({
        name: 'Backlog',
        order: 0,
      });
      expect(result.success).toBe(true);
    });

    it('should reject missing name', () => {
      const result = ColumnDefinitionSchema.safeParse({
        order: 0,
      });
      expect(result.success).toBe(false);
    });

    it('should reject missing order', () => {
      const result = ColumnDefinitionSchema.safeParse({
        name: 'Backlog',
      });
      expect(result.success).toBe(false);
    });

    it('should reject non-numeric order', () => {
      const result = ColumnDefinitionSchema.safeParse({
        name: 'Backlog',
        order: 'first',
      });
      expect(result.success).toBe(false);
    });
  });

  describe('BoardMetadataSchema', () => {
    it('should validate valid board metadata', () => {
      const result = BoardMetadataSchema.safeParse({
        version: '1.0',
        name: 'my-project',
        created: '2024-01-15T10:30:00Z',
        columns: [
          { name: 'Backlog', order: 0 },
          { name: 'In Progress', order: 1 },
          { name: 'Done', order: 2 },
        ],
      });
      expect(result.success).toBe(true);
    });

    it('should reject missing version', () => {
      const result = BoardMetadataSchema.safeParse({
        name: 'my-project',
        created: '2024-01-15T10:30:00Z',
        columns: [],
      });
      expect(result.success).toBe(false);
    });

    it('should reject missing name', () => {
      const result = BoardMetadataSchema.safeParse({
        version: '1.0',
        created: '2024-01-15T10:30:00Z',
        columns: [],
      });
      expect(result.success).toBe(false);
    });

    it('should reject missing created timestamp', () => {
      const result = BoardMetadataSchema.safeParse({
        version: '1.0',
        name: 'my-project',
        columns: [],
      });
      expect(result.success).toBe(false);
    });

    it('should reject missing columns', () => {
      const result = BoardMetadataSchema.safeParse({
        version: '1.0',
        name: 'my-project',
        created: '2024-01-15T10:30:00Z',
      });
      expect(result.success).toBe(false);
    });

    it('should reject invalid timestamp format', () => {
      const result = BoardMetadataSchema.safeParse({
        version: '1.0',
        name: 'my-project',
        created: 'not-a-date',
        columns: [],
      });
      expect(result.success).toBe(false);
    });
  });

  describe('CardFrontmatterSchema', () => {
    it('should validate valid card frontmatter', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc12345',
        title: 'Implement feature X',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: ['feature', 'backend'],
        column: 'Backlog',
      });
      expect(result.success).toBe(true);
    });

    it('should validate card with empty tags', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'xyz78901',
        title: 'Simple task',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'In Progress',
      });
      expect(result.success).toBe(true);
    });

    it('should reject missing id', () => {
      const result = CardFrontmatterSchema.safeParse({
        title: 'Test',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
      });
      expect(result.success).toBe(false);
    });

    it('should reject missing title', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc12345',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
      });
      expect(result.success).toBe(false);
    });

    it('should reject missing column', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc12345',
        title: 'Test',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
      });
      expect(result.success).toBe(false);
    });

    it('should reject invalid id format (too short)', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc',
        title: 'Test',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
      });
      expect(result.success).toBe(false);
    });

    it('should reject invalid id format (non-alphanumeric)', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc-123!',
        title: 'Test',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
      });
      expect(result.success).toBe(false);
    });

    it('should validate card with valid dueDate', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc12345',
        title: 'Task with deadline',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: ['urgent'],
        column: 'In Progress',
        dueDate: '2024-03-15',
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.dueDate).toBe('2024-03-15');
      }
    });

    it('should validate card without dueDate (backward compatibility)', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc12345',
        title: 'Task without deadline',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.dueDate).toBeUndefined();
      }
    });

    it('should reject invalid dueDate format', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc12345',
        title: 'Task',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        dueDate: '03/15/2024',
      });
      expect(result.success).toBe(false);
    });

    it('should reject dueDate with time component', () => {
      const result = CardFrontmatterSchema.safeParse({
        id: 'abc12345',
        title: 'Task',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        dueDate: '2024-03-15T23:59:59Z',
      });
      expect(result.success).toBe(false);
    });
  });
});
