import { describe, it, expect } from 'vitest';
import {
  getTodayDate,
  addDays,
  isOverdue,
  isDueSoon,
  isDueToday,
  isDueThisWeek,
  sortByDeadline,
  groupByDeadline
} from '../src/utils/deadline.js';
import type { Card } from '../src/types/index.js';

describe('Deadline utilities', () => {
  const today = '2024-03-15';
  const mockCard = (dueDate?: string): Card => ({
    id: 'abc12345',
    title: 'Test card',
    created: '2024-03-01T10:00:00Z',
    updated: '2024-03-01T10:00:00Z',
    tags: [],
    column: 'Backlog',
    content: '',
    path: '/test/abc12345.md',
    dueDate,
  });

  describe('getTodayDate', () => {
    it('should return date in YYYY-MM-DD format', () => {
      const result = getTodayDate();
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe('addDays', () => {
    it('should add days correctly', () => {
      expect(addDays('2024-03-15', 3)).toBe('2024-03-18');
    });

    it('should handle month boundaries', () => {
      expect(addDays('2024-03-30', 5)).toBe('2024-04-04');
    });

    it('should handle year boundaries', () => {
      expect(addDays('2024-12-30', 5)).toBe('2025-01-04');
    });
  });

  describe('isOverdue', () => {
    it('should return true for overdue cards', () => {
      const card = mockCard('2024-03-10');
      expect(isOverdue(card, today)).toBe(true);
    });

    it('should return false for cards due today', () => {
      const card = mockCard('2024-03-15');
      expect(isOverdue(card, today)).toBe(false);
    });

    it('should return false for cards due in future', () => {
      const card = mockCard('2024-03-20');
      expect(isOverdue(card, today)).toBe(false);
    });

    it('should return false for cards without dueDate', () => {
      const card = mockCard();
      expect(isOverdue(card, today)).toBe(false);
    });
  });

  describe('isDueSoon', () => {
    it('should return true for cards due within 3 days (default)', () => {
      const card = mockCard('2024-03-17');
      expect(isDueSoon(card, today)).toBe(true);
    });

    it('should return true for cards due today', () => {
      const card = mockCard('2024-03-15');
      expect(isDueSoon(card, today)).toBe(true);
    });

    it('should return false for cards due after 3 days', () => {
      const card = mockCard('2024-03-20');
      expect(isDueSoon(card, today)).toBe(false);
    });

    it('should return false for overdue cards', () => {
      const card = mockCard('2024-03-10');
      expect(isDueSoon(card, today)).toBe(false);
    });

    it('should return false for cards without dueDate', () => {
      const card = mockCard();
      expect(isDueSoon(card, today)).toBe(false);
    });

    it('should respect custom days parameter', () => {
      const card = mockCard('2024-03-20');
      expect(isDueSoon(card, today, 7)).toBe(true);
      expect(isDueSoon(card, today, 3)).toBe(false);
    });
  });

  describe('isDueToday', () => {
    it('should return true for cards due today', () => {
      const card = mockCard('2024-03-15');
      expect(isDueToday(card, today)).toBe(true);
    });

    it('should return false for cards due tomorrow', () => {
      const card = mockCard('2024-03-16');
      expect(isDueToday(card, today)).toBe(false);
    });

    it('should return false for cards without dueDate', () => {
      const card = mockCard();
      expect(isDueToday(card, today)).toBe(false);
    });
  });

  describe('isDueThisWeek', () => {
    it('should return true for cards due within 7 days (excluding today)', () => {
      const card = mockCard('2024-03-18');
      expect(isDueThisWeek(card, today)).toBe(true);
    });

    it('should return false for cards due today', () => {
      const card = mockCard('2024-03-15');
      expect(isDueThisWeek(card, today)).toBe(false);
    });

    it('should return false for overdue cards', () => {
      const card = mockCard('2024-03-10');
      expect(isDueThisWeek(card, today)).toBe(false);
    });

    it('should return false for cards without dueDate', () => {
      const card = mockCard();
      expect(isDueThisWeek(card, today)).toBe(false);
    });
  });

  describe('sortByDeadline', () => {
    it('should sort cards by deadline (earliest first)', () => {
      const cards = [
        mockCard('2024-03-20'),
        mockCard('2024-03-15'),
        mockCard('2024-03-18'),
      ];
      const sorted = sortByDeadline(cards);
      expect(sorted[0].dueDate).toBe('2024-03-15');
      expect(sorted[1].dueDate).toBe('2024-03-18');
      expect(sorted[2].dueDate).toBe('2024-03-20');
    });

    it('should place cards without deadline last', () => {
      const cards = [
        mockCard(),
        mockCard('2024-03-15'),
        mockCard(),
      ];
      const sorted = sortByDeadline(cards);
      expect(sorted[0].dueDate).toBe('2024-03-15');
      expect(sorted[1].dueDate).toBeUndefined();
      expect(sorted[2].dueDate).toBeUndefined();
    });

    it('should not modify original array', () => {
      const cards = [
        mockCard('2024-03-20'),
        mockCard('2024-03-15'),
      ];
      sortByDeadline(cards);
      expect(cards[0].dueDate).toBe('2024-03-20');
    });
  });

  describe('groupByDeadline', () => {
    it('should group cards by deadline status', () => {
      const cards = [
        mockCard('2024-03-10'), // overdue
        mockCard('2024-03-15'), // due today
        mockCard('2024-03-18'), // due this week
        mockCard(),             // no deadline
      ];
      const groups = groupByDeadline(cards, today);
      expect(groups.overdue).toHaveLength(1);
      expect(groups.dueToday).toHaveLength(1);
      expect(groups.dueThisWeek).toHaveLength(1);
      expect(groups.noDeadline).toHaveLength(1);
    });
  });
});
