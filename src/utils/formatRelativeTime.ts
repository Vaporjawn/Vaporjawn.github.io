const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const YEAR = 365 * DAY;

/**
 * Formats a timestamp as a short relative phrase such as "3 days ago".
 *
 * Anything older than a year falls back to a "Mar 2024" style date, and an
 * unparseable or missing value returns undefined so callers can render nothing.
 *
 * @param value ISO string, epoch milliseconds or Date.
 * @param now Reference time in epoch milliseconds (injectable for tests).
 */
export const formatRelativeTime = (
  value?: string | number | Date | null,
  now: number = Date.now()
): string | undefined => {
  if (value === undefined || value === null || value === "") return undefined;
  const timestamp = new Date(value).getTime();
  if (Number.isNaN(timestamp)) return undefined;

  const elapsed = now - timestamp;
  if (elapsed >= YEAR) {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  }

  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (elapsed < MINUTE) return "just now";
  if (elapsed < HOUR)
    return formatter.format(-Math.floor(elapsed / MINUTE), "minute");
  if (elapsed < DAY)
    return formatter.format(-Math.floor(elapsed / HOUR), "hour");
  if (elapsed < 30 * DAY)
    return formatter.format(-Math.floor(elapsed / DAY), "day");
  return formatter.format(-Math.floor(elapsed / (30 * DAY)), "month");
};
