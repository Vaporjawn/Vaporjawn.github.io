import type { SxProps, Theme } from "@mui/material/styles";

/**
 * Status chip styling. The warning (In Progress) chip is white on orange by
 * default, only about 3:1, so it takes dark text instead (about 7:1).
 */
export const STATUS_CHIP_SX: SxProps<Theme> = {
  "&.MuiChip-colorWarning": { color: "rgba(0, 0, 0, 0.87)" },
};
