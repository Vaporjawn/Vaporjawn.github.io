import type { Components, Theme } from "@mui/material/styles";
import { VaporwaveBlue, VaporwavePurple } from "../../colors";

/**
 * Blurred gradient drawer surface.
 *
 * @param isDark - Whether the dark palette is active
 * @returns The `MuiDrawer` component overrides
 */
export const muiDrawer = (isDark: boolean): Components<Theme>["MuiDrawer"] => ({
  styleOverrides: {
    paper: {
      background: isDark
        ? `linear-gradient(135deg, ${VaporwaveBlue}20, ${VaporwavePurple}20)`
        : `linear-gradient(135deg, ${VaporwaveBlue}10, ${VaporwavePurple}10)`,
      backdropFilter: "blur(20px)",
      borderRight: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
    },
  },
});
