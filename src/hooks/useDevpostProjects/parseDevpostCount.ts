/**
 * Parses a count scraped from Devpost (likes, comments) into a number.
 *
 * @param token - Raw text from the page, possibly empty
 * @returns The number, or `undefined` when the text is empty or not numeric
 */
export const parseDevpostCount = (token?: string | null): number | undefined => {
  if (!token) return undefined;
  const cleaned = token.replace(/[^0-9]/g, "");
  if (!cleaned) return undefined;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : undefined;
};
