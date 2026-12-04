import type { Components, Theme } from "@mui/material/styles";

/**
 * Dividers drawn from `palette.divider` so they follow the active mode.
 *
 * @returns The `MuiDivider` component overrides
 */
export const muiDivider = (): Components<Theme>["MuiDivider"] => ({
  styleOverrides: {
    root: ({ theme }) => ({ borderColor: theme.palette.divider }),
  },
});
