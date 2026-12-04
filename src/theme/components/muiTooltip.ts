import { alpha } from "@mui/material/styles";
import type { Components, Theme } from "@mui/material/styles";

/**
 * Tooltips on an opaque dark surface with white text (at least 4.5:1 in both modes).
 *
 * @returns The `MuiTooltip` component overrides
 */
export const muiTooltip = (): Components<Theme>["MuiTooltip"] => ({
  styleOverrides: {
    tooltip: ({ theme }) => ({
      backgroundColor: alpha("#0a0a0f", 0.95),
      color: "#fff",
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: 8,
      fontSize: "0.8125rem",
    }),
    arrow: { color: alpha("#0a0a0f", 0.95) },
  },
});
