/**
 * Maps a day's contribution count to one of five shades, 0 (none) to 4 (busiest), relative to the busiest day in the window.
 *
 * @param count - Contributions that day
 * @param max - Contributions on the busiest day
 * @returns Level 0 to 4
 */
export const levelForCount = (count: number, max: number): 0 | 1 | 2 | 3 | 4 => {
  if (count <= 0 || max <= 0) return 0;
  const ratio = count / max;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
};
