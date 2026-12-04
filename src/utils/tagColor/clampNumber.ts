/**
 * Keeps a number inside a range.
 *
 * @param value The number to limit.
 * @param min Lowest allowed value.
 * @param max Highest allowed value.
 */
export const clampNumber = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));
