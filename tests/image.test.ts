import { describe, it, expect } from 'vitest';

// Style tests
import { COLORS, getColumnColor, getColumnColorByName, COLUMN_COLOR_PALETTE } from '../src/image/styles.js';
import { DIMENSIONS } from '../src/image/styles.js';

// Layout tests
import { isCardOverdue } from '../src/image/layouts.js';

import type { Card } from '../src/types/index.js';

describe('Image Styles', () => {
  describe('COLUMN_COLOR_PALETTE', () => {
    it('should have 12 distinct colors', () => {
      expect(COLUMN_COLOR_PALETTE).toHaveLength(12);
    });

    it('should have all colors as hex strings', () => {
      COLUMN_COLOR_PALETTE.forEach(color => {
        expect(color).toMatch(/^#[0-9a-fA-F]{6}$/);
      });
    });

    it('should have distinct colors', () => {
      const uniqueColors = new Set(COLUMN_COLOR_PALETTE);
      expect(uniqueColors.size).toBe(12);
    });
  });

  describe('getColumnColor (index-based)', () => {
    it('should return first color for index 0', () => {
      expect(getColumnColor(0)).toBe(COLUMN_COLOR_PALETTE[0]);
    });

    it('should return second color for index 1', () => {
      expect(getColumnColor(1)).toBe(COLUMN_COLOR_PALETTE[1]);
    });

    it('should cycle colors when index exceeds palette length', () => {
      const firstColor = getColumnColor(0);
      const cycledColor = getColumnColor(12); // 12 = palette length
      expect(cycledColor).toBe(firstColor);
    });

    it('should handle large indices correctly', () => {
      const firstColor = getColumnColor(0);
      const largeIndexColor = getColumnColor(100);
      expect(largeIndexColor).toBe(COLUMN_COLOR_PALETTE[100 % 12]);
    });

    it('should return different colors for first 3 columns', () => {
      const color0 = getColumnColor(0);
      const color1 = getColumnColor(1);
      const color2 = getColumnColor(2);
      expect(color0).not.toBe(color1);
      expect(color1).not.toBe(color2);
      expect(color0).not.toBe(color2);
    });
  });

  describe('getColumnColorByName (legacy fallback)', () => {
    it('should return backlog color for backlog columns', () => {
      expect(getColumnColorByName('Backlog')).toBe(COLORS.backlogColumn);
      expect(getColumnColorByName('backlog')).toBe(COLORS.backlogColumn);
      expect(getColumnColorByName('TODO')).toBe(COLORS.backlogColumn);
      expect(getColumnColorByName('To Do')).toBe(COLORS.backlogColumn);
    });

    it('should return in-progress color for progress columns', () => {
      expect(getColumnColorByName('In Progress')).toBe(COLORS.inProgressColumn);
      expect(getColumnColorByName('in progress')).toBe(COLORS.inProgressColumn);
      expect(getColumnColorByName('Doing')).toBe(COLORS.inProgressColumn);
    });

    it('should return done color for done columns', () => {
      expect(getColumnColorByName('Done')).toBe(COLORS.doneColumn);
      expect(getColumnColorByName('done')).toBe(COLORS.doneColumn);
      expect(getColumnColorByName('Complete')).toBe(COLORS.doneColumn);
      expect(getColumnColorByName('Finished')).toBe(COLORS.doneColumn);
    });

    it('should return default color for unknown columns', () => {
      expect(getColumnColorByName('Review')).toBe(COLORS.defaultColumn);
      expect(getColumnColorByName('Testing')).toBe(COLORS.defaultColumn);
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
