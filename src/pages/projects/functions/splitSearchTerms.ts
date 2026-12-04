/**
 * Splits a search query into lowercase terms on whitespace, dropping empties.
 *
 * @param query Raw search text.
 */
export const splitSearchTerms = (query: string): string[] =>
  query.toLowerCase().split(/\s+/).filter(Boolean);
