import type { Components, Theme } from "@mui/material/styles";
import { alertSeverityStyle } from "./alertSeverityStyle";

/**
 * Alerts that share the card language (radius 16, translucent surface, 1px border), using the
 * status palette for each severity.
 *
 * @returns The `MuiAlert` component overrides
 */
export const muiAlert = (): Components<Theme>["MuiAlert"] => ({
  styleOverrides: {
    root: ({ theme, ownerState }) => ({
      borderRadius: 16,
      border: `1px solid ${theme.palette.divider}`,
      backdropFilter: "blur(10px)",
      ...(ownerState.variant === "standard"
        ? alertSeverityStyle(theme, ownerState.severity ?? "success")
        : {}),
    }),
  },
});
