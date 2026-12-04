import type { ActivityEvent, TimelineItem } from "../types";
import { collapseKey } from "./collapseKey";

/**
 * Collapses events that share a day, kind and repository into one group item, so "Pushed to main" three times in a day reads as one row. Single events stay single. Items keep the order of their first event.
 *
 * @param events - Events sorted newest first
 * @returns Timeline items, newest first
 */
export const collapseRuns = (events: ActivityEvent[]): TimelineItem[] => {
  const order: string[] = [];
  const buckets = new Map<string, ActivityEvent[]>();
  for (const event of events) {
    const key = collapseKey(event);
    const bucket = buckets.get(key);
    if (bucket) bucket.push(event);
    else {
      buckets.set(key, [event]);
      order.push(key);
    }
  }
  return order.map((key): TimelineItem => {
    const bucket = buckets.get(key)!;
    if (bucket.length === 1) return { type: "single", id: bucket[0].id, event: bucket[0] };
    const crossRepo = bucket[0].kind === "star" || bucket[0].kind === "fork";
    return {
      type: "group",
      id: `group:${key}`,
      kind: bucket[0].kind,
      repo: crossRepo ? undefined : bucket[0].repo,
      events: bucket,
    };
  });
};
