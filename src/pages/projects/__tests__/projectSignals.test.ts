import { describe, expect, it } from "vitest";
import { buildLanguageBreakdown } from "../functions/buildLanguageBreakdown";
import { deriveCategory } from "../functions/deriveCategory";
import { getChipLabels } from "../functions/getChipLabels";
import { getFreshness } from "../functions/getFreshness";
import { getGithubPreviewImage } from "../functions/getGithubPreviewImage";
import { getLanguageColor } from "../functions/getLanguageColor";
import { parseTags } from "../functions/parseTags";
import { projectSlug } from "../functions/projectSlug";
import { splitSearchTerms } from "../functions/splitSearchTerms";

const NOW = Date.UTC(2026, 11, 4);
const DAY = 24 * 60 * 60 * 1000;
/** ISO timestamp this many days before NOW. */
const daysAgo = (days: number) => new Date(NOW - days * DAY).toISOString();

describe("getFreshness", () => {
  it.each([
    [0, "active"],
    [29, "active"],
    [30, "maintained"],
    [364, "maintained"],
    [365, "dormant"],
    [2000, "dormant"],
  ])("buckets %i days ago as %s", (days, level) => {
    expect(getFreshness(daysAgo(days), NOW)?.level).toBe(level);
  });

  it("returns undefined for a missing or unparseable timestamp", () => {
    expect(getFreshness(undefined, NOW)).toBeUndefined();
    expect(getFreshness("not a date", NOW)).toBeUndefined();
  });
});

describe("getLanguageColor", () => {
  it("uses the shared brand colour for a language, ignoring case, and nothing when absent", () => {
    expect(getLanguageColor("TypeScript")).toBe("#3178c6");
    expect(getLanguageColor("rust")).toBe("#dea584");
    expect(getLanguageColor("Brainfuck")).toMatch(/^hsl\(/);
    expect(getLanguageColor(undefined)).toBeUndefined();
  });
});

describe("deriveCategory", () => {
  const base = { title: "x", sources: ["github"] as string[] };
  it.each([
    [{ ...base, title: "awesome-thing", language: "Python" }, "lists"],
    [{ ...base, topics: ["Awesome-List"] }, "lists"],
    [
      { ...base, sources: ["github", "npm"], language: "TypeScript" },
      "packages",
    ],
    [{ ...base, language: "Swift" }, "apps"],
    [{ ...base, language: "TypeScript", homepage: "https://x.dev" }, "web"],
    [{ ...base, language: "Rust" }, "tool"],
    [{ ...base, language: "TypeScript" }, "other"],
    [{ ...base }, "other"],
  ])("derives a category for %o", (project, expected) => {
    expect(deriveCategory(project)).toBe(expected);
  });

  it("lets lists beat packages (first match wins)", () => {
    expect(
      deriveCategory({ ...base, title: "awesome-x", sources: ["npm"] })
    ).toBe("lists");
  });
});

describe("buildLanguageBreakdown", () => {
  it("keeps the top languages, folds the rest and unknowns into Other and breaks ties by name", () => {
    const projects = [
      ...Array(3).fill({ language: "B" }),
      ...Array(3).fill({ language: "A" }),
      { language: "C" },
      { language: "D" },
      {},
    ];
    expect(buildLanguageBreakdown(projects, 2)).toEqual([
      { label: "A", language: "A", count: 3 },
      { label: "B", language: "B", count: 3 },
      { label: "Other", count: 3 },
    ]);
  });

  it("has no Other segment when everything fits", () => {
    expect(buildLanguageBreakdown([{ language: "A" }])).toEqual([
      { label: "A", language: "A", count: 1 },
    ]);
  });
});

describe("getGithubPreviewImage", () => {
  it("builds the social preview URL for a GitHub repository and rejects anything else", () => {
    expect(
      getGithubPreviewImage("https://github.com/Vaporjawn/Thing.git")
    ).toBe("https://opengraph.githubassets.com/1/vaporjawn/thing");
    expect(getGithubPreviewImage("https://gitlab.com/a/b")).toBeUndefined();
    expect(getGithubPreviewImage("https://github.com/a")).toBeUndefined();
    expect(getGithubPreviewImage(undefined)).toBeUndefined();
  });
});

describe("getChipLabels", () => {
  it("prefers technologies, else language then topics, and brings search matches forward", () => {
    expect(getChipLabels({ technologies: ["React"] })).toEqual(["React"]);
    const project = { language: "Go", topics: ["cli", "http"] };
    expect(getChipLabels(project)).toEqual(["Go", "cli", "http"]);
    expect(getChipLabels(project, ["http"])).toEqual(["http", "Go", "cli"]);
  });
});

describe("small helpers", () => {
  it("splits search terms on any whitespace and lowercases them", () => {
    expect(splitSearchTerms("  React   TS\tapp ")).toEqual([
      "react",
      "ts",
      "app",
    ]);
    expect(splitSearchTerms("   ")).toEqual([]);
  });

  it("parses the tag parameter, dropping empties", () => {
    expect(parseTags("a, b,,c")).toEqual(["a", "b", "c"]);
    expect(parseTags(null)).toEqual([]);
  });

  it("slugifies titles and falls back to the id", () => {
    expect(projectSlug({ id: "gh_1", title: "Vaporjawn.github.io" })).toBe(
      "vaporjawngithubio"
    );
    expect(projectSlug({ id: "gh_2", title: "!!!" })).toBe("gh_2");
  });
});
