import type { Components, Theme } from "@mui/material/styles";
import { VaporwaveBlue, VaporwavePurple } from "../../colors";

/**
 * Translucent glass card surface.
 *
 * @param isDark - Whether the dark palette is active
 * @returns The `MuiCard` component overrides
 */
export const muiCard = (isDark: boolean): Components<Theme>["MuiCard"] => ({
  styleOverrides: {
    root: {
      borderRadius: 16,
      background: isDark ? "rgba(26, 26, 46, 0.8)" : "rgba(255, 255, 255, 0.9)",
      backdropFilter: "blur(10px)",
      border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
      boxShadow: isDark
        ? `0 8px 32px ${VaporwavePurple}20`
        : `0 8px 32px ${VaporwaveBlue}15`,
    },
  },
});
