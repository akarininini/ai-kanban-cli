import { describe, it, expect } from 'vitest';
import { generateCardId, isValidCardId } from '../src/utils/id.js';

describe('Card ID generation', () => {
  describe('generateCardId', () => {
    it('should generate an 8-character ID', () => {
      const id = generateCardId();
      expect(id).toHaveLength(8);
    });

    it('should generate lowercase alphanumeric characters', () => {
      const id = generateCardId();
      expect(id).toMatch(/^[a-z0-9]{8}$/);
    });

    it('should generate unique IDs', () => {
      const ids = new Set<string>();
      for (let i = 0; i < 100; i++) {
        ids.add(generateCardId());
      }
      expect(ids.size).toBe(100);
    });
  });

  describe('isValidCardId', () => {
    it('should return true for valid IDs', () => {
      expect(isValidCardId('abc12345')).toBe(true);
      expect(isValidCardId('abcdefgh')).toBe(true);
      expect(isValidCardId('12345678')).toBe(true);
    });

    it('should return false for IDs with wrong length', () => {
      expect(isValidCardId('abc1234')).toBe(false); // too short
      expect(isValidCardId('abc123456')).toBe(false); // too long
    });

    it('should return false for IDs with uppercase letters', () => {
      expect(isValidCardId('ABC12345')).toBe(false);
    });

    it('should return false for IDs with special characters', () => {
      expect(isValidCardId('abc-1234')).toBe(false);
      expect(isValidCardId('abc_1234')).toBe(false);
      expect(isValidCardId('abc 1234')).toBe(false);
    });
  });
});
