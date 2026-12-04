import type { Components, Theme } from "@mui/material/styles";
import { VaporwavePink, VaporwavePurple } from "../../colors";

/**
 * Outlined input borders for standalone `Select` and `OutlinedInput` usage.
 *
 * `MuiTextField` styles the border only for inputs rendered inside a TextField; a standalone
 * Select is a bare OutlinedInput and previously kept the stock grey border.
 *
 * @returns The `MuiOutlinedInput` component overrides
 */
export const muiOutlinedInput = (): Components<Theme>["MuiOutlinedInput"] => ({
  styleOverrides: {
    root: ({ theme }) => ({
      borderRadius: 12,
      "& .MuiOutlinedInput-notchedOutline": {
        borderColor: VaporwavePurple,
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: VaporwavePink,
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.secondary.main,
      },
      "&.Mui-error .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.error.main,
      },
    }),
  },
});
