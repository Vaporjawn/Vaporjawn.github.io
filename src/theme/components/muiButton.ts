import { lighten } from "@mui/material/styles";
import type { Components, Theme } from "@mui/material/styles";
import {
  VaporwaveBlue,
  VaporwavePink,
  VaporwavePurple,
} from "../../colors";

/**
 * Gradient contained buttons, purple outlined buttons, a visible focus ring and
 * a hover lift that switches off under `prefers-reduced-motion`.
 *
 * @param isDark - Whether the dark palette is active
 * @returns The `MuiButton` component overrides
 */
export const muiButton = (isDark: boolean): Components<Theme>["MuiButton"] => ({
  styleOverrides: {
    root: {
      borderRadius: 12,
      padding: "12px 24px",
      minHeight: 44, // WCAG touch target minimum
      minWidth: 44,
      fontSize: "0.875rem",
      fontWeight: 700,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      // Only the properties that actually change; `all` also animates layout.
      transition:
        "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      // Enhanced focus indicator for accessibility
      "&:focus-visible": {
        outline: `3px solid ${VaporwavePink}`,
        outlineOffset: "3px",
      },
      "&:hover": {
        transform: "translateY(-2px)",
        boxShadow: `0 8px 25px ${VaporwavePurple}40`,
      },
      "@media (prefers-reduced-motion: reduce)": {
        transition: "none",
        "&:hover": {
          transform: "none",
        },
      },
    },
    text: ({ ownerState }) =>
      ownerState.color === "primary"
        ? { color: isDark ? lighten(VaporwavePurple, 0.5) : VaporwavePurple }
        : {},
    contained: {
      // White on the neon pink end is 3.5:1, so light mode ends on the deeper pink (6.5:1).
      background: `linear-gradient(45deg, ${VaporwavePurple}, ${isDark ? VaporwavePink : "#b3007f"})`,
      color: "#fff",
      "&:hover": {
        background: `linear-gradient(45deg, ${VaporwaveBlue}, ${VaporwavePurple})`,
      },
    },
    outlined: {
      borderColor: VaporwavePurple,
      // #9600FF on the dark surfaces is only about 3.5:1; lighten the label for 4.5:1.
      color: isDark ? lighten(VaporwavePurple, 0.5) : VaporwavePurple,
      "&:hover": {
        borderColor: VaporwavePink,
        backgroundColor: `${VaporwavePurple}10`,
      },
    },
  },
});
