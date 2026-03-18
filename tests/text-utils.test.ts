import { describe, it, expect } from 'vitest';
import { truncateText, wrapText, formatDate } from '../src/image/text-utils.js';

// Mock measure function that approximates character width
const mockMeasureWidth = (text: string): number => text.length * 10;

describe('truncateText', () => {
  it('should return empty array for empty input', () => {
    const result = truncateText([], 1, 100, mockMeasureWidth);
    expect(result).toEqual([]);
  });

  it('should return lines unchanged when within limit', () => {
    const lines = ['Line 1'];
    const result = truncateText(lines, 1, 100, mockMeasureWidth);
    expect(result).toEqual(['Line 1']);
  });

  it('should truncate to 1 line with ellipsis when exceeded', () => {
    const lines = ['Line 1', 'Line 2', 'Line 3'];
    const result = truncateText(lines, 1, 100, mockMeasureWidth);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatch(/…$/);
  });

  it('should truncate to 3 lines with ellipsis when exceeded', () => {
    const lines = ['Line 1', 'Line 2', 'Line 3', 'Line 4', 'Line 5'];
    const result = truncateText(lines, 3, 100, mockMeasureWidth);
    expect(result).toHaveLength(3);
    expect(result[2]).toMatch(/…$/);
  });

  it('should not add ellipsis when exactly at line limit', () => {
    const lines = ['Line 1', 'Line 2', 'Line 3'];
    const result = truncateText(lines, 3, 100, mockMeasureWidth);
    expect(result).toEqual(['Line 1', 'Line 2', 'Line 3']);
    expect(result[2]).not.toMatch(/…$/);
  });

  it('should handle long last line by truncating characters', () => {
    const lines = ['Short', 'This is a very long line that needs truncation'];
    const result = truncateText(lines, 1, 50, mockMeasureWidth);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatch(/…$/);
    // The result should fit within 50 units (50/10 = 5 chars including ellipsis)
    expect(mockMeasureWidth(result[0])).toBeLessThanOrEqual(50);
  });

  it('should handle single character truncation', () => {
    const lines = ['A', 'B', 'C', 'D'];
    const result = truncateText(lines, 1, 20, mockMeasureWidth);
    expect(result).toHaveLength(1);
    expect(result[0]).toBe('A…');
  });
});

describe('wrapText', () => {
  it('should return single line for short text', () => {
    const result = wrapText('Hello', 100, mockMeasureWidth);
    expect(result).toEqual(['Hello']);
  });

  it('should wrap long text into multiple lines', () => {
    const result = wrapText('Hello world this is a test', 50, mockMeasureWidth);
    expect(result.length).toBeGreaterThan(1);
  });

  it('should handle empty string', () => {
    const result = wrapText('', 100, mockMeasureWidth);
    expect(result).toEqual([]);
  });

  it('should preserve words when possible', () => {
    const result = wrapText('Hello world', 150, mockMeasureWidth);
    expect(result).toEqual(['Hello world']);
  });

  it('should handle single word longer than max width', () => {
    const result = wrapText('VeryLongWordWithoutSpaces', 50, mockMeasureWidth);
    expect(result).toEqual(['VeryLongWordWithoutSpaces']);
  });
});

describe('formatDate', () => {
  it('should format ISO date correctly', () => {
    const result = formatDate('2024-03-15');
    expect(result).toBe('2024-03-15');
  });

  it('should pad month and day with zeros', () => {
    const result = formatDate('2024-01-05');
    expect(result).toBe('2024-01-05');
  });

  it('should handle end of year date', () => {
    const result = formatDate('2024-12-31');
    expect(result).toBe('2024-12-31');
  });
});

describe('Text truncation integration', () => {
  it('should handle title truncation (1 line max)', () => {
    const longTitle = 'This is a very long title that needs to be truncated to fit on a single line';
    const lines = wrapText(longTitle, 100, mockMeasureWidth);
    const truncated = truncateText(lines, 1, 100, mockMeasureWidth);

    expect(truncated).toHaveLength(1);
    if (lines.length > 1) {
      expect(truncated[0]).toMatch(/…$/);
    }
  });

  it('should handle content truncation (3 lines max)', () => {
    const longContent = 'Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat';
    const lines = wrapText(longContent, 80, mockMeasureWidth);
    const truncated = truncateText(lines, 3, 80, mockMeasureWidth);

    expect(truncated.length).toBeLessThanOrEqual(3);
    if (lines.length > 3) {
      expect(truncated[2]).toMatch(/…$/);
    }
  });
});
