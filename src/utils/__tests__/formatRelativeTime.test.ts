import { describe, expect, it } from "vitest";
import { formatRelativeTime } from "../formatRelativeTime";

const NOW = new Date("2026-12-03T12:00:00Z").getTime();

describe("formatRelativeTime", () => {
  it("returns undefined for missing or invalid values", () => {
    expect(formatRelativeTime(undefined, NOW)).toBeUndefined();
    expect(formatRelativeTime(null, NOW)).toBeUndefined();
    expect(formatRelativeTime("", NOW)).toBeUndefined();
    expect(formatRelativeTime("not a date", NOW)).toBeUndefined();
  });

  it("formats recent times in minutes, hours and days", () => {
    expect(formatRelativeTime(NOW - 10 * 1000, NOW)).toBe("just now");
    expect(formatRelativeTime(NOW - 5 * 60 * 1000, NOW)).toBe("5 minutes ago");
    expect(formatRelativeTime(NOW - 3 * 3600 * 1000, NOW)).toBe("3 hours ago");
    expect(formatRelativeTime(NOW - 3 * 86400 * 1000, NOW)).toBe("3 days ago");
  });

  it("formats weeks as months after 30 days", () => {
    expect(formatRelativeTime(NOW - 65 * 86400 * 1000, NOW)).toBe(
      "2 months ago"
    );
  });

  it("falls back to a month and year for dates older than a year", () => {
    expect(formatRelativeTime("2024-03-15T00:00:00Z", NOW)).toBe("Mar 2024");
  });

  it("accepts ISO strings and Date objects", () => {
    expect(formatRelativeTime("2026-12-03T09:00:00Z", NOW)).toBe("3 hours ago");
    expect(formatRelativeTime(new Date(NOW - 2 * 86400 * 1000), NOW)).toBe(
      "2 days ago"
    );
  });
});
