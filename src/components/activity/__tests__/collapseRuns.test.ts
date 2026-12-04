import { describe, expect, it } from "vitest";
import { collapseRuns } from "../utils";
import { localIso } from "./localIso";
import { makeEvent } from "./makeEvent";

describe("collapseRuns", () => {
  it("keeps a lone event as a single item", () => {
    const items = collapseRuns([makeEvent({ id: "a" })]);
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ type: "single", id: "a" });
  });

  it("collapses same-day, same-kind, same-repo events into one group in first-seen order", () => {
    const items = collapseRuns([
      makeEvent({ id: "p1", createdAt: localIso(2026, 11, 24, 12) }),
      makeEvent({ id: "i1", kind: "issue-open", createdAt: localIso(2026, 11, 24, 11) }),
      makeEvent({ id: "p2", createdAt: localIso(2026, 11, 24, 10) }),
    ]);
    expect(items.map((i) => i.type)).toEqual(["group", "single"]);
    const [group] = items;
    expect(group.type === "group" && group.events.map((e) => e.id)).toEqual(["p1", "p2"]);
  });

  it("does not collapse across days or across repositories", () => {
    const items = collapseRuns([
      makeEvent({ id: "a", createdAt: localIso(2026, 11, 24) }),
      makeEvent({ id: "b", createdAt: localIso(2026, 11, 23) }),
      makeEvent({ id: "c", createdAt: localIso(2026, 11, 24), repo: "Vaporjawn/other" }),
    ]);
    expect(items.every((i) => i.type === "single")).toBe(true);
  });

  it("collapses stars across different repositories", () => {
    const items = collapseRuns([
      makeEvent({ id: "s1", kind: "star", repo: "a/one" }),
      makeEvent({ id: "s2", kind: "star", repo: "b/two" }),
      makeEvent({ id: "s3", kind: "star", repo: "c/three" }),
    ]);
    expect(items).toHaveLength(1);
    expect(items[0].type === "group" && items[0].repo).toBeUndefined();
    expect(items[0].type === "group" && items[0].events).toHaveLength(3);
  });
});
