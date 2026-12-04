import { alpha } from "@mui/material";
import type { Theme } from "@mui/material";

/**
 * Builds the header and bottom-bar background: the vaporwave gradient under a 20% dark layer. The dark layer keeps
 * white text above 4.5:1 on the pink end of the gradient, which is 3.5:1 without it.
 *
 * @param theme - The site theme, which supplies the vaporwave colours and whether it is dark (the gradient is slightly more opaque there)
 * @returns A CSS background value
 */
export const createHeaderBackground = (theme: Theme): string => {
  const { blue, purple, pink } = theme.palette.vaporwave;
  const edgeAlpha = theme.palette.mode === "dark" ? 0.95 : 0.9;
  return `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), linear-gradient(135deg, ${alpha(blue, edgeAlpha)}, ${alpha(purple, edgeAlpha)}, ${alpha(pink, edgeAlpha)})`;
};
