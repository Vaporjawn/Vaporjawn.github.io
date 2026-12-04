import { matchesNonKindFilters } from "./matchesNonKindFilters";
import type { ActivityEvent, ActivityFilters, ActivityKind } from "../types";

/**
 * Counts events per kind among those passing the source, repository and search filters, so each chip can show how many rows it would reveal.
 *
 * @param events - All loaded events
 * @param filters - Current filters (the kind filter is ignored)
 * @returns Count per kind that has at least one event
 */
export const countKinds = (
  events: ActivityEvent[],
  filters: ActivityFilters
): Partial<Record<ActivityKind, number>> => {
  const counts: Partial<Record<ActivityKind, number>> = {};
  for (const event of events) {
    if (!matchesNonKindFilters(event, filters)) continue;
    counts[event.kind] = (counts[event.kind] ?? 0) + 1;
  }
  return counts;
};
