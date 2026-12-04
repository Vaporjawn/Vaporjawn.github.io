import type { ActivityEvent, ActivityFilters } from "../types";

/**
 * Checks an event against the source, repository and search filters (everything except kind).
 *
 * @param event - Event to test
 * @param filters - Current filters
 * @returns True when the event passes all three
 */
export const matchesNonKindFilters = (event: ActivityEvent, filters: ActivityFilters): boolean => {
  if (filters.source !== "all" && event.source !== filters.source) return false;
  if (filters.repo && event.repo !== filters.repo) return false;
  const query = filters.query.trim().toLowerCase();
  if (query) {
    const haystack = `${event.message} ${event.repo ?? ""}`.toLowerCase();
    if (!haystack.includes(query)) return false;
  }
  return true;
};
