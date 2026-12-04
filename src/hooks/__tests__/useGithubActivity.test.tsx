import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useGithubActivity } from "../useGithubActivity";
import { createQueryWrapper } from "./createQueryWrapper";
import { jsonResponse } from "./jsonResponse";
import { missingSnapshotResponse } from "./missingSnapshotResponse";
import { rawPushEvent } from "./rawPushEvent";
import { routeFetch } from "./routeFetch";
import { snapshotResponse } from "./snapshotResponse";

describe("useGithubActivity", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-04T12:00:00Z"));
    localStorage.clear();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("reads the build-time snapshot first and survives a failing live feed", async () => {
    routeFetch({
      snapshot: () => snapshotResponse("2026-12-04T06:00:00Z"),
      live: () => jsonResponse({}, 500),
    });
    const { result } = renderHook(() => useGithubActivity({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.events).toHaveLength(1));
    expect(result.current.events[0].message).toBe("Fix the header");
    expect(result.current.contributions).toEqual([{ date: "2026-12-03", count: 4 }]);
    expect(result.current.snapshotGeneratedAt).toBe("2026-12-04T06:00:00Z");
    expect(result.current.error).toBeNull();
  });

  it("adds live events newer than the snapshot and ignores older ones", async () => {
    routeFetch({
      snapshot: () => snapshotResponse("2026-12-04T06:00:00Z"),
      live: () => jsonResponse([rawPushEvent("new", "2026-12-04T09:00:00Z"), rawPushEvent("old", "2026-12-04T01:00:00Z")]),
    });
    const { result } = renderHook(() => useGithubActivity({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.events).toHaveLength(2));
    expect(result.current.events.map((e) => e.id)).toEqual(["new", "commit:1"]);
  });

  it("falls back to the live feed when the snapshot is missing and labels pushes without a commit count", async () => {
    routeFetch({ snapshot: missingSnapshotResponse, live: () => jsonResponse([rawPushEvent("1", "2026-12-04T09:00:00Z")]) });
    const { result } = renderHook(() => useGithubActivity({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.events).toHaveLength(1));
    expect(result.current.events[0].message).toBe("Pushed to main");
    expect(result.current.events[0].url).toBe("https://github.com/Vaporjawn/site/compare/aaa...bbb");
    expect(result.current.contributions).toEqual([]);
  });

  it("ignores a snapshot older than 48 hours", async () => {
    routeFetch({
      snapshot: () => snapshotResponse("2026-12-01T00:00:00Z"),
      live: () => jsonResponse([rawPushEvent("live", "2026-12-04T09:00:00Z")]),
    });
    const { result } = renderHook(() => useGithubActivity({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.events.map((e) => e.id)).toEqual(["live"]));
  });

  it("words a rate limit with the reset time", async () => {
    const reset = String(Math.floor(Date.parse("2026-12-04T13:00:00Z") / 1000));
    routeFetch({ snapshot: missingSnapshotResponse, live: () => jsonResponse({}, 403, { "x-ratelimit-reset": reset }) });
    const { result } = renderHook(() => useGithubActivity({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.error).not.toBeNull());
    expect(result.current.error).toMatch(/rate limiting this network/);
    expect(result.current.error).toMatch(/Try again at/);
    expect(result.current.loading).toBe(false);
  });

  it("paints cached data at once and keeps it when the refetch fails", async () => {
    localStorage.setItem(
      "gh_activity_v1_vaporjawn_30",
      JSON.stringify({
        fetchedAt: Date.parse("2026-12-04T11:00:00Z"),
        data: [{ id: "cached", kind: "push", repo: "a/b", message: "cached", createdAt: "2026-12-03T00:00:00Z" }],
      })
    );
    routeFetch({ snapshot: missingSnapshotResponse, live: () => jsonResponse({}, 500) });
    const { result } = renderHook(() => useGithubActivity({ retry: false, cacheTtlMs: 1 }), { wrapper: createQueryWrapper() });
    expect(result.current.events.map((e) => e.id)).toEqual(["cached"]);
    expect(result.current.loading).toBe(false);
    await waitFor(() => expect(result.current.error).not.toBeNull());
    expect(result.current.events.map((e) => e.id)).toEqual(["cached"]);
    expect(result.current.error).toMatch(/Showing saved results/);
  });

  it("refresh resolves with fresh data and rejects when the fetch fails", async () => {
    let fail = false;
    routeFetch({
      snapshot: missingSnapshotResponse,
      live: () => (fail ? jsonResponse({}, 500) : jsonResponse([rawPushEvent("1", "2026-12-04T09:00:00Z")])),
    });
    const { result } = renderHook(() => useGithubActivity({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.events).toHaveLength(1));
    await act(async () => {
      await result.current.refresh();
    });
    fail = true;
    await act(async () => {
      await expect(result.current.refresh()).rejects.toThrow(/500/);
    });
    expect(result.current.events).toHaveLength(1);
    expect(result.current.error).toMatch(/request failed \(500\)/);
  });
});
