/** How recently a project saw activity. */
export type FreshnessLevel = "active" | "maintained" | "dormant";

/** A freshness level with the words shown in tooltips and read by screen readers. */
export interface Freshness {
  level: FreshnessLevel;
  label: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const ACTIVE_DAYS = 30;
const MAINTAINED_DAYS = 365;

/**
 * Buckets a project's last activity: under 30 days is active, under 365 days is maintained,
 * anything older is dormant. A missing or unparseable timestamp returns undefined.
 *
 * @param lastActivityAt ISO timestamp of the latest known activity.
 * @param now Reference time in epoch milliseconds (injectable for tests).
 */
export const getFreshness = (
  lastActivityAt?: string,
  now: number = Date.now()
): Freshness | undefined => {
  if (!lastActivityAt) return undefined;
  const time = new Date(lastActivityAt).getTime();
  if (Number.isNaN(time)) return undefined;
  const days = (now - time) / DAY_MS;
  if (days < ACTIVE_DAYS)
    return { level: "active", label: "Active: updated in the last 30 days" };
  if (days < MAINTAINED_DAYS)
    return {
      level: "maintained",
      label: "Maintained: updated in the last year",
    };
  return { level: "dormant", label: "Dormant: no updates for over a year" };
};
