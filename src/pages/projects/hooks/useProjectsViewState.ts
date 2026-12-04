import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { pickAllowed } from "../functions/pickAllowed";
import type {
  ProjectFilters,
  ProjectSortKey,
  ProjectSortOrder,
  ProjectViewMode,
} from "../types/ProjectFilters";

const SORT_KEYS: readonly ProjectSortKey[] = [
  "activity",
  "name",
  "stars",
  "downloads",
  "featured",
];
const SORT_ORDERS: readonly ProjectSortOrder[] = ["asc", "desc"];
const VIEW_MODES: readonly ProjectViewMode[] = ["cards", "table"];
const SEARCH_DEBOUNCE_MS = 250;

const DEFAULT_SORT: ProjectSortKey = "activity";
const DEFAULT_ORDER: ProjectSortOrder = "desc";
const DEFAULT_VIEW: ProjectViewMode = "cards";

/** Everything the projects page needs to read and change its view state. */
export interface ProjectsViewState {
  filters: ProjectFilters;
  viewMode: ProjectViewMode;
  /** Live text of the search box (the URL and the list follow after a short debounce). */
  searchInput: string;
  setSearchInput: (value: string) => void;
  setStatusFilter: (value: string) => void;
  setCategoryFilter: (value: string) => void;
  setShowOnlyNpm: (value: boolean) => void;
  setShowOnlyFeatured: (value: boolean) => void;
  setShowOnlyDevpost: (value: boolean) => void;
  setSortBy: (value: ProjectSortKey) => void;
  setSortOrder: (value: ProjectSortOrder) => void;
  /** Sets sort key and order in one URL update (two separate calls in one tick would overwrite each other). */
  setSort: (key: ProjectSortKey, order: ProjectSortOrder) => void;
  setViewMode: (value: ProjectViewMode) => void;
  /** Resets search, status, category and the three toggles (sort and view are kept). */
  clearAllFilters: () => void;
}

/**
 * Keeps the projects page's search, filters, sort and view mode in the URL
 * query string (q, status, category, npm, featured, devpost, sort, order, view).
 * Values equal to their defaults are omitted so plain /projects stays clean,
 * unknown sort keys, orders and view modes fall back to defaults, and typing in
 * the search box is debounced and written with replace so the history stack does
 * not gain one entry per keystroke.
 */
export const useProjectsViewState = (): ProjectsViewState => {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get("q") ?? "";
  const statusFilter = searchParams.get("status") || "all";
  const categoryFilter = searchParams.get("category") || "all";
  const showOnlyNpm = searchParams.get("npm") === "1";
  const showOnlyFeatured = searchParams.get("featured") === "1";
  const showOnlyDevpost = searchParams.get("devpost") === "1";
  const sortBy = pickAllowed(searchParams.get("sort"), SORT_KEYS, DEFAULT_SORT);
  const sortOrder = pickAllowed(
    searchParams.get("order"),
    SORT_ORDERS,
    DEFAULT_ORDER
  );
  const viewMode = pickAllowed(
    searchParams.get("view"),
    VIEW_MODES,
    DEFAULT_VIEW
  );

  const updateParams = useCallback(
    (patch: Record<string, string | undefined>, replace = false) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          for (const [key, value] of Object.entries(patch)) {
            if (value === undefined || value === "") next.delete(key);
            else next.set(key, value);
          }
          return next;
        },
        { replace }
      );
    },
    [setSearchParams]
  );

  // Search box: local text, written to the URL after a pause.
  const [searchInput, setSearchInput] = useState(urlQuery);
  const lastWrittenQuery = useRef(urlQuery);

  useEffect(() => {
    // The URL changed from outside (back/forward, a shared link, Clear all): follow it.
    if (urlQuery !== lastWrittenQuery.current) {
      lastWrittenQuery.current = urlQuery;
      setSearchInput(urlQuery);
    }
  }, [urlQuery]);

  useEffect(() => {
    if (searchInput === lastWrittenQuery.current) return undefined;
    const timer = window.setTimeout(() => {
      lastWrittenQuery.current = searchInput;
      updateParams({ q: searchInput.trim() ? searchInput : undefined }, true);
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [searchInput, updateParams]);

  const setStatusFilter = useCallback(
    (value: string) =>
      updateParams({ status: value === "all" ? undefined : value }),
    [updateParams]
  );
  const setCategoryFilter = useCallback(
    (value: string) =>
      updateParams({ category: value === "all" ? undefined : value }),
    [updateParams]
  );
  const setShowOnlyNpm = useCallback(
    (value: boolean) => updateParams({ npm: value ? "1" : undefined }),
    [updateParams]
  );
  const setShowOnlyFeatured = useCallback(
    (value: boolean) => updateParams({ featured: value ? "1" : undefined }),
    [updateParams]
  );
  const setShowOnlyDevpost = useCallback(
    (value: boolean) => updateParams({ devpost: value ? "1" : undefined }),
    [updateParams]
  );
  const setSortBy = useCallback(
    (value: ProjectSortKey) =>
      updateParams({ sort: value === DEFAULT_SORT ? undefined : value }),
    [updateParams]
  );
  const setSortOrder = useCallback(
    (value: ProjectSortOrder) =>
      updateParams({ order: value === DEFAULT_ORDER ? undefined : value }),
    [updateParams]
  );
  const setSort = useCallback(
    (key: ProjectSortKey, order: ProjectSortOrder) =>
      updateParams({
        sort: key === DEFAULT_SORT ? undefined : key,
        order: order === DEFAULT_ORDER ? undefined : order,
      }),
    [updateParams]
  );
  const setViewMode = useCallback(
    (value: ProjectViewMode) =>
      updateParams({ view: value === DEFAULT_VIEW ? undefined : value }),
    [updateParams]
  );

  const clearAllFilters = useCallback(() => {
    lastWrittenQuery.current = "";
    setSearchInput("");
    updateParams({
      q: undefined,
      status: undefined,
      category: undefined,
      npm: undefined,
      featured: undefined,
      devpost: undefined,
    });
  }, [updateParams]);

  const filters = useMemo<ProjectFilters>(
    () => ({
      searchQuery: urlQuery,
      statusFilter,
      categoryFilter,
      showOnlyNpm,
      showOnlyFeatured,
      showOnlyDevpost,
      sortBy,
      sortOrder,
    }),
    [
      urlQuery,
      statusFilter,
      categoryFilter,
      showOnlyNpm,
      showOnlyFeatured,
      showOnlyDevpost,
      sortBy,
      sortOrder,
    ]
  );

  return {
    filters,
    viewMode,
    searchInput,
    setSearchInput,
    setStatusFilter,
    setCategoryFilter,
    setShowOnlyNpm,
    setShowOnlyFeatured,
    setShowOnlyDevpost,
    setSortBy,
    setSortOrder,
    setSort,
    setViewMode,
    clearAllFilters,
  };
};
