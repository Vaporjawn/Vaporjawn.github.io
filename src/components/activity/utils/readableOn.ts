import { contrastRatio } from "../../../theme/contrastRatio";

/** Near-black text colour of the light theme (`text.primary`). */
const DARK_TEXT = "#1a1a2e";

/** White. */
const LIGHT_TEXT = "#ffffff";

/**
 * Picks whichever of white or the theme's near-black text has the higher contrast ratio on a
 * background. MUI's `getContrastText` only guarantees 3:1, which leaves white glyphs on mid-tone
 * pink, rose and violet pills at 3.5 to 3.7:1.
 *
 * @param background - Background colour as `#rgb` or `#rrggbb`
 * @returns `#ffffff` or `#1a1a2e`, whichever reads better on the background
 */
export const readableOn = (background: string): string =>
  contrastRatio(background, LIGHT_TEXT) >= contrastRatio(background, DARK_TEXT)
    ? LIGHT_TEXT
    : DARK_TEXT;
