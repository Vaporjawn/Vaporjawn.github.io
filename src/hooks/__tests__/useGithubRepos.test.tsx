import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useGithubRepos } from "../useGithubRepos";

const apiRepo = (id: number, fork = false) => ({
  id,
  name: `repo-${id}`,
  full_name: `me/repo-${id}`,
  description: null,
  html_url: `https://github.com/me/repo-${id}`,
  homepage: null,
  stargazers_count: 1,
  forks_count: 0,
  language: "TypeScript",
  topics: [],
  updated_at: "2026-01-01T00:00:00Z",
  pushed_at: "2026-01-01T00:00:00Z",
  fork,
});

const jsonResponse = (body: unknown, ok = true, status = 200) =>
  Promise.resolve({ ok, status, json: () => Promise.resolve(body) } as Response);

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
    vi.stubGlobal("fetch", vi.fn(() => jsonResponse([apiRepo(1)])));

    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.repos).toHaveLength(1));
    expect(result.current.error).toBeNull();
  });

  it("paginates past the first page and filters forks", async () => {
    const page1 = Array.from({ length: 2 }, (_, i) => apiRepo(i + 1));
    const page2 = [apiRepo(3), apiRepo(4, true)];
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() => jsonResponse(page1))
      .mockImplementationOnce(() => jsonResponse(page2))
      .mockImplementationOnce(() => jsonResponse([]));
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() => useGithubRepos({ username: "me", perPage: 2 }));
    await waitFor(() => expect(result.current.repos).toHaveLength(3));
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(String(fetchMock.mock.calls[1][0])).toContain("page=2");
    expect(result.current.repos.map((r) => r.id)).toEqual([1, 2, 3]);
  });

  it("fetches only once on mount (no refetch loop after state updates)", async () => {
    const fetchMock = vi.fn(() => jsonResponse([apiRepo(1)]));
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.repos).toHaveLength(1));
    await new Promise((r) => setTimeout(r, 50));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("surfaces an error when the first load fails", async () => {
    vi.stubGlobal("fetch", vi.fn(() => jsonResponse({}, false, 403)));
    const { result } = renderHook(() => useGithubRepos({ username: "me" }));
    await waitFor(() => expect(result.current.error).toContain("403"));
  });
});
