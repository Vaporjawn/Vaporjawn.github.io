import { describe, expect, it } from "vitest";
import { parseActivitySnapshot } from "../useGithubActivity";
import { packumentToEvents } from "../useNpmPackages";

const valid = {
  version: 1,
  generatedAt: "2026-12-04T06:00:00Z",
  events: [{ id: "a", kind: "push", repo: "o/r", message: "m", createdAt: "2026-12-03T00:00:00Z", url: "https://github.com/o/r" }],
  contributions: [{ date: "2026-12-03", count: 3 }],
};

describe("parseActivitySnapshot", () => {
  it("accepts a valid version 1 document", () => {
    expect(parseActivitySnapshot(valid)).toEqual(valid);
  });

  it("rejects anything that is not a version 1 snapshot", () => {
    expect(parseActivitySnapshot(null)).toBeNull();
    expect(parseActivitySnapshot("x")).toBeNull();
    expect(parseActivitySnapshot({ ...valid, version: 2 })).toBeNull();
    expect(parseActivitySnapshot({ ...valid, generatedAt: "nope" })).toBeNull();
    expect(parseActivitySnapshot({ ...valid, events: "x" })).toBeNull();
  });

  it("drops bad events, turns unknown kinds into other and caps hostile text", () => {
    const parsed = parseActivitySnapshot({
      ...valid,
      events: [
        { id: "ok", kind: "weird", message: "x".repeat(1000), createdAt: "2026-12-03T00:00:00Z", url: "javascript:alert(1)" },
        { id: "bad-date", kind: "push", message: "m", createdAt: "yesterday" },
        { kind: "push", message: "no id", createdAt: "2026-12-03T00:00:00Z" },
        42,
      ],
    });
    expect(parsed?.events).toHaveLength(1);
    expect(parsed?.events[0].kind).toBe("other");
    expect(parsed?.events[0].message).toHaveLength(300);
    expect(parsed?.events[0].url).toBeUndefined();
  });

  it("drops contributions with a bad date or count", () => {
    const parsed = parseActivitySnapshot({
      ...valid,
      contributions: [{ date: "2026-12-03", count: 1 }, { date: "12/03", count: 1 }, { date: "2026-12-04", count: -1 }, { date: "2026-12-05", count: 1.5 }, { date: "2026-12-06", count: 1e9 }],
    });
    expect(parsed?.contributions.map((c) => c.date)).toEqual(["2026-12-03", "2026-12-06"]);
  });
});

describe("packumentToEvents", () => {
  it("skips created and modified, sorts newest first and links each version", () => {
    const events = packumentToEvents("pkg", {
      created: "2026-11-25T05:00:00.000Z",
      modified: "2026-11-26T05:00:00.000Z",
      "0.1.0": "2026-11-25T05:01:00.000Z",
      "0.2.0": "2026-11-26T05:01:00.000Z",
    });
    expect(events.map((e) => e.id)).toEqual(["npm:pkg@0.2.0", "npm:pkg@0.1.0"]);
    expect(events[0]).toMatchObject({
      kind: "npm-publish",
      source: "npm",
      repo: "pkg",
      message: "pkg v0.2.0 published",
      url: "https://www.npmjs.com/package/pkg/v/0.2.0",
    });
  });

  it("caps at the ten newest versions and skips unparseable dates", () => {
    const time: Record<string, string> = { "9.9.9": "garbage" };
    for (let i = 1; i <= 14; i++) time[`1.0.${i}`] = new Date(Date.UTC(2026, 10, i)).toISOString();
    const events = packumentToEvents("pkg", time);
    expect(events).toHaveLength(10);
    expect(events[0].id).toBe("npm:pkg@1.0.14");
    expect(events.find((e) => e.id.endsWith("9.9.9"))).toBeUndefined();
  });
});
