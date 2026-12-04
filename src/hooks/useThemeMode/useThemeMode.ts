import { useCallback, useEffect, useState } from "react";
import { DARK_SCHEME_QUERY } from "./DARK_SCHEME_QUERY";
import { readStoredThemePreference } from "./readStoredThemePreference";
import { readSystemPrefersDark } from "./readSystemPrefersDark";
import { THEME_STORAGE_KEY } from "./THEME_STORAGE_KEY";
import type { ThemePreference } from "./ThemePreference";

/**
 * Owns the site's colour mode. The visitor's choice (system, light or dark) is saved, not the resolved value, and
 * while the choice is "system" the mode follows the operating system live.
 *
 * @returns The saved preference, the mode actually in effect, and a setter that saves a new preference
 */
export const useThemeMode = () => {
  const [preference, setPreferenceState] = useState<ThemePreference>(
    readStoredThemePreference
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(
    readSystemPrefersDark
  );

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const query = window.matchMedia(DARK_SCHEME_QUERY);
    /**
     * Records the operating system's new colour scheme.
     *
     * @param event - The media query change event
     */
    const handleChange = (event: MediaQueryListEvent) =>
      setSystemPrefersDark(event.matches);
    setSystemPrefersDark(query.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts only for this visit.
    }
  }, []);

  const resolvedMode: "light" | "dark" =
    preference === "system"
      ? systemPrefersDark
        ? "dark"
        : "light"
      : preference;

  return { preference, resolvedMode, setPreference };
};
