/**
 * WCAG 2.x contrast ratio between two hex colours (`#rgb` or `#rrggbb`).
 *
 * @param a - First colour
 * @param b - Second colour
 * @returns Ratio from 1 to 21
 */
export const contrastRatio = (a: string, b: string): number => {
  /**
   * Relative luminance of one hex colour.
   *
   * @param hex - `#rgb` or `#rrggbb`
   * @returns Luminance between 0 and 1
   */
  const luminance = (hex: string): number => {
    const full =
      hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join("")}` : hex;
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const channel = parseInt(full.slice(i, i + 2), 16) / 255;
      return channel <= 0.03928
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
