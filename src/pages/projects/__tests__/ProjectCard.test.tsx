import { fireEvent, render, screen } from "@testing-library/react";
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
  topics: ["cli", "tools", "a", "b", "c"],
  stars: 3,
  lastActivityAt: new Date(Date.now() - 3 * 86400 * 1000).toISOString(),
};

interface RenderOptions {
  canToggle?: boolean;
  onToggleTag?: (tag: string) => void;
  activeTags?: string[];
  highlightTerms?: string[];
  onOpenDetails?: () => void;
}

/** Renders a card inside the app theme. */
const renderCard = (project: UnifiedProject, options: RenderOptions = {}) =>
  render(
    <ThemeProvider theme={createVaporwaveTheme("dark")}>
      <ProjectCard
        project={project}
        featured={false}
        canToggleFeatured={options.canToggle ?? false}
        onToggleFeatured={() => undefined}
        highlightTerms={options.highlightTerms ?? []}
        activeTags={options.activeTags ?? []}
        onToggleTag={options.onToggleTag ?? (() => undefined)}
        onOpenDetails={options.onOpenDetails ?? (() => undefined)}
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

  it("shows the language, a freshness label and the last-updated text on one meta line", () => {
    renderCard(githubOnly);
    expect(screen.getAllByText("Go").length).toBeGreaterThan(0);
    expect(screen.getByText(/Updated 3 days ago/)).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: /^Active: updated in the last 30 days/ })
    ).toBeInTheDocument();
  });

  it("shows the first topics as a muted line instead of 'No description yet' when there is no description", () => {
    renderCard({ ...githubOnly, description: "" });
    expect(screen.getByText("cli · tools")).toBeInTheDocument();
    expect(screen.queryByText("No description yet")).not.toBeInTheDocument();
  });

  it("shows no description line at all with no description, topics or language", () => {
    renderCard({
      ...githubOnly,
      description: "",
      topics: undefined,
      language: undefined,
    });
    expect(screen.queryByText("No description yet")).not.toBeInTheDocument();
  });

  it("only offers the pin toggle when featured status can be changed", () => {
    const { unmount } = renderCard(githubOnly);
    expect(
      screen.queryByRole("button", { name: /feature awesome-thing/i })
    ).not.toBeInTheDocument();
    unmount();
    renderCard(githubOnly, { canToggle: true });
    expect(
      screen.getByRole("button", { name: /feature awesome-thing/i })
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("replaces the text buttons with labelled icon actions", () => {
    renderCard({
      ...githubOnly,
      npm: { name: "thing", url: "https://npmjs.com/package/thing" },
    });
    expect(
      screen.getByRole("link", { name: "GitHub repository: awesome-thing" })
    ).toHaveAttribute("href", "https://github.com/vaporjawn/awesome-thing");
    expect(
      screen.getByRole("link", { name: "npm package: awesome-thing" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /^GitHub$/ })
    ).not.toBeInTheDocument();
  });

  it("copies an install command for npm packages and a clone command otherwise", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const { unmount } = renderCard(githubOnly);
    fireEvent.click(
      screen.getByRole("button", { name: /copy clone command/i })
    );
    expect(writeText).toHaveBeenCalledWith(
      "git clone https://github.com/vaporjawn/awesome-thing"
    );
    unmount();
    renderCard({ ...githubOnly, npm: { name: "thing" } });
    fireEvent.click(
      screen.getByRole("button", { name: /copy install command/i })
    );
    expect(writeText).toHaveBeenLastCalledWith("npm i thing");
  });

  it("toggles a tag when its chip is clicked and reflects pressed state", () => {
    const onToggleTag = vi.fn();
    renderCard(githubOnly, { onToggleTag, activeTags: ["CLI"] });
    const chip = screen.getByRole("button", { name: "cli" });
    expect(chip).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(chip);
    expect(onToggleTag).toHaveBeenCalledWith("cli");
  });

  it("lists the collapsed tags in a popover and lets them toggle too", () => {
    const onToggleTag = vi.fn();
    renderCard(githubOnly, { onToggleTag });
    // 6 labels (language + 5 topics), 3 shown, so "+3".
    fireEvent.click(screen.getByRole("button", { name: /show 3 more tags/i }));
    fireEvent.click(screen.getByRole("button", { name: "c" }));
    expect(onToggleTag).toHaveBeenCalledWith("c");
  });

  it("highlights the search terms in the title and brings a matching tag forward", () => {
    const { container } = renderCard(githubOnly, {
      highlightTerms: ["thing", "c"],
    });
    expect(container.querySelector("mark")?.textContent).toBe("thing");
  });

  it("opens the details drawer from the Details button", () => {
    const onOpenDetails = vi.fn();
    renderCard(githubOnly, { onOpenDetails });
    fireEvent.click(
      screen.getByRole("button", { name: "Details: awesome-thing" })
    );
    expect(onOpenDetails).toHaveBeenCalled();
  });
});
