/**
 * Abbreviates a count: 950 stays "950", 1,250 becomes "1.3k", 2,400,000 becomes "2.4M".
 *
 * @param n Count, possibly missing.
 */
export const shortNumber = (n?: number | null): string | undefined => {
  if (n === undefined || n === null) return undefined;
  if (n < 1000) return String(n);
  if (n < 1_000_000) return `${Math.round((n / 1000) * 10) / 10}k`;
  return `${Math.round((n / 1_000_000) * 10) / 10}M`;
};
