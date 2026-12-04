import type { Components, Theme } from "@mui/material/styles";
import {
  VaporwaveBlueGreen,
  VaporwaveGreen,
  VaporwavePink,
  VaporwavePurple,
} from "../../colors";

/** Light-mode secondary blue; keep in sync with `secondary.main` in theme.ts. */
const LIGHT_MODE_BLUE = "#0069a8";

/** Light-mode pink for text; keep in sync with `vaporwave.pinkText` in theme.ts (5.98:1 on #f5f5f5). */
const LIGHT_MODE_PINK = "#b3007f";

/**
 * Gradient headings (h1, h2).
 *
 * The solid `color` is the fallback and what forced-colors mode shows. The gradient and the
 * transparent text fill are applied only where `background-clip: text` is supported, so a
 * browser without it never ends up with invisible headings.
 *
 * @param isDark - Whether the dark palette is active
 * @returns The `MuiTypography` component overrides
 */
export const muiTypography = (
  isDark: boolean,
): Components<Theme>["MuiTypography"] => ({
  styleOverrides: {
    h1: {
      color: isDark ? VaporwaveGreen : VaporwavePurple,
      "@supports (background-clip: text) or (-webkit-background-clip: text)": {
        // The green/cyan stops are about 1.3 to 2:1 on the light page, so light mode starts from a
        // deeper blue (5.4:1) and drops the glow, which only muddies dark text.
        background: isDark
          ? `linear-gradient(45deg, ${VaporwaveGreen}, ${VaporwaveBlueGreen}, ${VaporwavePink})`
          : `linear-gradient(45deg, ${LIGHT_MODE_BLUE}, ${VaporwavePurple}, ${LIGHT_MODE_PINK})`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        textShadow: isDark ? `0 0 20px ${VaporwaveBlueGreen}50` : "none",
      },
      "@media (forced-colors: active)": {
        background: "none",
        color: "CanvasText",
        WebkitTextFillColor: "CanvasText",
        textShadow: "none",
      },
    },
    h2: {
      color: isDark ? VaporwavePink : VaporwavePurple,
      "@supports (background-clip: text) or (-webkit-background-clip: text)": {
        background: isDark
          ? `linear-gradient(45deg, ${VaporwavePink}, ${VaporwavePurple})`
          : `linear-gradient(45deg, ${LIGHT_MODE_PINK}, ${VaporwavePurple})`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        textShadow: `0 0 15px ${VaporwavePurple}40`,
      },
      "@media (forced-colors: active)": {
        background: "none",
        color: "CanvasText",
        WebkitTextFillColor: "CanvasText",
        textShadow: "none",
      },
    },
  },
});
