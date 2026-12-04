import { render } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import ProjectsPage from "../../projectsPage";

/**
 * Renders the projects page inside the router and helmet providers it needs.
 *
 * @param url Initial URL, including any query string.
 */
export const renderProjectsPage = (url = "/projects") =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <HelmetProvider>
        <ProjectsPage />
      </HelmetProvider>
    </MemoryRouter>
  );
