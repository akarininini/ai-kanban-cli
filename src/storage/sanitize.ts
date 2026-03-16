/**
 * Sanitize a name for use in file paths
 * - Converts spaces to hyphens
 * - Removes special characters
 * - Trims whitespace
 */
export function sanitizeName(name: string): string {
  return name
    .trim()
    .replace(/\s+/g, '-')      // Replace spaces with hyphens
    .replace(/[^a-zA-Z0-9\-_]/g, '') // Remove invalid characters
    .replace(/-+/g, '-')       // Replace multiple hyphens with single
    .replace(/^-|-$/g, '');    // Remove leading/trailing hyphens
}

/**
 * Sanitize a directory name for safe filesystem use
 * - Preserves spaces for readability
 * - Removes path traversal characters
 * - Removes control characters
 */
export function sanitizeDirectoryName(name: string): string {
  return name
    .replace(/\.\./g, '')           // Remove path traversal
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '') // Remove invalid characters
    .trim();
}
