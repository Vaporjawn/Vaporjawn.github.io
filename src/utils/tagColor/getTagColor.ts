import { BRAND_COLORS } from "./brandColors";
import { hashTagLabel } from "./hashTagLabel";
import { normalizeTagLabel } from "./normalizeTagLabel";
import { shadeTagColor } from "./shadeTagColor";
import { TAG_FAMILIES } from "./tagFamilies";

/**
 * Colour for a label wherever it is shown (card chips, filters, tables, charts, timelines).
 * A label that is a known brand, language or topic gets exactly that colour; a related label
 * ("twitch-bot", "sudoku-solver") gets its family's colour shaded to be its own; anything else
 * gets a hue derived from its text. The same label always gets the same colour, in any spelling.
 *
 * @param label The label (a technology, language or GitHub topic).
 * @returns A CSS colour usable in `color-mix`.
 */
export const getTagColor = (label: string): string => {
  const key = normalizeTagLabel(label);
  const brand = BRAND_COLORS[key];
  if (brand) return brand;
  const family = TAG_FAMILIES.find(([pattern]) => pattern.test(key));
  if (family) return shadeTagColor(family[1], key);
  const hash = hashTagLabel(key);
  const hue = (hash % 3600) / 10;
  const saturation = 52 + ((hash >>> 12) % 5) * 6;
  const lightness = 42 + ((hash >>> 16) % 5) * 4;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
};
