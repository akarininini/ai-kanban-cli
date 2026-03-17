import type { Card } from '../types/index.js';

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayDate(): string {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

/**
 * Add days to a date string and return YYYY-MM-DD format
 */
export function addDays(dateStr: string, days: number): string {
  const date = new Date(dateStr);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

/**
 * Check if a card is overdue (dueDate < today)
 * @param card - The card to check
 * @param today - Today's date in YYYY-MM-DD format
 * @returns true if card has a dueDate that is before today
 */
export function isOverdue(card: Card, today: string): boolean {
  if (!card.dueDate) {
    return false;
  }
  return card.dueDate < today;
}

/**
 * Check if a card is due soon (today <= dueDate <= today + days)
 * @param card - The card to check
 * @param today - Today's date in YYYY-MM-DD format
 * @param days - Number of days to consider "soon"
 * @returns true if card has a dueDate within the specified range
 */
export function isDueSoon(card: Card, today: string, days: number = 3): boolean {
  if (!card.dueDate) {
    return false;
  }
  const maxDate = addDays(today, days);
  return card.dueDate >= today && card.dueDate <= maxDate;
}

/**
 * Check if a card is due today
 * @param card - The card to check
 * @param today - Today's date in YYYY-MM-DD format
 * @returns true if card's dueDate equals today
 */
export function isDueToday(card: Card, today: string): boolean {
  return card.dueDate === today;
}

/**
 * Check if a card is due this week (within 7 days)
 * @param card - The card to check
 * @param today - Today's date in YYYY-MM-DD format
 * @returns true if card has a dueDate within 7 days (excluding today and overdue)
 */
export function isDueThisWeek(card: Card, today: string): boolean {
  if (!card.dueDate) {
    return false;
  }
  // Due this week but not today and not overdue
  const weekFromNow = addDays(today, 7);
  const tomorrow = addDays(today, 1);
  return card.dueDate >= tomorrow && card.dueDate <= weekFromNow;
}

/**
 * Sort cards by deadline (earliest first, no deadline last)
 * @param cards - Array of cards to sort
 * @returns Sorted array of cards
 */
export function sortByDeadline(cards: Card[]): Card[] {
  return [...cards].sort((a, b) => {
    // Cards without dueDate go last
    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    // Both have dueDate, sort by date
    return a.dueDate.localeCompare(b.dueDate);
  });
}

/**
 * Group cards by deadline status
 * @param cards - Array of cards to group
 * @param today - Today's date in YYYY-MM-DD format
 * @returns Object with grouped cards
 */
export function groupByDeadline(cards: Card[], today: string): {
  overdue: Card[];
  dueToday: Card[];
  dueThisWeek: Card[];
  noDeadline: Card[];
} {
  return {
    overdue: cards.filter(c => isOverdue(c, today)),
    dueToday: cards.filter(c => isDueToday(c, today)),
    dueThisWeek: cards.filter(c => isDueThisWeek(c, today)),
    noDeadline: cards.filter(c => !c.dueDate),
  };
}
