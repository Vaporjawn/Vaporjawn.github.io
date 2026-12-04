import { alpha } from "@mui/material/styles";
import type { Components, Theme } from "@mui/material/styles";

/**
 * Palette-aware skeletons that stop pulsing under `prefers-reduced-motion`.
 *
 * @returns The `MuiSkeleton` component overrides
 */
export const muiSkeleton = (): Components<Theme>["MuiSkeleton"] => ({
  styleOverrides: {
    root: ({ theme }) => ({
      backgroundColor: alpha(theme.palette.text.primary, 0.1),
      "@media (prefers-reduced-motion: reduce)": {
        animation: "none",
        "&::after": { animation: "none" },
      },
    }),
  },
});
