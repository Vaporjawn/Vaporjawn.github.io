import { addDays } from "./addDays";
import { toDateKey } from "./toDateKey";

/**
 * Turns a calendar day into the heading shown above its timeline rows: "Today", "Yesterday", then "Tue 24 Nov" (with the year for other years).
 *
 * @param dayKey - Local calendar date as YYYY-MM-DD
 * @param now - The current moment, injectable for tests
 * @returns Human label for the day
 */
export const formatDayLabel = (dayKey: string, now: Date = new Date()): string => {
  const today = toDateKey(now);
  if (dayKey === today) return "Today";
  if (dayKey === addDays(today, -1)) return "Yesterday";
  const [year, month, day] = dayKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: year === now.getFullYear() ? undefined : "numeric",
  });
};
