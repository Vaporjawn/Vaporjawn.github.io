import type { SxProps, Theme } from "@mui/material/styles";

/**
 * Status chip styling. The warning (In Progress) chip takes the theme's own warning label colour,
 * which is tested at 4.5:1 against warning.main in both modes (a fixed dark label was 3.1:1 on the
 * deeper light-mode warning fill).
 */
export const STATUS_CHIP_SX: SxProps<Theme> = {
  "&.MuiChip-colorWarning": {
    color: (theme) => theme.palette.warning.contrastText,
  },
};
