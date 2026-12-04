import { describe, expect, it } from "vitest";
import { sortProjects } from "../functions/sortProjects";
import { makeProject } from "./helpers/makeProject";
import { neverStarred } from "./helpers/neverStarred";

const recentArchived = makeProject({
  id: "arch",
  title: "Alpha-Archived",
  archived: true,
  lastActivityAt: "2026-12-01T00:00:00Z",
});
const olderLive = makeProject({
  id: "live",
  title: "Zed-Live",
  archived: false,
  lastActivityAt: "2025-01-01T00:00:00Z",
});

describe("sortProjects archived handling", () => {
  it("puts archived projects after live ones in the default newest-first order", () => {
    const sorted = sortProjects(
      [recentArchived, olderLive],
      "activity",
      "desc",
      neverStarred
    );
    expect(sorted.map((p) => p.id)).toEqual(["live", "arch"]);
  });

  it("does not move archived projects when sorting by name", () => {
    const sorted = sortProjects(
      [olderLive, recentArchived],
      "name",
      "desc",
      neverStarred
    );
    expect(sorted.map((p) => p.id)).toEqual(["arch", "live"]);
  });
});
