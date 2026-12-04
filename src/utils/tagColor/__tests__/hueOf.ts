/**
 * Hue in degrees of an `hsl(h s% l%)` colour or a `#rrggbb` colour.
 *
 * @param color The colour string.
 */
export const hueOf = (color: string): number => {
  const hsl = /^hsl\(([\d.]+)/.exec(color);
  if (hsl) return Number(hsl[1]);
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (d === 0) return 0;
  const h =
    max === r
      ? ((g - b) / d) % 6
      : max === g
        ? (b - r) / d + 2
        : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};
