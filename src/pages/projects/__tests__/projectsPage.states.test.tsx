import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { makeRepo } from "./helpers/makeRepo";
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
  useProjects: () => ({ projects: [] }),
}));
vi.mock("../../../hooks/useGithubRepos", () => ({ useGithubRepos: vi.fn() }));

import { useGithubRepos } from "../../../hooks/useGithubRepos";

describe("ProjectsPage states", () => {
  beforeEach(() => {
    (useGithubRepos as ReturnType<typeof vi.fn>).mockReset();
  });

  it("shows skeleton placeholders while the first load is in flight", () => {
    mockGithubRepos({ loading: true });
    const { container } = renderProjectsPage();
    expect(
      container.querySelectorAll(".MuiSkeleton-root").length
    ).toBeGreaterThan(0);
    expect(screen.queryByText(/no projects found/i)).not.toBeInTheDocument();
  });

  it("shows a retry alert instead of the empty state when GitHub fails with no data", () => {
    const refresh = vi.fn();
    mockGithubRepos({ error: "rate limited", refresh });
    renderProjectsPage();
    expect(
      screen.getByText(/live github data could not be loaded/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/no projects found/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(refresh).toHaveBeenCalled();
  });

  it("reports the result count and Clear all resets an active search", () => {
    mockGithubRepos({ repos: [makeRepo(1, "alpha"), makeRepo(2, "beta")] });
    renderProjectsPage("/projects?q=alpha");
    expect(screen.getByText(/showing 1 of 2 projects/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /clear all/i }));
    expect(screen.getByText(/showing 2 of 2 projects/i)).toBeInTheDocument();
  });

  it("shows the empty state with a Clear filters button when nothing matches", () => {
    mockGithubRepos({ repos: [makeRepo(1, "alpha")] });
    renderProjectsPage("/projects?q=zzzz");
    expect(screen.getByText(/no projects found/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /clear filters/i }));
    expect(screen.getByText(/showing 1 of 1 projects/i)).toBeInTheDocument();
  });

  it("keeps filter chips pressed state and label stable", () => {
    mockGithubRepos({ repos: [makeRepo(1, "alpha")] });
    renderProjectsPage();
    const chip = screen.getByRole("button", { name: /^npm packages \(0\)$/i });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(chip);
    expect(
      screen.getByRole("button", { name: /^npm packages \(0\)$/i })
    ).toHaveAttribute("aria-pressed", "true");
  });
});
