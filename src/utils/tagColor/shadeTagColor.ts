import { clampNumber } from "./clampNumber";
import { hashTagLabel } from "./hashTagLabel";
import { hexToHsl } from "./hexToHsl";

/**
 * A colour in the same family as `base` but unique to `label`: the hue moves by up to 24 degrees in steps of a fifth of a degree
 * and the saturation and lightness by a few steps, all decided by the label's own hash, so related
 * labels ("twitch-bot", "twitch-api") stay recognisably in their brand colour yet differ. The base
 * is first pulled into a mid range so the shifts never run into a limit and collapse together.
 *
 * @param base The family colour as `#rrggbb`.
 * @param label The normalised label being coloured.
 */
export const shadeTagColor = (base: string, label: string): string => {
  const hash = hashTagLabel(label);
  const { h, s, l } = hexToHsl(base);
  let hueShift = (((hash >>> 3) % 241) - 120) * 0.2;
  if (Math.abs(hueShift) < 4) hueShift = hueShift < 0 ? -4 : 4;
  const lightShift = (((hash >>> 12) % 7) - 3) * 4;
  const satShift = (((hash >>> 17) % 5) - 2) * 7;
  const hue = Math.round(((h + hueShift + 360) % 360) * 10) / 10;
  const sat = Math.round(clampNumber(s, 50, 80) + satShift);
  const light = Math.round(clampNumber(l, 42, 56) + lightShift);
  return `hsl(${hue} ${sat}% ${light}%)`;
};
