import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { addDays, collapseRuns, describeGroup, formatDayLabel, groupItemsByDay, toDateKey } from "../utils";
import { localIso } from "./localIso";
import { makeEvent } from "./makeEvent";

describe("day helpers", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 4, 15, 0)); // Fri 4 Dec 2026, local
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("toDateKey uses the local calendar day", () => {
    expect(toDateKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });

  it("addDays crosses month and year boundaries without drift", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
    expect(addDays("2026-10-25", 1)).toBe("2026-10-26");
  });

  it("formatDayLabel says Today, Yesterday, then a short date", () => {
    expect(formatDayLabel("2026-12-04")).toBe("Today");
    expect(formatDayLabel("2026-12-03")).toBe("Yesterday");
    expect(formatDayLabel("2026-11-24")).toMatch(/Tue.*24.*Nov/);
    expect(formatDayLabel("2026-11-24")).not.toMatch(/2026/);
    expect(formatDayLabel("2025-03-02")).toMatch(/2025/);
  });

  it("groupItemsByDay splits items into local days, newest first", () => {
    const items = collapseRuns([
      makeEvent({ id: "a", createdAt: localIso(2026, 12, 4, 9), kind: "release" }),
      makeEvent({ id: "b", createdAt: localIso(2026, 12, 3, 22), kind: "release" }),
      makeEvent({ id: "c", createdAt: localIso(2026, 12, 3, 8), kind: "pr-merge" }),
    ]);
    const days = groupItemsByDay(items);
    expect(days.map((d) => d.day)).toEqual(["2026-12-04", "2026-12-03"]);
    expect(days[1].items).toHaveLength(2);
  });

  it("describeGroup words common groups", () => {
    const [stars] = collapseRuns([
      makeEvent({ kind: "star", repo: "a/x" }),
      makeEvent({ kind: "star", repo: "b/y" }),
    ]);
    const [pushes] = collapseRuns([makeEvent(), makeEvent(), makeEvent()]);
    expect(stars.type === "group" && describeGroup(stars)).toBe("Starred 2 repositories");
    expect(pushes.type === "group" && describeGroup(pushes)).toBe("3 pushes to Vaporjawn/site");
  });
});
