import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { cardCount } from "./helpers/cardCount";
import { makeRepo } from "./helpers/makeRepo";
import { manyRepos } from "./helpers/manyRepos";
import { mockGithubRepos } from "./helpers/mockGithubRepos";
import { renderProjectsPage } from "./helpers/renderProjectsPage";

vi.mock("../../../hooks/useUrlReachable", () => ({
  useUrlReachable: () => true,
}));
vi.mock("../../../hooks/useNpmPackages", () => ({
  useNpmPackages: () => ({
    packages: [],
    loading: false,
    error: null,
    refresh: vi.fn(),
  }),
}));
vi.mock("../../../hooks/useDevpostProjects", () => ({
  useDevpostProjects: () => ({
    projects: [],
    loading: false,
    error: null,
    lastUpdated: null,
    refresh: vi.fn(),
  }),
}));
vi.mock("../../../hooks/usePortfolioData", () => ({
  useProjects: () => ({
    projects: [
      {
        id: "pf-alpha",
        title: "Alpha Portfolio",
        description: "A featured portfolio project",
        longDescription: "The long write-up of alpha",
        image: "",
        technologies: ["React"],
        featured: true,
        status: "completed",
        category: "web",
      },
      {
        id: "pf-beta",
        title: "Beta Portfolio",
        description: "Another one",
        longDescription: "",
        image: "",
        technologies: ["Vue"],
        featured: false,
        status: "in-progress",
        category: "tool",
      },
    ],
  }),
}));
vi.mock("../../../hooks/useGithubRepos", () => ({ useGithubRepos: vi.fn() }));

import { useGithubRepos } from "../../../hooks/useGithubRepos";

describe("ProjectsPage overhaul", () => {
  beforeEach(() => {
    window.localStorage.clear();
    (useGithubRepos as ReturnType<typeof vi.fn>).mockReset();
  });

  it("shows a Featured spotlight row while browsing and hides it once anything is filtered", () => {
    mockGithubRepos({ repos: manyRepos(3) });
    renderProjectsPage();
    expect(
      screen.getByRole("heading", { level: 2, name: "Featured" })
    ).toBeInTheDocument();
    expect(screen.getByText("The long write-up of alpha")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^npm packages/i }));
    expect(
      screen.queryByRole("heading", { level: 2, name: "Featured" })
    ).not.toBeInTheDocument();
  });

  it("renders the first 24 cards, loads the rest on Show more, and starts over when the sort changes", async () => {
    mockGithubRepos({ repos: manyRepos(30) });
    renderProjectsPage("/projects?q=repo");
    expect(cardCount()).toBe(24);
    expect(
      screen.getByText(/showing 30 of 32 projects, 24 loaded/i)
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: /show more \(6 left\)/i })
    );
    expect(cardCount()).toBe(30);
    fireEvent.click(screen.getByRole("button", { name: /most starred/i }));
    // The six cards beyond the first page fade out before leaving the document.
    await waitFor(() => expect(cardCount()).toBe(24));
  });

  it("tucks curated lists into a collapsed Collections group and keeps them inline when filtering to them", () => {
    const repos = [
      {
        ...makeRepo(1, "awesome-apis"),
        language: "Python",
        topics: ["awesome-list"],
      },
      {
        ...makeRepo(2, "awesome-tools"),
        language: "Python",
        topics: ["awesome-list"],
      },
      { ...makeRepo(3, "plain-app"), language: "TypeScript" },
    ];
    mockGithubRepos({ repos });
    const { unmount } = renderProjectsPage();
    const header = screen.getByRole("button", { name: /collections \(2\)/i });
    expect(screen.queryByText("awesome-apis")).not.toBeInTheDocument();
    fireEvent.click(header);
    expect(screen.getByText("awesome-apis")).toBeInTheDocument();
    unmount();
    renderProjectsPage("/projects?category=lists");
    expect(
      screen.queryByRole("button", { name: /collections/i })
    ).not.toBeInTheDocument();
    expect(screen.getByText("awesome-apis")).toBeInTheDocument();
  });

  it("filters by language from the summary bar and shows a removable chip", () => {
    mockGithubRepos({ repos: manyRepos(3) });
    renderProjectsPage();
    fireEvent.click(
      screen.getByRole("button", { name: /TypeScript: 3 projects/i })
    );
    expect(screen.getByText("Language: TypeScript")).toBeInTheDocument();
    expect(screen.getByText(/showing 3 of 5 projects/i)).toBeInTheDocument();
  });

  it("filters by a clicked tag chip and shows an empty state for a tag nothing has", () => {
    mockGithubRepos({ repos: manyRepos(3) });
    const { unmount } = renderProjectsPage("/projects?q=repo");
    fireEvent.click(screen.getAllByRole("button", { name: "react" })[0]);
    expect(screen.getByText("Tag: react")).toBeInTheDocument();
    unmount();
    renderProjectsPage("/projects?tag=nonexistent");
    expect(screen.getByText(/no projects found/i)).toBeInTheDocument();
  });

  it("opens the detail drawer from the project parameter and steps through the filtered list", async () => {
    mockGithubRepos({ repos: manyRepos(3) });
    renderProjectsPage("/projects?q=repo&project=repo-01");
    const dialog = screen.getByRole("dialog", { name: "repo-01" });
    expect(
      within(dialog).getByRole("button", { name: "Previous project" })
    ).toBeDisabled();
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Next project" })
    );
    expect(screen.getByRole("dialog", { name: "repo-02" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close details" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    );
  });

  it("opens the drawer from a card's Details button", () => {
    mockGithubRepos({ repos: manyRepos(2) });
    renderProjectsPage("/projects?q=repo");
    fireEvent.click(screen.getByRole("button", { name: "Details: repo-01" }));
    expect(screen.getByRole("dialog", { name: "repo-01" })).toBeInTheDocument();
  });

  it("renders the compact view as one-line rows", () => {
    mockGithubRepos({ repos: manyRepos(3) });
    renderProjectsPage("/projects?view=compact&q=repo");
    const rows = within(
      screen.getByRole("list", { name: "Projects" })
    ).getAllByRole("listitem");
    expect(rows).toHaveLength(3);
  });

  it("focuses the search box when / is pressed and clears it on Escape", () => {
    mockGithubRepos({ repos: manyRepos(2) });
    renderProjectsPage();
    fireEvent.keyDown(document.body, { key: "/" });
    const search = screen.getByRole("textbox", { name: /search projects/i });
    expect(search).toHaveFocus();
    fireEvent.change(search, { target: { value: "abc" } });
    fireEvent.keyDown(search, { key: "Escape" });
    expect(search).toHaveValue("");
    expect(search).not.toHaveFocus();
  });

  it("hides the Devpost chip when there are none and puts secondary filters behind a Filters button", () => {
    mockGithubRepos({ repos: manyRepos(2) });
    renderProjectsPage();
    expect(
      screen.queryByRole("button", { name: /devpost/i })
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /filters/i }));
    expect(
      screen.getByRole("combobox", { name: /language/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: /status/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Has demo" })).toHaveAttribute(
      "aria-pressed",
      "false"
    );
  });

  it("combines sort key and direction into one select", () => {
    mockGithubRepos({ repos: manyRepos(2) });
    renderProjectsPage("/projects?sort=name&order=asc");
    expect(
      screen.getByRole("combobox", { name: /sort by/i })
    ).toHaveTextContent("Name A to Z");
    expect(
      screen.queryByRole("button", { name: "Descending" })
    ).not.toBeInTheDocument();
  });
});
