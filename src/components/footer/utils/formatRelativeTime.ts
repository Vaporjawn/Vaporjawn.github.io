const UNITS: { unit: Intl.RelativeTimeFormatUnit; seconds: number }[] = [
  { unit: "year", seconds: 60 * 60 * 24 * 365 },
  { unit: "month", seconds: 60 * 60 * 24 * 30 },
  { unit: "week", seconds: 60 * 60 * 24 * 7 },
  { unit: "day", seconds: 60 * 60 * 24 },
  { unit: "hour", seconds: 60 * 60 },
  { unit: "minute", seconds: 60 },
];

/**
 * Formats a timestamp as a short relative phrase such as "3 days ago".
 *
 * @param isoTimestamp - ISO 8601 timestamp to describe
 * @param now - Reference time in milliseconds, defaults to the current time
 * @returns The phrase, or an empty string when the timestamp cannot be parsed
 */
export const formatRelativeTime = (isoTimestamp: string, now: number = Date.now()): string => {
  const then = Date.parse(isoTimestamp);
  if (Number.isNaN(then)) return "";
  const elapsedSeconds = Math.max(0, Math.round((now - then) / 1000));
  const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const match = UNITS.find(({ seconds }) => elapsedSeconds >= seconds);
  if (!match) return "just now";
  return formatter.format(-Math.floor(elapsedSeconds / match.seconds), match.unit);
};
