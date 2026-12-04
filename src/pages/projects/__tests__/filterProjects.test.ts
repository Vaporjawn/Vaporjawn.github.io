import { describe, expect, it } from "vitest";
import { filterProjects } from "../functions/filterProjects";
import { sortProjects } from "../functions/sortProjects";
import type { ProjectFilters } from "../types/ProjectFilters";
import { makeProject } from "./helpers/makeProject";
import { neverStarred } from "./helpers/neverStarred";

const base: ProjectFilters = {
  searchQuery: "",
  statusFilter: "all",
  categoryFilter: "all",
  showOnlyNpm: false,
  showOnlyFeatured: false,
  showOnlyDevpost: false,
  sortBy: "activity",
  sortOrder: "desc",
};

const portfolio = makeProject({
  id: "a",
  title: "Alpha",
  status: "completed",
  category: "web",
  sources: ["portfolio"],
});
const githubOnly = makeProject({
  id: "b",
  title: "Beta",
  language: "Rust",
  topics: ["cli"],
  sources: ["github"],
});

describe("filterProjects", () => {
  it("hides projects with no status when a status is selected (GitHub-only repos no longer slip through)", () => {
    const result = filterProjects(
      [portfolio, githubOnly],
      { ...base, statusFilter: "completed" },
      neverStarred
    );
    expect(result.map((p) => p.id)).toEqual(["a"]);
  });

  it("hides projects with no category when a category is selected", () => {
    const result = filterProjects(
      [portfolio, githubOnly],
      { ...base, categoryFilter: "web" },
      neverStarred
    );
    expect(result.map((p) => p.id)).toEqual(["a"]);
  });

  it("returns everything when no filter is active", () => {
    expect(
      filterProjects([portfolio, githubOnly], base, neverStarred)
    ).toHaveLength(2);
  });

  it("matches the search text against language and topics", () => {
    expect(
      filterProjects(
        [portfolio, githubOnly],
        { ...base, searchQuery: "rust" },
        neverStarred
      ).map((p) => p.id)
    ).toEqual(["b"]);
    expect(
      filterProjects(
        [portfolio, githubOnly],
        { ...base, searchQuery: "CLI" },
        neverStarred
      ).map((p) => p.id)
    ).toEqual(["b"]);
  });

  it("applies the featured filter through the override-aware resolver", () => {
    const result = filterProjects(
      [portfolio, githubOnly],
      { ...base, showOnlyFeatured: true },
      (id) => id === "b"
    );
    expect(result.map((p) => p.id)).toEqual(["b"]);
  });
});

describe("sortProjects", () => {
  it("does not mutate its input and breaks ties by title", () => {
    const list = [
      makeProject({ id: "z", title: "Zed" }),
      makeProject({ id: "y", title: "Yak" }),
    ];
    const sorted = sortProjects(list, "stars", "desc", neverStarred);
    expect(sorted.map((p) => p.title)).toEqual(["Yak", "Zed"]);
    expect(list.map((p) => p.title)).toEqual(["Zed", "Yak"]);
  });
});
