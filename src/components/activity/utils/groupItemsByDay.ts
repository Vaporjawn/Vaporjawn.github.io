import type { TimelineDay, TimelineItem } from "../types";
import { representativeEvent } from "./representativeEvent";
import { toDateKey } from "./toDateKey";

/**
 * Splits timeline items into local-calendar-day sections, newest day first, keeping item order inside a day.
 *
 * @param items - Items already sorted newest first
 * @returns One entry per day that has items
 */
export const groupItemsByDay = (items: TimelineItem[]): TimelineDay[] => {
  const days: TimelineDay[] = [];
  for (const item of items) {
    const day = toDateKey(new Date(representativeEvent(item).createdAt));
    const last = days[days.length - 1];
    if (last && last.day === day) last.items.push(item);
    else days.push({ day, items: [item] });
  }
  return days;
};
