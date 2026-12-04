import type { Theme } from "@mui/material/styles";

/**
 * Text colour for a contact method's action link. The method colours are the neon brand colours,
 * which are fine as fills and glows but fail 4.5:1 as text on the light page, so in light mode the
 * neon pink and cyan swap for their deeper theme text tokens. Other colours pass through.
 *
 * @param theme - The active theme
 * @param methodColor - The method's brand colour
 * @returns A colour that is readable as text on the current page surface
 */
export const readableMethodColor = (
  theme: Theme,
  methodColor: string
): string => {
  const { blue, blueGreen, pink, green, pinkText, greenText } =
    theme.palette.vaporwave;
  // The brand blue (#4900FF) is only about 2:1 on the dark page, so dark mode swaps it for the
  // lighter cyan blue; the other neon colours already read well on dark.
  if (theme.palette.mode === "dark") {
    return methodColor === blue ? blueGreen : methodColor;
  }
  if (methodColor === pink) return pinkText;
  if (methodColor === green) return greenText;
  return methodColor;
};
