import type { Components, Theme } from "@mui/material/styles";
import { VaporwaveBlue, VaporwavePink, VaporwavePurple } from "../../colors";

/**
 * Translucent vaporwave gradient app bar with a blurred backdrop.
 *
 * @param isDark - Whether the dark palette is active
 * @returns The `MuiAppBar` component overrides
 */
export const muiAppBar = (isDark: boolean): Components<Theme>["MuiAppBar"] => ({
  styleOverrides: {
    root: {
      background: isDark
        ? `linear-gradient(135deg, ${VaporwaveBlue}95, ${VaporwavePurple}95, ${VaporwavePink}95)`
        : `linear-gradient(135deg, ${VaporwaveBlue}85, ${VaporwavePurple}85, ${VaporwavePink}85)`,
      backdropFilter: "blur(20px)",
      borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
      boxShadow: isDark
        ? `0 8px 32px ${VaporwavePurple}30`
        : `0 8px 32px ${VaporwaveBlue}20`,
    },
  },
});
