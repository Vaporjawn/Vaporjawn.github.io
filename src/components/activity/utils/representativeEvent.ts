import type { ActivityEvent, TimelineItem } from "../types";

/**
 * Picks the event a timeline item sorts and files under: the event itself, or the newest event of a group.
 *
 * @param item - Timeline item
 * @returns The representative event
 */
export const representativeEvent = (item: TimelineItem): ActivityEvent =>
  item.type === "single" ? item.event : item.events[0];
