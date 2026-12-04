/**
 * Splits the comma-separated `tag` URL parameter into trimmed, non-empty tags.
 *
 * @param raw Raw parameter value, or null when absent.
 */
export const parseTags = (raw: string | null): string[] =>
  (raw ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
