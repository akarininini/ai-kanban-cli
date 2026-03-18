/**
 * Text utilities for image rendering
 */

/**
 * Truncate text to fit within specified number of lines
 * Returns truncated lines with ellipsis if needed
 */
export function truncateText(
  lines: string[],
  maxLines: number,
  maxWidth: number,
  measureWidth: (text: string) => number
): string[] {
  if (lines.length === 0) return [];

  const ellipsis = '…';

  // If we have more lines than allowed, truncate
  if (lines.length > maxLines) {
    const result = lines.slice(0, maxLines);
    const lastLine = result[result.length - 1];

    // Truncate last line to fit ellipsis
    let truncated = lastLine;
    while (measureWidth(truncated + ellipsis) > maxWidth && truncated.length > 0) {
      truncated = truncated.slice(0, -1);
    }

    result[result.length - 1] = truncated + ellipsis;
    return result;
  }

  // Even if line count is within limit, check if any line exceeds width
  const result: string[] = [];
  for (const line of lines) {
    // If line fits, add as-is
    if (measureWidth(line) <= maxWidth) {
      result.push(line);
    } else {
      // Line is too wide, truncate it
      let truncated = line;
      while (measureWidth(truncated + ellipsis) > maxWidth && truncated.length > 0) {
        truncated = truncated.slice(0, -1);
      }
      result.push(truncated + ellipsis);
    }
  }

  return result;
}

/**
 * Wrap text to fit within a maximum width
 */
export function wrapText(
  text: string,
  maxWidth: number,
  measureWidth: (text: string) => number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;

    if (measureWidth(testLine) > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
