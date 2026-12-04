/**
 * Builds an ISO timestamp from local calendar parts, so tests about "same day" do not depend on the machine's timezone.
 *
 * @param year - Full year
 * @param month - 1-based month
 * @param day - Day of month
 * @param hour - Local hour (default 12)
 * @param minute - Local minute (default 0)
 * @returns ISO string of that local moment
 */
export const localIso = (year: number, month: number, day: number, hour = 12, minute = 0): string =>
  new Date(year, month - 1, day, hour, minute).toISOString();
