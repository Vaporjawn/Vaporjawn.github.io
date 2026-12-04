import type { ActivityData } from "./ActivityData";
import { fetchActivitySnapshot } from "./fetchActivitySnapshot";
import { fetchGithubEvents } from "./fetchGithubEvents";
import type { GithubActivityItem } from "./GithubActivityItem";

/**
 * Loads GitHub activity. The build-time snapshot comes first (90 days, with real commit messages and the contribution calendar). The live events feed is then asked for anything newer than the snapshot, and a failure there is ignored. With no usable snapshot the live feed is the only source and its errors propagate.
 *
 * @param username - GitHub login
 * @param perPage - Live events to request
 * @returns Events, contributions and the snapshot time
 */
export const fetchGithubActivityData = async (
  username: string,
  perPage: number
): Promise<ActivityData> => {
  const snapshot = await fetchActivitySnapshot();
  if (!snapshot) {
    return { events: await fetchGithubEvents(username, perPage), contributions: [], snapshotGeneratedAt: null };
  }
  let live: GithubActivityItem[] = [];
  try {
    live = await fetchGithubEvents(username, perPage);
  } catch {
    // The snapshot is enough on its own.
  }
  const cutoff = new Date(snapshot.generatedAt).getTime();
  const byId = new Map<string, GithubActivityItem>();
  for (const event of snapshot.events) byId.set(event.id, event);
  for (const event of live) {
    if (new Date(event.createdAt).getTime() > cutoff) byId.set(event.id, event);
  }
  const events = [...byId.values()].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return { events, contributions: snapshot.contributions, snapshotGeneratedAt: snapshot.generatedAt };
};
