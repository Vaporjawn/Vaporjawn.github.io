import type { ActivityEvent } from "../types";
import { toDateKey } from "./toDateKey";

/**
 * Builds the key that decides which events collapse together: same local day, same kind and, except for stars and forks (which are always in different repositories), the same repository.
 *
 * @param event - Event to key
 * @returns Collapse key
 */
export const collapseKey = (event: ActivityEvent): string => {
  const day = toDateKey(new Date(event.createdAt));
  const crossRepo = event.kind === "star" || event.kind === "fork";
  return `${day}|${event.kind}|${crossRepo ? "*" : (event.repo ?? event.source)}`;
};
