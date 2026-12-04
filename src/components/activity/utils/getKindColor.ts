import type { Theme } from "@mui/material";
import type { KindMeta } from "../types";

/**
 * Resolves a kind's palette color name to a concrete theme color, so icons and chips follow light and dark mode. "default" maps to secondary text.
 *
 * @param theme - Active MUI theme
 * @param color - Palette color name from the kind metadata
 * @returns A CSS color string
 */
export const getKindColor = (theme: Theme, color: KindMeta["color"]): string =>
  color === "default" ? theme.palette.text.secondary : theme.palette[color].main;
