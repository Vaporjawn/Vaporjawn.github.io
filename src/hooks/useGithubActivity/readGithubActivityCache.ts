import type { ActivityData } from "./ActivityData";

/**
 * Reads the last good result from localStorage. Accepts the older format, where data was a bare array of events.
 *
 * @param cacheKey - localStorage key
 * @returns The saved data and when it was saved, or null when nothing usable is stored
 */
export const readGithubActivityCache = (
  cacheKey: string
): { fetchedAt: number; data: ActivityData } | null => {
  try {
    const raw = localStorage.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { fetchedAt?: number; data?: unknown };
    if (!parsed.fetchedAt) return null;
    if (Array.isArray(parsed.data)) {
      return {
        fetchedAt: parsed.fetchedAt,
        data: { events: parsed.data, contributions: [], snapshotGeneratedAt: null },
      };
    }
    const data = parsed.data as Partial<ActivityData> | undefined;
    if (!data || !Array.isArray(data.events)) return null;
    return {
      fetchedAt: parsed.fetchedAt,
      data: {
        events: data.events,
        contributions: Array.isArray(data.contributions) ? data.contributions : [],
        snapshotGeneratedAt: data.snapshotGeneratedAt ?? null,
      },
    };
  } catch {
    return null;
  }
};
