import { act, renderHook } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useProjectsViewState } from "../hooks/useProjectsViewState";

/** Renders the hook inside a MemoryRouter at the given URL and exposes the live query string. */
const renderWithUrl = (initialUrl: string) => {
  /** Router wrapper for the hook under test. */
  const wrapper = ({ children }: { children: ReactNode }) => (
    <MemoryRouter initialEntries={[initialUrl]}>{children}</MemoryRouter>
  );
  return renderHook(
    () => {
      const state = useProjectsViewState();
      const location = useLocation();
      return { state, search: location.search };
    },
    { wrapper }
  );
};

describe("useProjectsViewState", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("starts from defaults on a plain /projects URL", () => {
    const { result } = renderWithUrl("/projects");
    expect(result.current.state.filters).toMatchObject({
      searchQuery: "",
      statusFilter: "all",
      categoryFilter: "all",
      showOnlyNpm: false,
      sortBy: "activity",
      sortOrder: "desc",
    });
    expect(result.current.state.viewMode).toBe("cards");
  });

  it("falls back to defaults for unknown sort, order and view values", () => {
    const { result } = renderWithUrl(
      "/projects?sort=bogus&order=sideways&view=grid"
    );
    expect(result.current.state.filters.sortBy).toBe("activity");
    expect(result.current.state.filters.sortOrder).toBe("desc");
    expect(result.current.state.viewMode).toBe("cards");
  });

  it("reads valid parameters from the URL", () => {
    const { result } = renderWithUrl(
      "/projects?view=table&sort=stars&order=asc&npm=1&q=react"
    );
    expect(result.current.state.viewMode).toBe("table");
    expect(result.current.state.filters).toMatchObject({
      sortBy: "stars",
      sortOrder: "asc",
      showOnlyNpm: true,
      searchQuery: "react",
    });
    expect(result.current.state.searchInput).toBe("react");
  });

  it("writes non-default values and omits defaults", () => {
    const { result } = renderWithUrl("/projects");
    act(() => result.current.state.setViewMode("table"));
    expect(result.current.search).toBe("?view=table");
    act(() => result.current.state.setViewMode("cards"));
    expect(result.current.search).toBe("");
  });

  it("sets sort key and order in a single update", () => {
    const { result } = renderWithUrl("/projects");
    act(() => result.current.state.setSort("stars", "asc"));
    expect(result.current.search).toBe("?sort=stars&order=asc");
  });

  it("debounces the search text before writing it to the URL", () => {
    const { result } = renderWithUrl("/projects");
    act(() => result.current.state.setSearchInput("rea"));
    act(() => result.current.state.setSearchInput("react"));
    expect(result.current.search).toBe("");
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current.search).toBe("?q=react");
  });

  it("clearAllFilters removes search, status, category and toggles but keeps sort and view", () => {
    const { result } = renderWithUrl(
      "/projects?q=react&status=completed&category=web&npm=1&featured=1&devpost=1&sort=stars&view=table"
    );
    act(() => result.current.state.clearAllFilters());
    expect(result.current.search).toBe("?sort=stars&view=table");
    expect(result.current.state.searchInput).toBe("");
  });
});
