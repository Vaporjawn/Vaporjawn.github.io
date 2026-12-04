import { alpha } from "@mui/material/styles";
import type { Components, Theme } from "@mui/material/styles";
import { VaporwavePink } from "../../colors";

/**
 * Rounded icon buttons with a mode-aware hover wash and a reduced-motion guard.
 *
 * The hover wash used to be a fixed white overlay, which is invisible on the light background.
 *
 * @returns The `MuiIconButton` component overrides
 */
export const muiIconButton = (): Components<Theme>["MuiIconButton"] => ({
  styleOverrides: {
    root: ({ theme }) => ({
      borderRadius: 12,
      minHeight: 44, // WCAG touch target minimum
      minWidth: 44,
      transition:
        "transform 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease",
      // Enhanced focus indicator for accessibility
      "&:focus-visible": {
        outline: `3px solid ${VaporwavePink}`,
        outlineOffset: "3px",
      },
      "&:hover": {
        transform: "scale(1.05)",
        backgroundColor: alpha(theme.palette.text.primary, 0.1),
      },
      "@media (prefers-reduced-motion: reduce)": {
        transition: "none",
        "&:hover": {
          transform: "none",
        },
      },
    }),
  },
});
