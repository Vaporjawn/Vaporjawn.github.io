import type { Components, Theme } from "@mui/material/styles";

/**
 * Global element rules that used to live in index.css: the colour scheme follows the theme mode,
 * plain anchors (blog and markdown content) use palette colours, and the body animates mode
 * switches unless the visitor prefers reduced motion.
 *
 * @returns The `MuiCssBaseline` component overrides
 */
export const muiCssBaseline = (): Components<Theme>["MuiCssBaseline"] => ({
  styleOverrides: (theme: Theme) => ({
    html: { colorScheme: theme.palette.mode },
    a: {
      fontWeight: 500,
      color: theme.palette.secondary.main,
      textDecoration: "inherit",
      "&:hover": {
        color:
          theme.palette.mode === "dark"
            ? theme.palette.primary.light
            : theme.palette.primary.main,
      },
    },
    "@media (prefers-reduced-motion: no-preference)": {
      body: {
        transition: "background-color 0.3s ease-in-out, color 0.3s ease-in-out",
      },
    },
  }),
});
