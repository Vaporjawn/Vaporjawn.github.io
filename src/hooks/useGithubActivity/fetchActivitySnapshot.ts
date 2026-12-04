import type { ActivitySnapshot } from "./ActivitySnapshot";
import { parseActivitySnapshot } from "./parseActivitySnapshot";

/** A snapshot older than this is ignored in favour of the live API. */
const MAX_AGE_MS = 48 * 60 * 60 * 1000;

/**
 * Loads the build-time snapshot (data/activity.json next to the page). Returns null when the file is missing (the dev server answers with the app's HTML instead), is not valid, or is older than 48 hours, so the caller falls back to the live API.
 *
 * @param now - Current time in ms, injectable for tests
 * @returns The validated snapshot or null
 */
export const fetchActivitySnapshot = async (now: number = Date.now()): Promise<ActivitySnapshot | null> => {
  try {
    const resp = await fetch(`${import.meta.env.BASE_URL}data/activity.json`, { cache: "no-cache" });
    if (!resp.ok) return null;
    const snapshot = parseActivitySnapshot(JSON.parse(await resp.text()));
    if (!snapshot) return null;
    return now - new Date(snapshot.generatedAt).getTime() > MAX_AGE_MS ? null : snapshot;
  } catch {
    return null;
  }
};
