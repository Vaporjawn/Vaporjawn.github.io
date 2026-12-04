import type { ThemePreference } from "./ThemePreference";
import { THEME_STORAGE_KEY } from "./THEME_STORAGE_KEY";

/**
 * Reads the saved theme preference. Older versions of the site saved "light" or "dark", which stay valid as an
 * explicit choice; a missing, unreadable or unrecognised value means "system".
 *
 * @returns The saved preference, or "system"
 */
export const readStoredThemePreference = (): ThemePreference => {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
};
