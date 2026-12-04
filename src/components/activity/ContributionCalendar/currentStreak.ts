import { addDays, toDateKey } from "../utils";
import type { ContributionDay } from "../types";

/**
 * Counts the consecutive days with contributions that end today. A today without contributions does not break the streak until the day is over, so counting then starts from yesterday. A day missing from the data counts as zero.
 *
 * @param days - Contribution days
 * @param todayKey - Today as YYYY-MM-DD, injectable for tests
 * @returns Streak length in days
 */
export const currentStreak = (days: ContributionDay[], todayKey: string = toDateKey(new Date())): number => {
  const counts = new Map(days.map((d) => [d.date, d.count]));
  let cursor = (counts.get(todayKey) ?? 0) > 0 ? todayKey : addDays(todayKey, -1);
  let streak = 0;
  while ((counts.get(cursor) ?? 0) > 0) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
};
