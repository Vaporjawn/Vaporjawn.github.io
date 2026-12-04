import { render } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import createVaporwaveTheme from "../../../../theme/theme";
import ProjectsPage from "../../projectsPage";

/**
 * Renders the projects page inside the theme, router and helmet providers it needs.
 *
 * @param url Initial URL, including any query string.
 */
export const renderProjectsPage = (url = "/projects") =>
  render(
    <ThemeProvider theme={createVaporwaveTheme("dark")}>
      <MemoryRouter initialEntries={[url]}>
        <HelmetProvider>
          <ProjectsPage />
        </HelmetProvider>
      </MemoryRouter>
    </ThemeProvider>
  );
