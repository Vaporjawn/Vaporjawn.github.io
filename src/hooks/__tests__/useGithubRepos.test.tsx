import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useGithubRepos } from "../useGithubRepos";
import { buildApiRepo } from "./buildApiRepo";
import { buildJsonResponse } from "./buildJsonResponse";

describe("useGithubRepos", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("does not crash when localStorage access throws (blocked storage)", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("blocked", "SecurityError");
    });
    vi.stubGlobal("fetch", vi.fn(() => buildJsonResponse([buildApiRepo(1)])));

    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.repos).toHaveLength(1));
    expect(result.current.error).toBeNull();
  });

  it("paginates past the first page and filters forks", async () => {
    const page1 = Array.from({ length: 2 }, (_, i) => buildApiRepo(i + 1));
    const page2 = [buildApiRepo(3), buildApiRepo(4, true)];
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() => buildJsonResponse(page1))
      .mockImplementationOnce(() => buildJsonResponse(page2))
      .mockImplementationOnce(() => buildJsonResponse([]));
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() => useGithubRepos({ username: "me", perPage: 2 }));
    await waitFor(() => expect(result.current.repos).toHaveLength(3));
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(String(fetchMock.mock.calls[1][0])).toContain("page=2");
    expect(result.current.repos.map((r) => r.id)).toEqual([1, 2, 3]);
  });

  it("fetches only once on mount (no refetch loop after state updates)", async () => {
    const fetchMock = vi.fn(() => buildJsonResponse([buildApiRepo(1)]));
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.repos).toHaveLength(1));
    await new Promise((r) => setTimeout(r, 50));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("surfaces an error when the first load fails", async () => {
    vi.stubGlobal("fetch", vi.fn(() => buildJsonResponse({}, false, 403)));
    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.error).toContain("403"));
  });

  it("maps created date, archived flag, license, size and open issues, and ignores junk values", async () => {
    const full = {
      ...buildApiRepo(1),
      created_at: "2024-03-01T00:00:00Z",
      archived: true,
      license: { spdx_id: "MIT" },
      size: 120,
      open_issues_count: 3,
    };
    const junk = {
      ...buildApiRepo(2),
      created_at: 5,
      archived: "yes",
      license: { spdx_id: "NOASSERTION" },
      size: "big",
      open_issues_count: null,
    };
    vi.stubGlobal("fetch", vi.fn(() => buildJsonResponse([full, junk])));
    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.repos).toHaveLength(2));
    expect(result.current.repos[0]).toMatchObject({
      createdAt: "2024-03-01T00:00:00Z",
      archived: true,
      licenseSpdx: "MIT",
      sizeKb: 120,
      openIssuesCount: 3,
    });
    expect(result.current.repos[1]).toMatchObject({
      createdAt: undefined,
      archived: false,
      licenseSpdx: undefined,
      sizeKb: undefined,
      openIssuesCount: undefined,
    });
  });

  it("discards a cache written by an older version and refetches", async () => {
    window.localStorage.setItem(
      "github_repos_me",
      JSON.stringify({ fetchedAt: Date.now(), version: 1, repos: [{ id: 99, name: "stale" }] })
    );
    const fetchMock = vi.fn(() => buildJsonResponse([buildApiRepo(1)]));
    vi.stubGlobal("fetch", fetchMock);
    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.repos.map((r) => r.id)).toEqual([1]));
    expect(fetchMock).toHaveBeenCalled();
  });
});
