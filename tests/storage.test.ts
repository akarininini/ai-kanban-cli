import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { getStoragePath, getBoardsPath, getBoardPath } from '../src/storage/path.js';
import { createBoardDirectory, ensureStorageExists, writeBoardMetadata, readBoardMetadata, boardExists } from '../src/storage/board.js';
import { writeCard, readCard, cardExists } from '../src/storage/card.js';
import { listBoards, listCards, listColumns } from '../src/storage/list.js';
import { sanitizeName, sanitizeDirectoryName } from '../src/storage/sanitize.js';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';
import type { ColumnDefinition, Card } from '../src/types/index.js';

describe('Storage path resolution', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;

  beforeEach(() => {
    tempDir = join(tmpdir(), `kanban-test-${Date.now()}`);
    mkdirSync(tempDir, { recursive: true });
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('getStoragePath', () => {
    it('should return default path when KANBAN_HOME is not set', () => {
      delete process.env.KANBAN_HOME;
      const path = getStoragePath();
      expect(path).toContain('.kanban');
    });

    it('should return custom path when KANBAN_HOME is set', () => {
      process.env.KANBAN_HOME = tempDir;
      const path = getStoragePath();
      expect(path).toBe(tempDir);
    });

    it('should expand ~ in KANBAN_HOME', () => {
      process.env.KANBAN_HOME = '~/custom-kanban';
      const path = getStoragePath();
      expect(path).not.toContain('~');
      expect(path).toContain('custom-kanban');
    });
  });

  describe('getBoardsPath', () => {
    it('should return boards subdirectory path', () => {
      process.env.KANBAN_HOME = tempDir;
      const path = getBoardsPath();
      expect(path).toBe(join(tempDir, 'boards'));
    });
  });

  describe('getBoardPath', () => {
    it('should return path to specific board', () => {
      process.env.KANBAN_HOME = tempDir;
      const path = getBoardPath('my-project');
      expect(path).toBe(join(tempDir, 'boards', 'my-project'));
    });

    it('should handle board names with spaces', () => {
      process.env.KANBAN_HOME = tempDir;
      const path = getBoardPath('My Project');
      expect(path).toContain('My Project');
    });
  });
});

describe('Board directory creation', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;

  beforeEach(() => {
    tempDir = join(tmpdir(), `kanban-test-${Date.now()}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('ensureStorageExists', () => {
    it('should create storage directory if it does not exist', () => {
      ensureStorageExists();
      expect(existsSync(getBoardsPath())).toBe(true);
    });

    it('should not throw if storage directory already exists', () => {
      ensureStorageExists();
      expect(() => ensureStorageExists()).not.toThrow();
    });
  });

  describe('createBoardDirectory', () => {
    it('should create board directory with default columns', () => {
      const boardPath = createBoardDirectory('test-board');

      expect(existsSync(boardPath)).toBe(true);
      expect(existsSync(join(boardPath, '.kanban.yaml'))).toBe(true);
      expect(existsSync(join(boardPath, 'Backlog'))).toBe(true);
      expect(existsSync(join(boardPath, 'In Progress'))).toBe(true);
      expect(existsSync(join(boardPath, 'Done'))).toBe(true);
    });

    it('should create board directory with custom columns', () => {
      const columns = [
        { name: 'To Do', order: 0 },
        { name: 'Doing', order: 1 },
        { name: 'Review', order: 2 },
        { name: 'Completed', order: 3 },
      ];
      const boardPath = createBoardDirectory('custom-board', columns);

      expect(existsSync(join(boardPath, 'To Do'))).toBe(true);
      expect(existsSync(join(boardPath, 'Doing'))).toBe(true);
      expect(existsSync(join(boardPath, 'Review'))).toBe(true);
      expect(existsSync(join(boardPath, 'Completed'))).toBe(true);
    });

    it('should throw if board already exists', () => {
      createBoardDirectory('existing-board');
      expect(() => createBoardDirectory('existing-board')).toThrow();
    });
  });
});

describe('Board metadata read/write', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;

  beforeEach(() => {
    tempDir = join(tmpdir(), `kanban-test-${Date.now()}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('readBoardMetadata', () => {
    it('should read board metadata correctly', () => {
      createBoardDirectory('metadata-test');
      const metadata = readBoardMetadata('metadata-test');

      expect(metadata.name).toBe('metadata-test');
      expect(metadata.version).toBe('1.0');
      expect(metadata.columns).toHaveLength(3);
      expect(metadata.created).toBeDefined();
    });

    it('should throw if board does not exist', () => {
      expect(() => readBoardMetadata('nonexistent')).toThrow();
    });
  });

  describe('writeBoardMetadata', () => {
    it('should update board metadata', () => {
      createBoardDirectory('update-test');
      const original = readBoardMetadata('update-test');

      const newColumns: ColumnDefinition[] = [
        { name: 'Todo', order: 0 },
        { name: 'Done', order: 1 },
      ];

      writeBoardMetadata('update-test', {
        ...original,
        columns: newColumns,
      });

      const updated = readBoardMetadata('update-test');
      expect(updated.columns).toHaveLength(2);
      expect(updated.columns[0].name).toBe('Todo');
    });
  });

  describe('boardExists', () => {
    it('should return true for existing board', () => {
      createBoardDirectory('exists-test');
      expect(boardExists('exists-test')).toBe(true);
    });

    it('should return false for non-existing board', () => {
      expect(boardExists('nonexistent')).toBe(false);
    });
  });
});

describe('Card file read/write', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;

  beforeEach(() => {
    tempDir = join(tmpdir(), `kanban-test-${Date.now()}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
    createBoardDirectory('card-test-board');
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('writeCard', () => {
    it('should create a card file with frontmatter', () => {
      const card: Card = {
        id: 'abc12345',
        title: 'Test Card',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: ['test'],
        column: 'Backlog',
        content: '## Description\n\nThis is a test card.',
        path: '',
      };

      writeCard('card-test-board', card);

      expect(cardExists('card-test-board', 'Backlog', 'abc12345')).toBe(true);
    });
  });

  describe('readCard', () => {
    it('should read card with parsed frontmatter', () => {
      const originalCard: Card = {
        id: 'xyz98765',
        title: 'Readable Card',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T14:20:00Z',
        tags: ['feature', 'backend'],
        column: 'Backlog',
        content: '## Tasks\n\n- [ ] Task 1\n- [ ] Task 2',
        path: '',
      };

      writeCard('card-test-board', originalCard);
      const readCardData = readCard('card-test-board', 'Backlog', 'xyz98765');

      expect(readCardData.id).toBe('xyz98765');
      expect(readCardData.title).toBe('Readable Card');
      expect(readCardData.tags).toEqual(['feature', 'backend']);
      expect(readCardData.content).toContain('## Tasks');
    });

    it('should throw if card does not exist', () => {
      expect(() => readCard('card-test-board', 'Backlog', 'nonexist')).toThrow();
    });
  });

  describe('cardExists', () => {
    it('should return true for existing card', () => {
      const card: Card = {
        id: 'exist123',
        title: 'Existing Card',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
      };

      writeCard('card-test-board', card);
      expect(cardExists('card-test-board', 'Backlog', 'exist123')).toBe(true);
    });

    it('should return false for non-existing card', () => {
      expect(cardExists('card-test-board', 'Backlog', 'nonexist')).toBe(false);
    });
  });
});

describe('Directory listing utilities', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;
  let testCounter = 0;

  beforeEach(() => {
    testCounter++;
    tempDir = join(tmpdir(), `kanban-list-test-${Date.now()}-${testCounter}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('listBoards', () => {
    it('should return empty array when no boards exist', () => {
      ensureStorageExists();
      const boards = listBoards();
      expect(boards).toEqual([]);
    });

    it('should list all boards', () => {
      createBoardDirectory('board-1');
      createBoardDirectory('board-2');
      createBoardDirectory('board-3');

      const boards = listBoards();
      expect(boards).toHaveLength(3);
      expect(boards.map(b => b.name)).toContain('board-1');
      expect(boards.map(b => b.name)).toContain('board-2');
      expect(boards.map(b => b.name)).toContain('board-3');
    });

    it('should return board metadata', () => {
      createBoardDirectory('metadata-board');
      const boards = listBoards();
      const board = boards.find(b => b.name === 'metadata-board');

      expect(board).toBeDefined();
      expect(board!.metadata.name).toBe('metadata-board');
    });
  });

  describe('listColumns', () => {
    it('should list columns for a board', () => {
      createBoardDirectory('column-test');
      const columns = listColumns('column-test');

      expect(columns).toHaveLength(3);
      expect(columns.map(c => c.name)).toContain('Backlog');
      expect(columns.map(c => c.name)).toContain('In Progress');
      expect(columns.map(c => c.name)).toContain('Done');
    });

    it('should throw if board does not exist', () => {
      expect(() => listColumns('nonexistent')).toThrow();
    });
  });

  describe('listCards', () => {
    it('should list cards in a column', () => {
      createBoardDirectory('card-list-test');

      const cards: Card[] = [
        {
          id: 'card0001', title: 'Card 1', created: '2024-01-15T10:30:00Z',
          updated: '2024-01-15T10:30:00Z', tags: [], column: 'Backlog', content: '', path: ''
        },
        {
          id: 'card0002', title: 'Card 2', created: '2024-01-15T10:30:00Z',
          updated: '2024-01-15T10:30:00Z', tags: [], column: 'Backlog', content: '', path: ''
        },
      ];

      cards.forEach(c => writeCard('card-list-test', c));

      const listedCards = listCards('card-list-test', 'Backlog');
      expect(listedCards).toHaveLength(2);
      expect(listedCards.map(c => c.id)).toContain('card0001');
      expect(listedCards.map(c => c.id)).toContain('card0002');
    });

    it('should return empty array for empty column', () => {
      createBoardDirectory('empty-column-test');
      const cards = listCards('empty-column-test', 'Backlog');
      expect(cards).toEqual([]);
    });

    it('should throw if board does not exist', () => {
      expect(() => listCards('nonexistent', 'Backlog')).toThrow();
    });
  });
});

describe('Name sanitization', () => {
  describe('sanitizeName', () => {
    it('should preserve valid names', () => {
      expect(sanitizeName('my-project')).toBe('my-project');
      expect(sanitizeName('project123')).toBe('project123');
    });

    it('should convert spaces to hyphens', () => {
      expect(sanitizeName('my project name')).toBe('my-project-name');
    });

    it('should remove invalid characters', () => {
      expect(sanitizeName('project@name')).toBe('projectname');
      expect(sanitizeName('project#name!')).toBe('projectname');
    });

    it('should handle multiple spaces', () => {
      expect(sanitizeName('my   project')).toBe('my-project');
    });

    it('should trim whitespace', () => {
      expect(sanitizeName('  project  ')).toBe('project');
    });
  });

  describe('sanitizeDirectoryName', () => {
    it('should preserve valid directory names', () => {
      expect(sanitizeDirectoryName('Backlog')).toBe('Backlog');
      expect(sanitizeDirectoryName('In Progress')).toBe('In Progress');
    });

    it('should remove path traversal characters', () => {
      expect(sanitizeDirectoryName('../etc')).toBe('etc');
      expect(sanitizeDirectoryName('path/../../../')).toBe('path');
    });

    it('should remove control characters', () => {
      expect(sanitizeDirectoryName('name\x00test')).toBe('nametest');
      expect(sanitizeDirectoryName('name\x1btest')).toBe('nametest');
    });

    it('should preserve spaces for readability', () => {
      expect(sanitizeDirectoryName('To Do')).toBe('To Do');
    });
  });
});
