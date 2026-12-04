import { describe, expect, it } from "vitest";
import { summarizeActivity } from "../utils";
import { localIso } from "./localIso";
import { makeEvent } from "./makeEvent";

describe("summarizeActivity", () => {
  const events = [
    makeEvent({ id: "1", kind: "pr-merge", repo: "a/x", createdAt: localIso(2026, 12, 3) }),
    makeEvent({ id: "2", kind: "push", repo: "b/y", createdAt: localIso(2026, 11, 25) }),
    makeEvent({ id: "3", kind: "npm-publish", source: "npm", repo: "pkg", createdAt: localIso(2026, 12, 1) }),
  ];

  it("counts events, repos, merged PRs and downloads", () => {
    const s = summarizeActivity({
      events,
      packages: [{ weeklyDownloads: 60 }, { weeklyDownloads: 40 }, {}],
      githubFailed: false,
      npmFailed: false,
    });
    expect(s).toMatchObject({ eventCount: 3, repoCount: 2, packageCount: 3, weeklyDownloads: 100, prsMerged: 1 });
    expect(s.lastActivityAt).toBe(localIso(2026, 12, 3));
    expect(s.windowSince).toBe(localIso(2026, 11, 25));
  });

  it("reports null, not zero, for a source that failed with no data", () => {
    const s = summarizeActivity({ events: [], packages: [], githubFailed: true, npmFailed: true });
    expect(s.eventCount).toBeNull();
    expect(s.repoCount).toBeNull();
    expect(s.packageCount).toBeNull();
    expect(s.prsMerged).toBeNull();
    expect(s.lastActivityAt).toBeNull();
  });

  it("keeps real zeros when a source worked but was empty, and ignores unparseable dates", () => {
    const s = summarizeActivity({
      events: [makeEvent({ id: "x", createdAt: "not a date" })],
      packages: [],
      githubFailed: false,
      npmFailed: false,
    });
    expect(s.packageCount).toBe(0);
    expect(s.weeklyDownloads).toBeNull();
    expect(s.lastActivityAt).toBeNull();
  });
});
