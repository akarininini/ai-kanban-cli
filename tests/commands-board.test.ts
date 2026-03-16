import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { createBoard, listBoards, showBoard, deleteBoard, archiveBoard } from '../src/commands/board.js';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync } from 'fs';
import { join } from 'path';

describe('Board commands', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;
  let testCounter = 0;

  beforeEach(() => {
    testCounter++;
    tempDir = join(tmpdir(), `kanban-board-test-${Date.now()}-${testCounter}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('createBoard', () => {
    it('should create a board with default columns', () => {
      const board = createBoard('my-project');

      expect(board.name).toBe('my-project');
      expect(board.metadata.columns).toHaveLength(3);
      expect(board.metadata.columns[0].name).toBe('Backlog');
    });

    it('should create a board with custom columns', () => {
      const columns = [
        { name: 'Todo', order: 0 },
        { name: 'Done', order: 1 },
      ];
      const board = createBoard('custom-board', columns);

      expect(board.metadata.columns).toHaveLength(2);
      expect(board.metadata.columns[0].name).toBe('Todo');
    });

    it('should throw if board already exists', () => {
      createBoard('existing-board');
      expect(() => createBoard('existing-board')).toThrow('already exists');
    });
  });

  describe('listBoards', () => {
    it('should return empty array when no boards exist', () => {
      const boards = listBoards();
      expect(boards).toEqual([]);
    });

    it('should list all boards', () => {
      createBoard('board-1');
      createBoard('board-2');

      const boards = listBoards();
      expect(boards).toHaveLength(2);
      expect(boards.map(b => b.name)).toContain('board-1');
      expect(boards.map(b => b.name)).toContain('board-2');
    });
  });

  describe('showBoard', () => {
    it('should return board details', () => {
      createBoard('show-test');
      const board = showBoard('show-test');

      expect(board.name).toBe('show-test');
      expect(board.metadata.version).toBe('1.0');
    });

    it('should throw if board does not exist', () => {
      expect(() => showBoard('nonexistent')).toThrow('not found');
    });
  });

  describe('deleteBoard', () => {
    it('should delete an existing board', () => {
      createBoard('delete-test');
      expect(existsSync(join(tempDir, 'boards', 'delete-test'))).toBe(true);

      deleteBoard('delete-test');
      expect(existsSync(join(tempDir, 'boards', 'delete-test'))).toBe(false);
    });

    it('should throw if board does not exist', () => {
      expect(() => deleteBoard('nonexistent')).toThrow('not found');
    });
  });

  describe('archiveBoard', () => {
    it('should archive a board', () => {
      createBoard('archive-test');
      const archivePath = archiveBoard('archive-test');

      expect(archivePath).toContain('archive');
      expect(existsSync(archivePath)).toBe(true);
      expect(existsSync(join(tempDir, 'boards', 'archive-test'))).toBe(false);
    });

    it('should throw if board does not exist', () => {
      expect(() => archiveBoard('nonexistent')).toThrow('not found');
    });
  });
});
