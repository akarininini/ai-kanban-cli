import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { validateBoard, validateAll, exportSchema } from '../src/commands/schema.js';
import { createBoard } from '../src/commands/board.js';
import { tmpdir } from 'os';
import { mkdirSync, rmSync, existsSync, writeFileSync } from 'fs';
import { join } from 'path';

describe('Schema validation commands', () => {
  const originalEnv = process.env.KANBAN_HOME;
  let tempDir: string;
  let testCounter = 0;

  beforeEach(() => {
    testCounter++;
    tempDir = join(tmpdir(), `kanban-schema-test-${Date.now()}-${testCounter}`);
    mkdirSync(tempDir, { recursive: true });
    process.env.KANBAN_HOME = tempDir;
  });

  afterEach(() => {
    process.env.KANBAN_HOME = originalEnv;
    if (existsSync(tempDir)) {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });

  describe('validateBoard', () => {
    it('should validate a valid board', () => {
      createBoard('valid-board');
      const result = validateBoard('valid-board');

      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    it('should detect invalid board metadata', () => {
      createBoard('invalid-board');
      // Corrupt the metadata file with valid YAML but missing required fields
      const metadataPath = join(tempDir, 'boards', 'invalid-board', '.kanban.yaml');
      writeFileSync(metadataPath, 'version: "1.0"\nname: test\ncreated: "2024-01-01T00:00:00Z"\n', 'utf-8');
      // Missing columns field

      const result = validateBoard('invalid-board');
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should throw if board does not exist', () => {
      expect(() => validateBoard('nonexistent')).toThrow('not found');
    });
  });

  describe('validateAll', () => {
    it('should validate all boards', () => {
      createBoard('board-1');
      createBoard('board-2');

      const results = validateAll();
      expect(results).toHaveLength(2);
      expect(results.every(r => r.valid)).toBe(true);
    });

    it('should return empty array when no boards exist', () => {
      const results = validateAll();
      expect(results).toEqual([]);
    });
  });

  describe('exportSchema', () => {
    it('should export JSON schema', () => {
      const schema = exportSchema('json');

      expect(schema).toContain('BoardMetadata');
      expect(schema).toContain('CardFrontmatter');
    });

    it('should export TypeScript types', () => {
      const schema = exportSchema('typescript');

      expect(schema).toContain('interface BoardMetadata');
      expect(schema).toContain('interface CardFrontmatter');
    });
  });
});
