import { fetchJson } from "../activityFetch/fetchJson";
import { classifyGithubEvent } from "./classifyGithubEvent";
import type { GithubActivityItem } from "./GithubActivityItem";
import type { GithubEventRaw } from "./GithubEventRaw";

/**
 * Loads a user's recent public events from the GitHub API and normalizes them, newest first. Throws an ActivityFetchError on a network failure, a rate limit or a bad status.
 *
 * @param username - GitHub login
 * @param perPage - Number of events to request
 * @returns Normalized activity items
 */
export const fetchGithubEvents = async (
  username: string,
  perPage: number
): Promise<GithubActivityItem[]> => {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=${perPage}`;
  const json = (await fetchJson(url, "GitHub activity", {
    headers: { Accept: "application/vnd.github+json" },
  })) as GithubEventRaw[];
  return json
    .map(classifyGithubEvent)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};
