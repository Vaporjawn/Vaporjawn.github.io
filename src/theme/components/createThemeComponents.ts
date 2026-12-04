import type { Components, Theme } from "@mui/material/styles";
import { muiAlert } from "./muiAlert";
import { muiAppBar } from "./muiAppBar";
import { muiButton } from "./muiButton";
import { muiCard } from "./muiCard";
import { muiChip } from "./muiChip";
import { muiCssBaseline } from "./muiCssBaseline";
import { muiDivider } from "./muiDivider";
import { muiDrawer } from "./muiDrawer";
import { muiIconButton } from "./muiIconButton";
import { muiLink } from "./muiLink";
import { muiOutlinedInput } from "./muiOutlinedInput";
import { muiPaper } from "./muiPaper";
import { muiSkeleton } from "./muiSkeleton";
import { muiTextField } from "./muiTextField";
import { muiTooltip } from "./muiTooltip";
import { muiTypography } from "./muiTypography";

/**
 * Assembles every component override for the vaporwave theme.
 *
 * @param isDark - Whether the dark palette is active
 * @returns The `components` option for `createTheme`
 */
export const createThemeComponents = (isDark: boolean): Components<Theme> => ({
  MuiAlert: muiAlert(),
  MuiAppBar: muiAppBar(isDark),
  MuiButton: muiButton(isDark),
  MuiCard: muiCard(isDark),
  MuiChip: muiChip(),
  MuiCssBaseline: muiCssBaseline(),
  MuiDivider: muiDivider(),
  MuiDrawer: muiDrawer(isDark),
  MuiIconButton: muiIconButton(),
  MuiLink: muiLink(),
  MuiOutlinedInput: muiOutlinedInput(),
  MuiPaper: muiPaper(),
  MuiSkeleton: muiSkeleton(),
  MuiTextField: muiTextField(),
  MuiTooltip: muiTooltip(),
  MuiTypography: muiTypography(isDark),
});
