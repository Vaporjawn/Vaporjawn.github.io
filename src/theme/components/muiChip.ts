import type { Components, Theme } from "@mui/material/styles";

/**
 * Chips with a bold label and a divider-coloured outline instead of the stock grey.
 *
 * @returns The `MuiChip` component overrides
 */
export const muiChip = (): Components<Theme>["MuiChip"] => ({
  styleOverrides: {
    root: { fontWeight: 600 },
    outlined: ({ theme }) => ({ borderColor: theme.palette.divider }),
  },
});
