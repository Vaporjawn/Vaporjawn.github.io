import { addDays } from "../utils";
import type { ContributionDay } from "../types";

/**
 * Finds the longest run of consecutive calendar days that each have contributions, across month and year boundaries.
 *
 * @param days - Contribution days in any order
 * @returns Longest streak in days, 0 for no contributions
 */
export const longestStreak = (days: ContributionDay[]): number => {
  const sorted = [...days].filter((d) => d.count > 0).sort((a, b) => a.date.localeCompare(b.date));
  let best = 0;
  let run = 0;
  let previous = "";
  for (const day of sorted) {
    run = previous && addDays(previous, 1) === day.date ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day.date;
  }
  return best;
};
