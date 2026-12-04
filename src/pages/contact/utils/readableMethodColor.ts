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
  if (theme.palette.mode === "dark") return methodColor;
  const { pink, green, pinkText, greenText } = theme.palette.vaporwave;
  if (methodColor === pink) return pinkText;
  if (methodColor === green) return greenText;
  return methodColor;
};
