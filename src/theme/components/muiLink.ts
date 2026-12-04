import type { Components, Theme } from "@mui/material/styles";
import { VaporwavePink } from "../../colors";

/**
 * Links: weight 500, palette-driven colour, a visible focus ring, and a hover colour taken from
 * the palette. Replaces the global `a` rule in index.css (cyan with a yellow hover).
 *
 * @returns The `MuiLink` component overrides
 */
export const muiLink = (): Components<Theme>["MuiLink"] => ({
  defaultProps: { underline: "hover" },
  styleOverrides: {
    root: ({ theme }) => ({
      fontWeight: 500,
      "&:focus-visible": {
        outline: `3px solid ${VaporwavePink}`,
        outlineOffset: "2px",
        borderRadius: 4,
      },
      "&:hover": { color: theme.palette.primary.light },
    }),
  },
});
