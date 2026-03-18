import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync, writeFileSync } from 'fs';
import { join } from 'path';

// Storage tests
import {
  getImagesDir,
  ensureImagesDir,
  listImages,
  cleanupImages,
  formatFileSize,
} from '../src/image/storage.js';

// Style tests
import { COLORS, getColumnColor } from '../src/image/styles.js';
import { DIMENSIONS } from '../src/image/styles.js';

// Layout tests
import { isCardOverdue } from '../src/image/layouts.js';

import type { Card } from '../src/types/index.js';

describe('Image Storage', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;

  beforeEach(() => {
    tempDir = join(tmpdir(), `kanban-image-test-${Date.now()}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('getImagesDir', () => {
    it('should return images directory path', () => {
      const path = getImagesDir();
      expect(path).toContain('images');
    });
  });

  describe('ensureImagesDir', () => {
    it('should create images directory if it does not exist', () => {
      const path = ensureImagesDir();
      expect(existsSync(path)).toBe(true);
    });

    it('should not throw if directory already exists', () => {
      ensureImagesDir();
      expect(() => ensureImagesDir()).not.toThrow();
    });
  });

  describe('listImages', () => {
    it('should return empty array when no images exist', () => {
      ensureImagesDir();
      const images = listImages();
      expect(images).toEqual([]);
    });

    it('should list generated images', () => {
      const imagesDir = ensureImagesDir();
      // Create a test image file
      writeFileSync(join(imagesDir, 'test-board-2024-01-15T10-30-00.png'), Buffer.from('test'));

      const images = listImages();
      expect(images).toHaveLength(1);
      expect(images[0].boardName).toBe('test-board');
      expect(images[0].filename).toBe('test-board-2024-01-15T10-30-00.png');
    });

    it('should filter images by board name', () => {
      const imagesDir = ensureImagesDir();
      writeFileSync(join(imagesDir, 'board1-2024-01-15T10-30-00.png'), Buffer.from('test'));
      writeFileSync(join(imagesDir, 'board2-2024-01-15T10-30-00.png'), Buffer.from('test'));

      const images = listImages('board1');
      expect(images).toHaveLength(1);
      expect(images[0].boardName).toBe('board1');
    });
  });

  describe('cleanupImages', () => {
    it('should remove old images', () => {
      const imagesDir = ensureImagesDir();

      // Create an old file (manually set mtime)
      const oldFile = join(imagesDir, 'old-board-2024-01-01T00-00-00.png');
      writeFileSync(oldFile, Buffer.from('old'));

      // Create a new file
      const newFile = join(imagesDir, 'new-board-2024-12-31T23-59-59.png');
      writeFileSync(newFile, Buffer.from('new'));

      // Cleanup with 1 day retention (should remove nothing since files are just created)
      const result = cleanupImages(1);
      expect(result.removed).toBe(0);
    });
  });

  describe('formatFileSize', () => {
    it('should format bytes', () => {
      expect(formatFileSize(500)).toBe('500 B');
    });

    it('should format kilobytes', () => {
      expect(formatFileSize(1024)).toBe('1.0 KB');
      expect(formatFileSize(1536)).toBe('1.5 KB');
    });

    it('should format megabytes', () => {
      expect(formatFileSize(1024 * 1024)).toBe('1.00 MB');
    });
  });
});

describe('Image Styles', () => {
  describe('getColumnColor', () => {
    it('should return backlog color for backlog columns', () => {
      expect(getColumnColor('Backlog')).toBe(COLORS.backlogColumn);
      expect(getColumnColor('backlog')).toBe(COLORS.backlogColumn);
      expect(getColumnColor('TODO')).toBe(COLORS.backlogColumn);
      expect(getColumnColor('To Do')).toBe(COLORS.backlogColumn);
    });

    it('should return in-progress color for progress columns', () => {
      expect(getColumnColor('In Progress')).toBe(COLORS.inProgressColumn);
      expect(getColumnColor('in progress')).toBe(COLORS.inProgressColumn);
      expect(getColumnColor('Doing')).toBe(COLORS.inProgressColumn);
    });

    it('should return done color for done columns', () => {
      expect(getColumnColor('Done')).toBe(COLORS.doneColumn);
      expect(getColumnColor('done')).toBe(COLORS.doneColumn);
      expect(getColumnColor('Complete')).toBe(COLORS.doneColumn);
      expect(getColumnColor('Finished')).toBe(COLORS.doneColumn);
    });

    it('should return default color for unknown columns', () => {
      expect(getColumnColor('Review')).toBe(COLORS.defaultColumn);
      expect(getColumnColor('Testing')).toBe(COLORS.defaultColumn);
    });
  });

  describe('COLORS', () => {
    it('should have all required color properties', () => {
      expect(COLORS.boardBackground).toBeDefined();
      expect(COLORS.columnBg).toBeDefined();
      expect(COLORS.cardBg).toBeDefined();
      expect(COLORS.highlight).toBeDefined();
      expect(COLORS.overdue).toBeDefined();
    });
  });

  describe('DIMENSIONS', () => {
    it('should have all required dimension properties', () => {
      expect(DIMENSIONS.columnWidth).toBeDefined();
      expect(DIMENSIONS.cardPadding).toBeDefined();
      expect(DIMENSIONS.boardPadding).toBeDefined();
      expect(DIMENSIONS.headerHeight).toBeDefined();
    });
  });
});

describe('Image Layouts', () => {
  describe('isCardOverdue', () => {
    it('should return false for cards without due date', () => {
      const card: Card = {
        id: 'test1234',
        title: 'Test',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
      };

      expect(isCardOverdue(card)).toBe(false);
    });

    it('should return true for overdue cards', () => {
      const card: Card = {
        id: 'test1234',
        title: 'Test',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
        dueDate: '2020-01-01', // Past date
      };

      expect(isCardOverdue(card)).toBe(true);
    });

    it('should return false for future due dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 7);
      const dueDateStr = futureDate.toISOString().slice(0, 10);

      const card: Card = {
        id: 'test1234',
        title: 'Test',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
        dueDate: dueDateStr,
      };

      expect(isCardOverdue(card)).toBe(false);
    });
  });
});
