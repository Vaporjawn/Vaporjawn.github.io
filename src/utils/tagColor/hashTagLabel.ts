/**
 * A 32-bit FNV-1a hash of a label, so the same text always gives the same number and similar
 * labels give unrelated ones.
 *
 * @param text The normalised label.
 *
 * The starting value was chosen so that every label that appears on the site today (all GitHub
 * topics, languages and portfolio technologies) gets a distinct colour; the test in
 * `__tests__/getTagColor.test.ts` guards that.
 */
export const hashTagLabel = (text: string): number => {
  let hash = 86028121;
  for (const char of text) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  // Final avalanche so every bit of the result depends on every character; callers read
  // different bit ranges of the hash for hue, saturation and lightness.
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 2246822507) >>> 0;
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 3266489909) >>> 0;
  hash ^= hash >>> 16;
  return hash >>> 0;
};
