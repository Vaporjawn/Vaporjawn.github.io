import { DarkMode, LightMode, SettingsBrightness } from "@mui/icons-material";
import type { SvgIconComponent } from "@mui/icons-material";
import type { ThemePreference } from "../../../hooks/useThemeMode";

/** The choices offered by the theme menu, in display order. */
export const THEME_MODE_OPTIONS: readonly {
  readonly value: ThemePreference;
  readonly label: string;
  readonly Icon: SvgIconComponent;
}[] = [
  { value: "system", label: "System", Icon: SettingsBrightness },
  { value: "light", label: "Light", Icon: LightMode },
  { value: "dark", label: "Dark", Icon: DarkMode },
];
