import { useState, useRef, useCallback, useEffect } from "react";
import type { GithubActivityItem } from "./GithubActivityItem";
import type { GithubEventRaw } from "./GithubEventRaw";
import { classifyGithubEvent } from "./classifyGithubEvent";
import type { GithubActivityKind } from "./GithubActivityKind";

interface UseGithubActivityOptions {
  username?: string; // default vaporjawn
  perPage?: number; // default 30 (GitHub API default)
  cacheTtlMs?: number; // default 10m (events change more frequently than npm packages)
  includeTypes?: GithubActivityKind[]; // optional filter after normalization
}

interface UseGithubActivityState {
  events: GithubActivityItem[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

const DEFAULT_USER = "vaporjawn";

const DEFAULT_TTL = 1000 * 60 * 10;

const DEFAULT_CACHE_KEY = "gh_activity_v1";

interface CachedData {
  fetchedAt: number;
  data: GithubActivityItem[];
}

/**
 * Loads recent public GitHub activity for a user, with a localStorage cache so repeat visits do not refetch.
 *
 * @param options - Username, cache lifetime and event limit
 * @returns Loading, error and activity item state
 */
export const useGithubActivity = (options: UseGithubActivityOptions = {}): UseGithubActivityState => {
  const {
    username = DEFAULT_USER,
    perPage = 30,
    cacheTtlMs = DEFAULT_TTL,
    includeTypes,
  } = options;

  const [events, setEvents] = useState<GithubActivityItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const inFlightRef = useRef<boolean>(false);

  const cacheKey = `${DEFAULT_CACHE_KEY}_${username}_${perPage}`;

  const readCache = useCallback((): CachedData | null => {
    try {
      const raw = localStorage.getItem(cacheKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as CachedData;
      if (!parsed.fetchedAt || !Array.isArray(parsed.data)) return null;
      return parsed;
    } catch {
      return null;
    }
  }, [cacheKey]);

  const writeCache = useCallback(
    (data: GithubActivityItem[]) => {
      try {
        const payload: CachedData = { fetchedAt: Date.now(), data };
        localStorage.setItem(cacheKey, JSON.stringify(payload));
      } catch {
        // ignore
      }
    },
    [cacheKey]
  );

  const fetchData = useCallback(async (force = false) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const url = `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=${perPage}`;
      const resp = await fetch(url, {
        headers: {
          // Accept header for potential future compatibility
          Accept: "application/vnd.github+json",
        },
      });
      if (!resp.ok) throw new Error(`GitHub activity failed (${resp.status})`);
      const json: GithubEventRaw[] = await resp.json();
      let normalized = json.map(classifyGithubEvent);
      if (includeTypes && includeTypes.length) {
        normalized = normalized.filter((e) => includeTypes.includes(e.kind));
      }
      // Sort newest first (API returns newest first already, but ensure)
      normalized.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setEvents(normalized);
      writeCache(normalized);
    } catch (e: unknown) {
      if (!force) {
        if (e instanceof Error) setError(e.message); else setError("Failed to load GitHub activity");
      }
    } finally {
      setLoading(false);
      inFlightRef.current = false;
    }
  }, [username, perPage, includeTypes, writeCache]);

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      const isFresh = Date.now() - cached.fetchedAt < cacheTtlMs;
      setEvents(cached.data);
      if (!isFresh) fetchData();
    } else {
      fetchData();
    }
  }, [cacheTtlMs, readCache, fetchData]);

  const refresh = useCallback(() => {
    fetchData(true);
  }, [fetchData]);

  return { events, loading, error, refresh };
};
