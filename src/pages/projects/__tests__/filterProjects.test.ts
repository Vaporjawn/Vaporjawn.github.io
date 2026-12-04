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
  languageFilter: "all",
  tags: [],
  showOnlyDemo: false,
  showOnlyActive: false,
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

  describe("language, tags, demo, activity and multi-term search", () => {
    const now = Date.UTC(2026, 11, 4);
    const fresh = makeProject({
      id: "f",
      title: "Fresh React app",
      language: "TypeScript",
      topics: ["react", "ui"],
      liveUrl: "https://f.dev",
      lastActivityAt: new Date(now - 5 * 86400000).toISOString(),
    });
    const old = makeProject({
      id: "o",
      title: "Old tool",
      language: "Rust",
      topics: ["cli"],
      lastActivityAt: new Date(now - 800 * 86400000).toISOString(),
    });
    const list = [fresh, old];

    it("filters by language case-insensitively", () => {
      expect(
        filterProjects(
          list,
          { ...base, languageFilter: "rust" },
          neverStarred,
          now
        ).map((p) => p.id)
      ).toEqual(["o"]);
    });

    it("requires every selected tag across technologies, topics and language", () => {
      const both = { ...base, tags: ["React", "typescript"] };
      expect(
        filterProjects(list, both, neverStarred, now).map((p) => p.id)
      ).toEqual(["f"]);
      expect(
        filterProjects(
          list,
          { ...base, tags: ["react", "cli"] },
          neverStarred,
          now
        )
      ).toEqual([]);
    });

    it("keeps only projects with a demo or a recent update when asked", () => {
      expect(
        filterProjects(
          list,
          { ...base, showOnlyDemo: true },
          neverStarred,
          now
        ).map((p) => p.id)
      ).toEqual(["f"]);
      expect(
        filterProjects(
          list,
          { ...base, showOnlyActive: true },
          neverStarred,
          now
        ).map((p) => p.id)
      ).toEqual(["f"]);
    });

    it("matches every search term somewhere, not one literal phrase", () => {
      /** Ids of the projects matching a search string. */
      const query = (searchQuery: string) =>
        filterProjects(list, { ...base, searchQuery }, neverStarred, now).map(
          (p) => p.id
        );
      expect(query("react typescript")).toEqual(["f"]);
      expect(query("app react")).toEqual(["f"]);
      expect(query("react rust")).toEqual([]);
    });

    it("treats regex characters in the search literally", () => {
      const withPlus = makeProject({ id: "c", title: "c++ lab" });
      /** How many projects match a search string. */
      const query = (searchQuery: string) =>
        filterProjects([withPlus], { ...base, searchQuery }, neverStarred)
          .length;
      expect(query("c++")).toBe(1);
      expect(query("(")).toBe(0);
      expect(query("[")).toBe(0);
    });
  });
});
