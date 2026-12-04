import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";
import createVaporwaveTheme from "../../../theme/theme";
import ProjectCard from "../components/ProjectCard";
import type { UnifiedProject } from "../types/UnifiedProject";

vi.mock("../../../hooks/useUrlReachable", () => ({
  useUrlReachable: () => true,
}));

const githubOnly: UnifiedProject = {
  id: "gh_1",
  title: "awesome-thing",
  description: "GitHub repository",
  sources: ["github"],
  github: { url: "https://github.com/vaporjawn/awesome-thing" },
  language: "Go",
  topics: ["cli", "tools"],
  stars: 3,
  lastActivityAt: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
};

/** Renders a card inside the app theme. */
const renderCard = (project: UnifiedProject, canToggle = false) =>
  render(
    <ThemeProvider theme={createVaporwaveTheme("dark")}>
      <ProjectCard
        project={project}
        index={0}
        featured={false}
        canToggleFeatured={canToggle}
        onToggleFeatured={() => undefined}
      />
    </ThemeProvider>
  );

describe("ProjectCard", () => {
  it("links the title to the GitHub URL when the project has no live site", () => {
    renderCard(githubOnly);
    const link = screen.getByRole("link", { name: "awesome-thing" });
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/vaporjawn/awesome-thing"
    );
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("prefers the live site for the title link", () => {
    renderCard({
      ...githubOnly,
      liveUrl: "https://vaporjawn.dev/awesome-thing/",
    });
    expect(screen.getByRole("link", { name: "awesome-thing" })).toHaveAttribute(
      "href",
      "https://vaporjawn.dev/awesome-thing/"
    );
  });

  it("shows the language and topics as chips and the last-updated caption", () => {
    renderCard(githubOnly);
    expect(screen.getByText("Go")).toBeInTheDocument();
    expect(screen.getByText("cli")).toBeInTheDocument();
    expect(screen.getByText(/Updated 3 days ago/)).toBeInTheDocument();
  });

  it("renders the placeholder description as muted 'No description yet' copy", () => {
    renderCard(githubOnly);
    expect(screen.getByText("No description yet")).toBeInTheDocument();
    expect(screen.queryByText("GitHub repository")).not.toBeInTheDocument();
  });

  it("only offers the pin toggle when featured status can be changed", () => {
    const { unmount } = renderCard(githubOnly, false);
    expect(
      screen.queryByRole("button", { name: /feature awesome-thing/i })
    ).not.toBeInTheDocument();
    unmount();
    renderCard(githubOnly, true);
    expect(
      screen.getByRole("button", { name: /feature awesome-thing/i })
    ).toHaveAttribute("aria-pressed", "false");
  });
});
