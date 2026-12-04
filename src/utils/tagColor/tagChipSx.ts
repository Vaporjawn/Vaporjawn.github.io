import type { Theme } from "@mui/material";

/**
 * Outlined-chip styling for a label colour: the border and tint carry the pure colour while the
 * text is the colour mixed toward the theme's text colour, so it stays readable in light and dark.
 *
 * @param color The label colour from `getTagColor`.
 * @param pressed Whether the chip is an applied filter (stronger tint, thicker border, bold text).
 */
export const tagChipSx =
  (color: string, pressed = false) =>
  (theme: Theme) => ({
    fontSize: "0.7rem",
    fontWeight: pressed ? 700 : 500,
    color: `color-mix(in srgb, ${color} ${theme.palette.mode === "light" ? 40 : 68}%, ${theme.palette.text.primary})`,
    borderColor: `color-mix(in srgb, ${color} 70%, transparent)`,
    backgroundColor: `color-mix(in srgb, ${color} ${pressed ? 34 : 12}%, transparent)`,
    "&:hover": {
      backgroundColor: `color-mix(in srgb, ${color} 26%, transparent)`,
    },
    ...(pressed && { borderWidth: 2 }),
    // Pressable chips are 24 px tall by default, too small for a finger; the real size grows on
    // touch-sized screens (a pseudo-element hit area would overlap the neighbouring chips).
    [theme.breakpoints.down("md")]: {
      "&.MuiChip-clickable": { height: 32, minWidth: 44 },
    },
  });
