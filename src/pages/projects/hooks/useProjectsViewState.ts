import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { parseTags } from "../functions/parseTags";
import { pickAllowed } from "../functions/pickAllowed";
import { readStoredView } from "../functions/readStoredView";
import {
  DEFAULT_VIEW,
  VIEW_MODES,
  VIEW_STORAGE_KEY,
} from "../constants/viewModes";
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
const SEARCH_DEBOUNCE_MS = 250;

const DEFAULT_SORT: ProjectSortKey = "activity";
const DEFAULT_ORDER: ProjectSortOrder = "desc";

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
  setShowOnlyDemo: (value: boolean) => void;
  setShowOnlyActive: (value: boolean) => void;
  setLanguageFilter: (value: string) => void;
  /** Adds the tag when absent, removes it when present. */
  toggleTag: (tag: string) => void;
  removeTag: (tag: string) => void;
  /** Slug of the project open in the detail drawer, if any. */
  selectedSlug: string | undefined;
  /** Opens (or, with undefined, closes) the detail drawer. `replace` avoids a history entry (Previous/Next). */
  setSelectedSlug: (slug: string | undefined, replace?: boolean) => void;
  setSortBy: (value: ProjectSortKey) => void;
  setSortOrder: (value: ProjectSortOrder) => void;
  /** Sets sort key and order in one URL update (two separate calls in one tick would overwrite each other). */
  setSort: (key: ProjectSortKey, order: ProjectSortOrder) => void;
  setViewMode: (value: ProjectViewMode) => void;
  /** Resets search, status, category, language, tags and the toggles (sort and view are kept). */
  clearAllFilters: () => void;
}

/**
 * Keeps the projects page's search, filters, sort and view mode in the URL
 * query string (q, status, category, language, tag, npm, featured, devpost, demo, active,
 * sort, order, view, project). The last chosen view is also remembered in localStorage and used
 * only when the URL has no `view` parameter.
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
  const showOnlyDemo = searchParams.get("demo") === "1";
  const showOnlyActive = searchParams.get("active") === "1";
  const languageFilter = searchParams.get("language") || "all";
  const tagsParam = searchParams.get("tag");
  const tags = useMemo(() => parseTags(tagsParam), [tagsParam]);
  const selectedSlug = searchParams.get("project") || undefined;
  const [storedView] = useState<ProjectViewMode>(readStoredView);
  const sortBy = pickAllowed(searchParams.get("sort"), SORT_KEYS, DEFAULT_SORT);
  const sortOrder = pickAllowed(
    searchParams.get("order"),
    SORT_ORDERS,
    DEFAULT_ORDER
  );
  const viewMode = pickAllowed(
    searchParams.get("view"),
    VIEW_MODES,
    storedView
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
  const setShowOnlyDemo = useCallback(
    (value: boolean) => updateParams({ demo: value ? "1" : undefined }),
    [updateParams]
  );
  const setShowOnlyActive = useCallback(
    (value: boolean) => updateParams({ active: value ? "1" : undefined }),
    [updateParams]
  );
  const setLanguageFilter = useCallback(
    (value: string) =>
      updateParams({ language: value === "all" ? undefined : value }),
    [updateParams]
  );
  const setTags = useCallback(
    (next: string[]) =>
      updateParams({ tag: next.length > 0 ? next.join(",") : undefined }),
    [updateParams]
  );
  const toggleTag = useCallback(
    (tag: string) =>
      setTags(
        tags.some((t) => t.toLowerCase() === tag.toLowerCase())
          ? tags.filter((t) => t.toLowerCase() !== tag.toLowerCase())
          : [...tags, tag]
      ),
    [setTags, tags]
  );
  const removeTag = useCallback(
    (tag: string) => setTags(tags.filter((t) => t !== tag)),
    [setTags, tags]
  );
  const setSelectedSlug = useCallback(
    (slug: string | undefined, replace = false) =>
      updateParams({ project: slug }, replace),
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
    (value: ProjectViewMode) => {
      try {
        window.localStorage.setItem(VIEW_STORAGE_KEY, value);
      } catch {
        // Blocked storage: the URL still carries the choice.
      }
      updateParams({ view: value === DEFAULT_VIEW ? undefined : value });
    },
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
      demo: undefined,
      active: undefined,
      language: undefined,
      tag: undefined,
    });
  }, [updateParams]);

  const filters = useMemo<ProjectFilters>(
    () => ({
      searchQuery: urlQuery,
      statusFilter,
      categoryFilter,
      languageFilter,
      tags,
      showOnlyNpm,
      showOnlyFeatured,
      showOnlyDevpost,
      showOnlyDemo,
      showOnlyActive,
      sortBy,
      sortOrder,
    }),
    [
      urlQuery,
      statusFilter,
      categoryFilter,
      languageFilter,
      tags,
      showOnlyNpm,
      showOnlyFeatured,
      showOnlyDevpost,
      showOnlyDemo,
      showOnlyActive,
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
    setShowOnlyDemo,
    setShowOnlyActive,
    setLanguageFilter,
    toggleTag,
    removeTag,
    selectedSlug,
    setSelectedSlug,
    setSortBy,
    setSortOrder,
    setSort,
    setViewMode,
    clearAllFilters,
  };
};
