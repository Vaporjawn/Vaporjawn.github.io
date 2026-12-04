import type { Components, Theme } from "@mui/material/styles";
import { VaporwavePink, VaporwavePurple } from "../../colors";

/**
 * Outlined text field borders: purple, pink on hover, and the secondary colour on focus.
 *
 * The focus border reads from `theme.palette.secondary.main`, which is darkened in light mode so
 * the ring keeps at least 3:1 contrast against the paper surface.
 *
 * @returns The `MuiTextField` component overrides
 */
export const muiTextField = (): Components<Theme>["MuiTextField"] => ({
  styleOverrides: {
    root: ({ theme }) => ({
      "& .MuiOutlinedInput-root": {
        borderRadius: 12,
        "& fieldset": {
          borderColor: VaporwavePurple,
        },
        "&:hover fieldset": {
          borderColor: VaporwavePink,
        },
        "&.Mui-focused fieldset": {
          borderColor: theme.palette.secondary.main,
        },
      },
    }),
  },
});
