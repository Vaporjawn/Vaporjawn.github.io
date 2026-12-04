import { render } from "@testing-library/react";
import { ThemeProvider } from "@mui/material";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import createVaporwaveTheme from "../../../theme/theme";
import ErrorPage from "../errorPage";
import ErrorStatusPage from "../errorStatusPage";

const theme = createVaporwaveTheme("dark");

/**
 * Renders the error pages at a router path.
 *
 * @param path - The URL path to start at
 */
export const renderErrorPagesAt = (path: string) =>
  render(
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/error/:code" element={<ErrorStatusPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>
    </HelmetProvider>
  );
