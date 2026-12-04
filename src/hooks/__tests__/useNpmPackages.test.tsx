import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useNpmPackages } from "../useNpmPackages";
import { createQueryWrapper } from "./createQueryWrapper";
import { jsonResponse } from "./jsonResponse";
import { npmSearchResult } from "./npmSearchResult";

describe("useNpmPackages", () => {
  beforeEach(() => {
    localStorage.clear();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetches, normalizes, sorts and adds weekly downloads", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string) => {
        if (url.includes("registry.npmjs.org/-/v1/search")) return jsonResponse(npmSearchResult(["pkg-a", "pkg-b"]));
        return jsonResponse({ downloads: url.includes("pkg-a") ? 100 : 200 });
      })
    );
    const { result } = renderHook(() => useNpmPackages({ retry: false }), { wrapper: createQueryWrapper() });
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.packages).toHaveLength(2));
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.packages.map((p) => p.name)).toEqual(["pkg-a", "pkg-b"]);
    expect(result.current.packages.map((p) => p.weeklyDownloads)).toEqual([100, 200]);
  });

  it("skips download lookups when asked", async () => {
    const fetchMock = vi.fn(() => jsonResponse(npmSearchResult(["pkg-a"])));
    vi.stubGlobal("fetch", fetchMock);
    const { result } = renderHook(() => useNpmPackages({ retry: false, fetchDownloads: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.packages).toHaveLength(1));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(result.current.packages[0].weeklyDownloads).toBeUndefined();
  });

  it("paints cached packages at once and keeps them when the refetch fails", async () => {
    localStorage.setItem(
      "npm_packages_vaporjawn_v1_vaporjawn_20",
      JSON.stringify({ fetchedAt: Date.now() - 60_000, data: [{ name: "cached", version: "1.0.0", description: "", keywords: [] }] })
    );
    vi.stubGlobal("fetch", vi.fn(() => jsonResponse({}, 500)));
    const { result } = renderHook(() => useNpmPackages({ retry: false, cacheTtlMs: 1 }), { wrapper: createQueryWrapper() });
    expect(result.current.packages.map((p) => p.name)).toEqual(["cached"]);
    expect(result.current.loading).toBe(false);
    await waitFor(() => expect(result.current.error).not.toBeNull());
    expect(result.current.packages.map((p) => p.name)).toEqual(["cached"]);
    expect(result.current.error).toMatch(/npm request failed \(500\)/);
  });

  it("refresh rejects on failure and resolves on success", async () => {
    let fail = false;
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string) => {
        if (fail) return jsonResponse({}, 500);
        return url.includes("-/v1/search") ? jsonResponse(npmSearchResult(["pkg-a"])) : jsonResponse({ downloads: 1 });
      })
    );
    const { result } = renderHook(() => useNpmPackages({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.packages).toHaveLength(1));
    await act(async () => {
      await result.current.refresh();
    });
    fail = true;
    await act(async () => {
      await expect(result.current.refresh()).rejects.toThrow(/500/);
    });
    expect(result.current.packages).toHaveLength(1);
  });

  it("calls a dropped connection offline", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
    const { result } = renderHook(() => useNpmPackages({ retry: false }), { wrapper: createQueryWrapper() });
    await waitFor(() => expect(result.current.error).toBe("This device looks offline."));
  });
});
