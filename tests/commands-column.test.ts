import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { addColumn, renameColumn, moveColumn, deleteColumn, listColumns } from '../src/commands/column.js';
import { createBoard } from '../src/commands/board.js';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync } from 'fs';
import { join } from 'path';

describe('Column commands', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;
  let testCounter = 0;

  beforeEach(() => {
    testCounter++;
    tempDir = join(tmpdir(), `kanban-column-test-${Date.now()}-${testCounter}`);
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

  describe('addColumn', () => {
    it('should add a new column to the board', () => {
      const columns = addColumn('test-board', 'Review');
      expect(columns).toHaveLength(4);
      expect(columns.map(c => c.name)).toContain('Review');
    });

    it('should add column at the end by default', () => {
      const columns = addColumn('test-board', 'New Column');
      const newColumn = columns.find(c => c.name === 'New Column');
      expect(newColumn?.order).toBe(3);
    });

    it('should throw if column already exists', () => {
      addColumn('test-board', 'Review');
      expect(() => addColumn('test-board', 'Review')).toThrow('already exists');
    });

    it('should throw if board does not exist', () => {
      expect(() => addColumn('nonexistent', 'New')).toThrow('not found');
    });
  });

  describe('renameColumn', () => {
    it('should rename a column', () => {
      const columns = renameColumn('test-board', 'Backlog', 'To Do');
      expect(columns.map(c => c.name)).toContain('To Do');
      expect(columns.map(c => c.name)).not.toContain('Backlog');
    });

    it('should preserve column order', () => {
      const originalColumns = listColumns('test-board');
      const backlogOrder = originalColumns.find(c => c.name === 'Backlog')?.order;

      const columns = renameColumn('test-board', 'Backlog', 'To Do');
      const renamedColumn = columns.find(c => c.name === 'To Do');
      expect(renamedColumn?.order).toBe(backlogOrder);
    });

    it('should throw if column does not exist', () => {
      expect(() => renameColumn('test-board', 'Nonexistent', 'New')).toThrow('not found');
    });

    it('should throw if new name already exists', () => {
      expect(() => renameColumn('test-board', 'Backlog', 'Done')).toThrow('already exists');
    });
  });

  describe('moveColumn', () => {
    it('should move column to new position', () => {
      const columns = moveColumn('test-board', 'Done', 0);
      expect(columns[0].name).toBe('Done');
    });

    it('should reorder other columns', () => {
      const columns = moveColumn('test-board', 'Done', 0);
      expect(columns[1].name).toBe('Backlog');
      expect(columns[2].name).toBe('In Progress');
    });

    it('should throw if column does not exist', () => {
      expect(() => moveColumn('test-board', 'Nonexistent', 0)).toThrow('not found');
    });
  });

  describe('deleteColumn', () => {
    it('should delete a column', () => {
      const columns = deleteColumn('test-board', 'Done');
      expect(columns).toHaveLength(2);
      expect(columns.map(c => c.name)).not.toContain('Done');
    });

    it('should throw if column does not exist', () => {
      expect(() => deleteColumn('test-board', 'Nonexistent')).toThrow('not found');
    });

    it('should throw if trying to delete last column', () => {
      deleteColumn('test-board', 'Backlog');
      deleteColumn('test-board', 'In Progress');
      expect(() => deleteColumn('test-board', 'Done')).toThrow('at least one column');
    });
  });

  describe('listColumns', () => {
    it('should list all columns', () => {
      const columns = listColumns('test-board');
      expect(columns).toHaveLength(3);
      expect(columns[0].name).toBe('Backlog');
      expect(columns[1].name).toBe('In Progress');
      expect(columns[2].name).toBe('Done');
    });

    it('should throw if board does not exist', () => {
      expect(() => listColumns('nonexistent')).toThrow('not found');
    });
  });
});
