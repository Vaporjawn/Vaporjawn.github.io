import { describe, expect, it } from "vitest";
import {
  buildFilterParams,
  countKinds,
  filterEvents,
  getDefaultVisibleKinds,
  isFiltersActive,
  parseActivityFilters,
  toggleKind,
} from "../utils";
import type { ActivityFilters } from "../types";
import { makeEvent } from "./makeEvent";

const DEFAULT: ActivityFilters = { kinds: null, source: "all", repo: "", query: "" };

describe("activity filters", () => {
  const events = [
    makeEvent({ id: "1", kind: "pr-merge", message: "Merged PR #1", repo: "Vaporjawn/site" }),
    makeEvent({ id: "2", kind: "star", message: "Starred a/b", repo: "a/b" }),
    makeEvent({ id: "3", kind: "npm-publish", source: "npm", message: "pkg v1 published", repo: "pkg" }),
    makeEvent({ id: "4", kind: "issue-close", message: "Closed issue #9", repo: "Vaporjawn/site" }),
  ];

  it("defaults show signal and hide stars and closes", () => {
    const defaults = getDefaultVisibleKinds();
    expect(defaults).toContain("release");
    expect(defaults).not.toContain("star");
    expect(filterEvents(events, DEFAULT).map((e) => e.id)).toEqual(["1", "3"]);
  });

  it("an explicit kind set reveals hidden kinds", () => {
    const result = filterEvents(events, { ...DEFAULT, kinds: ["star", "pr-merge"] });
    expect(result.map((e) => e.id)).toEqual(["1", "2"]);
  });

  it("filters by source, repository and search text", () => {
    const all = { ...DEFAULT, kinds: ["pr-merge", "star", "npm-publish", "issue-close"] as ActivityFilters["kinds"] };
    expect(filterEvents(events, { ...all, source: "npm" }).map((e) => e.id)).toEqual(["3"]);
    expect(filterEvents(events, { ...all, repo: "Vaporjawn/site" }).map((e) => e.id)).toEqual(["1", "4"]);
    expect(filterEvents(events, { ...all, query: "  starred " }).map((e) => e.id)).toEqual(["2"]);
    expect(filterEvents(events, { ...all, query: "nothing like this" })).toEqual([]);
  });

  it("countKinds ignores the kind filter but respects the others", () => {
    expect(countKinds(events, DEFAULT)).toMatchObject({ "pr-merge": 1, star: 1, "npm-publish": 1, "issue-close": 1 });
    expect(countKinds(events, { ...DEFAULT, source: "npm" })).toEqual({ "npm-publish": 1 });
  });

  it("parses the URL, ignoring unknown kinds and sources", () => {
    const parsed = parseActivityFilters(new URLSearchParams("kinds=star,bogus,release&src=npm&repo=a/b&q=hi"));
    expect(parsed).toEqual({ kinds: ["star", "release"], source: "npm", repo: "a/b", query: "hi" });
    expect(parseActivityFilters(new URLSearchParams("kinds=bogus&src=elsewhere"))).toEqual(DEFAULT);
    expect(parseActivityFilters(new URLSearchParams(""))).toEqual(DEFAULT);
  });

  it("round-trips through the URL and leaves defaults out", () => {
    expect(buildFilterParams(DEFAULT).toString()).toBe("");
    expect(buildFilterParams({ ...DEFAULT, kinds: getDefaultVisibleKinds() }).toString()).toBe("");
    const filters: ActivityFilters = { kinds: ["star", "release"], source: "GitHub", repo: "a/b", query: "x y" };
    expect(parseActivityFilters(buildFilterParams(filters))).toEqual(filters);
  });

  it("toggleKind adds, removes, returns to default and never empties the feed", () => {
    const withStar = toggleKind(DEFAULT, "star");
    expect(withStar.kinds).toContain("star");
    expect(toggleKind(withStar, "star").kinds).toBeNull();
    let only: ActivityFilters = { ...DEFAULT, kinds: ["release"] };
    only = toggleKind(only, "release");
    expect(only.kinds).toEqual(["release"]);
  });

  it("isFiltersActive is false only for the default view", () => {
    expect(isFiltersActive(DEFAULT)).toBe(false);
    expect(isFiltersActive({ ...DEFAULT, query: "  " })).toBe(false);
    expect(isFiltersActive({ ...DEFAULT, repo: "a/b" })).toBe(true);
    expect(isFiltersActive({ ...DEFAULT, kinds: ["star"] })).toBe(true);
  });
});
