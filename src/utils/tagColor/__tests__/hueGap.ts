/**
 * Smallest angle in degrees between two hues.
 *
 * @param a First hue in degrees.
 * @param b Second hue in degrees.
 */
export const hueGap = (a: number, b: number): number => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};
