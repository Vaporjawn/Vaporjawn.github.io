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
    root: ({ theme, ownerState }) => ({
      fontWeight: 500,
      // The default "primary" colour is purple, which fails 4.5:1 on dark surfaces.
      ...(ownerState.color === "primary" && {
        color: theme.palette.vaporwave?.accentText ?? theme.palette.primary.main,
      }),
      "&:focus-visible": {
        outline: `3px solid ${VaporwavePink}`,
        outlineOffset: "2px",
        borderRadius: 4,
      },
      // Pink on the light page is only 3.2:1, so light mode hovers to the purple (5.15:1).
      "&:hover": {
        color:
          theme.palette.mode === "dark"
            ? theme.palette.primary.light
            : theme.palette.primary.main,
      },
    }),
  },
});
