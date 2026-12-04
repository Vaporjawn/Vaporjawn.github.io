/**
 * Cleans third-party description text before it is shown on a card.
 *
 * Removes U+FFFD replacement characters (GitHub's own description for the
 * env-audit repo contains two of them where an emoji was mangled upstream),
 * collapses runs of whitespace and trims the ends.
 *
 * @param description Raw description text, possibly undefined.
 * @returns The cleaned text, or an empty string when nothing is left.
 */
export const sanitizeDescription = (description?: string | null): string => {
  if (!description) return "";
  return description.replace(/�+/g, "").replace(/\s+/g, " ").trim();
};
