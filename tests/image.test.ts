import { describe, it, expect } from 'vitest';

// Style tests
import { COLORS, getColumnColor } from '../src/image/styles.js';
import { DIMENSIONS } from '../src/image/styles.js';

// Layout tests
import { isCardOverdue } from '../src/image/layouts.js';

import type { Card } from '../src/types/index.js';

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
