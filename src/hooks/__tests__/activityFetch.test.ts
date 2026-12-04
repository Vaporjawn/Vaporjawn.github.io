import { describe, expect, it } from "vitest";
import { createActivityFetchError, describeActivityError, isActivityFetchError, runLimited } from "../activityFetch";

describe("describeActivityError", () => {
  it("words a rate limit with a reset time and saved results", () => {
    const error = createActivityFetchError("rate-limit", "403", { status: 403, resetAt: Date.parse("2026-12-04T13:00:00Z") });
    const text = describeActivityError(error, Date.parse("2026-12-04T12:00:00Z"), "GitHub");
    expect(text).toMatch(/^GitHub is rate limiting this network\./);
    expect(text).toMatch(/Showing saved results from/);
    expect(text).toMatch(/Try again at/);
  });

  it("falls back to a generic wait when the reset time is unknown, and omits saved results when none", () => {
    const text = describeActivityError(createActivityFetchError("rate-limit", "429"), undefined, "npm");
    expect(text).toBe("npm is rate limiting this network. Try again in a few minutes.");
  });

  it("words offline, HTTP and unknown failures", () => {
    expect(describeActivityError(createActivityFetchError("offline", "x"), undefined, "GitHub")).toBe("This device looks offline.");
    expect(describeActivityError(createActivityFetchError("http", "x", { status: 502 }), undefined, "npm")).toBe("npm request failed (502).");
    expect(describeActivityError(new Error("boom"), undefined, "npm")).toBe("boom");
    expect(describeActivityError("weird", undefined, "npm")).toBe("Could not load npm data.");
  });

  it("only recognises its own errors", () => {
    expect(isActivityFetchError(createActivityFetchError("http", "x"))).toBe(true);
    expect(isActivityFetchError(new Error("x"))).toBe(false);
    expect(isActivityFetchError({ kind: "http" })).toBe(false);
  });
});

describe("runLimited", () => {
  it("never runs more than four tasks at once and runs them all", async () => {
    let active = 0;
    let peak = 0;
    const releases: Array<() => void> = [];
    const tasks = Array.from({ length: 9 }, (_, i) =>
      runLimited(
        () =>
          new Promise<number>((resolve) => {
            active += 1;
            peak = Math.max(peak, active);
            releases.push(() => {
              active -= 1;
              resolve(i);
            });
          })
      )
    );
    await Promise.resolve();
    expect(active).toBe(4);
    while (releases.length) {
      releases.shift()!();
      await new Promise((r) => setTimeout(r, 0));
    }
    expect(await Promise.all(tasks)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect(peak).toBe(4);
  });

  it("keeps the queue moving after a rejected task", async () => {
    await expect(runLimited(() => Promise.reject(new Error("no")))).rejects.toThrow("no");
    await expect(runLimited(() => Promise.resolve("yes"))).resolves.toBe("yes");
  });
});
