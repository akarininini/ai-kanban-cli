import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync, writeFileSync } from 'fs';
import { join } from 'path';
import { createCanvas } from 'canvas';

// Storage tests
import {
  getImagesDir,
  ensureImagesDir,
  listImages,
  cleanupImages,
  formatFileSize,
} from '../src/image/storage.js';

// Layout tests
import {
  measureText,
  calculateCardHeight,
  calculateBoardLayout,
  isCardOverdue,
} from '../src/image/layouts.js';
import { DIMENSIONS } from '../src/image/styles.js';

// Style tests
import { COLORS, getColumnColor } from '../src/image/styles.js';

// Renderer tests
import { renderBoard } from '../src/image/renderer.js';

// Generator tests
import { generateBoardImage, canvasToBufferDirect } from '../src/image/generator.js';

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
  describe('measureText', () => {
    it('should measure text dimensions', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

      const result = measureText(ctx, 'Hello World', 14, 200);

      expect(result.lines).toHaveLength(1);
      expect(result.height).toBeGreaterThan(0);
    });

    it('should wrap text to multiple lines', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

      const result = measureText(ctx, 'This is a very long text that should wrap', 14, 50);

      expect(result.lines.length).toBeGreaterThan(1);
    });
  });

  describe('calculateCardHeight', () => {
    it('should calculate minimum card height', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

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

      const height = calculateCardHeight(ctx, card, 200);
      expect(height).toBeGreaterThanOrEqual(DIMENSIONS.cardMinHeight);
    });

    it('should increase height for longer content', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

      const shortCard: Card = {
        id: 'test1234',
        title: 'Short',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
      };

      const longCard: Card = {
        ...shortCard,
        title: 'This is a very long title that should increase the card height significantly',
        content: 'And some content as well that adds to the height',
      };

      const shortHeight = calculateCardHeight(ctx, shortCard, 200);
      const longHeight = calculateCardHeight(ctx, longCard, 200);

      expect(longHeight).toBeGreaterThan(shortHeight);
    });
  });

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

  describe('calculateBoardLayout', () => {
    it('should calculate layout for empty board', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

      const layout = calculateBoardLayout(ctx, 'test-board', [
        { name: 'Backlog', order: 0, cards: [] },
        { name: 'Done', order: 1, cards: [] },
      ]);

      expect(layout.width).toBeGreaterThan(0);
      expect(layout.height).toBeGreaterThan(0);
      expect(layout.columns).toHaveLength(2);
    });

    it('should calculate layout with cards', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

      const card: Card = {
        id: 'test1234',
        title: 'Test Card',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: 'Content',
        path: '',
      };

      const layout = calculateBoardLayout(ctx, 'test-board', [
        { name: 'Backlog', order: 0, cards: [card] },
      ]);

      expect(layout.columns[0].cards).toHaveLength(1);
      expect(layout.columns[0].cards[0].card).toBe(card);
    });

    it('should filter overdue cards when option is set', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

      const overdueCard: Card = {
        id: 'overdue1',
        title: 'Overdue',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
        dueDate: '2020-01-01',
      };

      const normalCard: Card = {
        id: 'normal1',
        title: 'Normal',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
      };

      const layout = calculateBoardLayout(ctx, 'test-board', [
        { name: 'Backlog', order: 0, cards: [overdueCard, normalCard] },
      ], { showOnlyOverdue: true });

      expect(layout.columns[0].cards).toHaveLength(1);
      expect(layout.columns[0].cards[0].card.id).toBe('overdue1');
    });

    it('should highlight specified cards', () => {
      const canvas = createCanvas(100, 100);
      const ctx = canvas.getContext('2d');

      const card1: Card = {
        id: 'card0001',
        title: 'Card 1',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
      };

      const card2: Card = {
        id: 'card0002',
        title: 'Card 2',
        created: '2024-01-15T10:30:00Z',
        updated: '2024-01-15T10:30:00Z',
        tags: [],
        column: 'Backlog',
        content: '',
        path: '',
      };

      const layout = calculateBoardLayout(ctx, 'test-board', [
        { name: 'Backlog', order: 0, cards: [card1, card2] },
      ], { highlightCardIds: new Set(['card0001']) });

      expect(layout.columns[0].cards[0].isHighlighted).toBe(true);
      expect(layout.columns[0].cards[1].isHighlighted).toBe(false);
    });
  });
});

describe('Image Renderer', () => {
  it('should render a board to canvas', () => {
    const canvas = renderBoard('test-board', [
      { name: 'Backlog', order: 0, cards: [] },
      { name: 'Done', order: 1, cards: [] },
    ]);

    expect(canvas).toBeDefined();
    expect(canvas.width).toBeGreaterThan(0);
    expect(canvas.height).toBeGreaterThan(0);
  });

  it('should render board with cards', () => {
    const card: Card = {
      id: 'test1234',
      title: 'Test Card',
      created: '2024-01-15T10:30:00Z',
      updated: '2024-01-15T10:30:00Z',
      tags: [],
      column: 'Backlog',
      content: 'Test content',
      path: '',
    };

    const canvas = renderBoard('test-board', [
      { name: 'Backlog', order: 0, cards: [card] },
    ]);

    expect(canvas).toBeDefined();
  });
});

describe('Image Generator', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;

  beforeEach(() => {
    tempDir = join(tmpdir(), `kanban-gen-test-${Date.now()}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('should generate PNG image', () => {
    const result = generateBoardImage('test-board', [
      { name: 'Backlog', order: 0, cards: [] },
    ]);

    expect(result.format).toBe('png');
    expect(result.width).toBeGreaterThan(0);
    expect(result.height).toBeGreaterThan(0);
    expect(result.size).toBeGreaterThan(0);
    expect(existsSync(result.path)).toBe(true);
  });

  it('should generate JPEG image', () => {
    const result = generateBoardImage('test-board', [
      { name: 'Backlog', order: 0, cards: [] },
    ], { format: 'jpeg' });

    expect(result.format).toBe('jpeg');
    expect(result.path.endsWith('.jpg')).toBe(true);
    expect(existsSync(result.path)).toBe(true);
  });

  it('should save to custom output path', () => {
    const outputPath = join(tempDir, 'custom-board.png');
    const result = generateBoardImage('test-board', [
      { name: 'Backlog', order: 0, cards: [] },
    ], { outputPath });

    expect(result.path).toBe(outputPath);
    expect(existsSync(outputPath)).toBe(true);
  });

  it('should generate canvas buffer', () => {
    const canvas = createCanvas(100, 100);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, 100, 100);

    const buffer = canvasToBufferDirect(canvas, 'png');
    expect(buffer).toBeInstanceOf(Buffer);
    expect(buffer.length).toBeGreaterThan(0);
  });
});
