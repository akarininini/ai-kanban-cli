import { randomBytes } from 'crypto';

/**
 * Generate a unique 8-character card ID
 * Uses lowercase alphanumeric characters for readability and ease of typing
 */
export function generateCardId(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = randomBytes(8);
  let id = '';

  for (let i = 0; i < 8; i++) {
    id += chars[bytes[i]! % chars.length];
  }

  return id;
}

/**
 * Validate if a string is a valid card ID format
 * Must be exactly 8 lowercase alphanumeric characters
 */
export function isValidCardId(id: string): boolean {
  return /^[a-z0-9]{8}$/.test(id);
}
