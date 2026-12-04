import { alpha } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";

/**
 * Surface, border and icon colours for one standard-variant alert severity.
 *
 * @param theme - The theme being built
 * @param severity - Which status palette to read
 * @returns The style object for that severity
 */
export const alertSeverityStyle = (
  theme: Theme,
  severity: "error" | "warning" | "success" | "info",
) => ({
  backgroundColor: alpha(theme.palette[severity].main, 0.12),
  borderColor: alpha(theme.palette[severity].main, 0.5),
  color: theme.palette.text.primary,
  "& .MuiAlert-icon": { color: theme.palette[severity].main },
});
