import { trackEvent } from "./trackEvent";

/**
 * Records a switch between light and dark mode.
 *
 * @param theme - The theme the visitor switched to
 */
export const trackThemeToggle = (theme: "light" | "dark"): void => {
  trackEvent({
    action: "toggle_theme",
    category: "UI",
    label: theme,
  });
};
