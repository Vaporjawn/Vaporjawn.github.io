import { getDefaultVisibleKinds } from "./getDefaultVisibleKinds";
import { matchesNonKindFilters } from "./matchesNonKindFilters";
import type { ActivityEvent, ActivityFilters } from "../types";

/**
 * Applies the feed filters. With no explicit kinds, only the default-visible kinds pass.
 *
 * @param events - Events to filter
 * @param filters - Current filters
 * @returns The events that pass, in their original order
 */
export const filterEvents = (events: ActivityEvent[], filters: ActivityFilters): ActivityEvent[] => {
  const visible = new Set(filters.kinds ?? getDefaultVisibleKinds());
  return events.filter((event) => visible.has(event.kind) && matchesNonKindFilters(event, filters));
};
