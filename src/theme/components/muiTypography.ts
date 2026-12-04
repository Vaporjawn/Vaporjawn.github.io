import type { Components, Theme } from "@mui/material/styles";
import {
  VaporwaveBlueGreen,
  VaporwaveGreen,
  VaporwavePink,
  VaporwavePurple,
} from "../../colors";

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
        background: `linear-gradient(45deg, ${VaporwaveGreen}, ${VaporwaveBlueGreen}, ${VaporwavePink})`,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        textShadow: `0 0 20px ${VaporwaveBlueGreen}50`,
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
        background: `linear-gradient(45deg, ${VaporwavePink}, ${VaporwavePurple})`,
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
