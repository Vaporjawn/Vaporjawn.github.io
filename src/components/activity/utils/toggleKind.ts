import { ALL_KINDS } from "../kindMeta";
import { getDefaultVisibleKinds } from "./getDefaultVisibleKinds";
import type { ActivityFilters, ActivityKind } from "../types";

/**
 * Flips one kind chip. The last visible kind cannot be switched off (an empty feed is never what a click means), and a result equal to the default set is stored as null so the URL and the "Clear filters" button stay clean.
 *
 * @param filters - Current filters
 * @param kind - Kind that was clicked
 * @returns The next filters
 */
export const toggleKind = (filters: ActivityFilters, kind: ActivityKind): ActivityFilters => {
  const current = filters.kinds ?? getDefaultVisibleKinds();
  const next = current.includes(kind) ? current.filter((k) => k !== kind) : [...current, kind];
  if (next.length === 0) return filters;
  const ordered = ALL_KINDS.filter((k) => next.includes(k));
  const defaults = getDefaultVisibleKinds();
  const same = ordered.length === defaults.length && defaults.every((k) => ordered.includes(k));
  return { ...filters, kinds: same ? null : ordered };
};
