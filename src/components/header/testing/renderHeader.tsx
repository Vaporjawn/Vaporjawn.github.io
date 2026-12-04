import { render } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import { createVaporwaveTheme } from "../../../theme/theme";
import type { ThemePreference } from "../../../hooks/useThemeMode";
import Header from "../header";
import LocationProbe from "./LocationProbe";

/**
 * Renders the header inside a router and the site theme, at the given path.
 *
 * @param path - The route to start on
 * @param themePreference - The theme preference to show as current
 * @returns The testing-library result plus the mock that receives theme changes
 */
export const renderHeader = (
  path: string,
  themePreference: ThemePreference = "system"
) => {
  const onThemePreferenceChange = vi.fn();
  const result = render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider theme={createVaporwaveTheme("light")}>
        <Header
          themePreference={themePreference}
          onThemePreferenceChange={onThemePreferenceChange}
        />
        <LocationProbe />
      </ThemeProvider>
    </MemoryRouter>
  );
  return { ...result, onThemePreferenceChange };
};
