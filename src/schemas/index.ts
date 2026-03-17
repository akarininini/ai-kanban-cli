import { z } from 'zod';

/**
 * ISO-8601 datetime string regex pattern
 */
const iso8601Regex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

/**
 * ISO-8601 date string regex pattern (YYYY-MM-DD)
 */
const iso8601DateRegex = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Schema for column definition in board metadata
 */
export const ColumnDefinitionSchema = z.object({
  name: z.string().min(1, 'Column name is required'),
  order: z.number().int().nonnegative('Order must be a non-negative integer'),
});

/**
 * Schema for image configuration
 */
export const ImageConfigSchema = z.object({
  dir: z.string().optional(), // Custom image output directory
  format: z.enum(['png', 'jpeg']).optional(), // Default image format
  retention: z.number().int().positive().optional(), // Retention days for cleanup
});

/**
 * Schema for board metadata (.kanban.yaml)
 */
export const BoardMetadataSchema = z.object({
  version: z.string().regex(/^\d+\.\d+$/, 'Version must be in format X.Y'),
  name: z.string().min(1, 'Board name is required'),
  created: z.string().regex(iso8601Regex, 'Created must be a valid ISO-8601 timestamp'),
  columns: z.array(ColumnDefinitionSchema).min(1, 'At least one column is required'),
  image: ImageConfigSchema.optional(), // Image export configuration
});

/**
 * Schema for card frontmatter in markdown files
 */
export const CardFrontmatterSchema = z.object({
  id: z.string().regex(/^[a-z0-9]{8}$/, 'ID must be 8 lowercase alphanumeric characters'),
  title: z.string().min(1, 'Title is required'),
  created: z.string().regex(iso8601Regex, 'Created must be a valid ISO-8601 timestamp'),
  updated: z.string().regex(iso8601Regex, 'Updated must be a valid ISO-8601 timestamp'),
  tags: z.array(z.string()).default([]),
  column: z.string().min(1, 'Column is required'),
  dueDate: z.string().regex(iso8601DateRegex, 'dueDate must be a valid ISO-8601 date (YYYY-MM-DD)').optional(),
});

/**
 * Type inference from schemas
 */
export type ColumnDefinitionFromSchema = z.infer<typeof ColumnDefinitionSchema>;
export type BoardMetadataFromSchema = z.infer<typeof BoardMetadataSchema>;
export type CardFrontmatterFromSchema = z.infer<typeof CardFrontmatterSchema>;
