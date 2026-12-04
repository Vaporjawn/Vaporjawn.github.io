/**
 * Escapes characters that mean something in a regular expression, so user text matches literally.
 *
 * @param value Raw text.
 */
export const escapeRegExp = (value: string): string =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
