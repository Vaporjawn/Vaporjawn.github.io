import { createActivityFetchError } from "./createActivityFetchError";

/**
 * Fetches a URL and parses JSON, converting every failure into an ActivityFetchError: a network failure becomes "offline", a 403 or 429 becomes "rate-limit" (with the reset time from the x-ratelimit-reset or retry-after header) and any other bad status becomes "http".
 *
 * @param url - Address to request
 * @param label - Name used in messages, for example "GitHub activity"
 * @param init - Optional fetch options
 * @returns The parsed JSON body
 */
export const fetchJson = async (url: string, label: string, init?: RequestInit): Promise<unknown> => {
  let resp: Response;
  try {
    resp = await fetch(url, init);
  } catch {
    throw createActivityFetchError("offline", `${label} request could not be sent`);
  }
  if (!resp.ok) {
    if (resp.status === 403 || resp.status === 429) {
      const reset = Number(resp.headers?.get("x-ratelimit-reset"));
      const retryAfter = Number(resp.headers?.get("retry-after"));
      const resetAt = reset > 0 ? reset * 1000 : retryAfter > 0 ? Date.now() + retryAfter * 1000 : undefined;
      throw createActivityFetchError("rate-limit", `${label} failed (${resp.status})`, {
        status: resp.status,
        resetAt,
      });
    }
    throw createActivityFetchError("http", `${label} failed (${resp.status})`, { status: resp.status });
  }
  return resp.json();
};
