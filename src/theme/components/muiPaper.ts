import type { Components, Theme } from "@mui/material/styles";

/**
 * Paper surfaces: no MUI dark-mode elevation overlay (it washes the vaporwave navy toward grey)
 * and the shared card radius.
 *
 * @returns The `MuiPaper` component overrides
 */
export const muiPaper = (): Components<Theme>["MuiPaper"] => ({
  styleOverrides: {
    root: { backgroundImage: "none" },
    rounded: { borderRadius: 16 },
  },
});
