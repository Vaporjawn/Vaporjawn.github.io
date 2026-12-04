import { useState, useRef, useCallback, useEffect } from "react";
import type { DevpostProject } from "./DevpostProject";
import { BASE_URL } from "./BASE_URL";
import { parseDevpostProjects } from "./parseDevpostProjects";

interface UseDevpostProjectsOptions {
  username?: string;           // Devpost username (profile path)
  ttlMs?: number;              // cache TTL
  cacheKey?: string;           // override cache key
  forceFresh?: boolean;        // skip cache on first load
}

interface DevpostHookState {
  projects: DevpostProject[];
  loading: boolean;
  error: string | null;
  lastUpdated: number | null;   // epoch ms when cache stored
  refresh: () => Promise<void>;
}

const DEFAULT_TTL = 6 * 60 * 60 * 1000;

const DEFAULT_USERNAME = "vaporjawn";

interface CacheEnvelope {
  fetchedAt: number;
  projects: DevpostProject[];
  version: number;
}

const CACHE_VERSION = 1;

/**
 * Loads a user's Devpost projects by fetching and parsing their Devpost profile page, with a versioned localStorage cache.
 *
 * @param options - Username, cache lifetime, cache key and whether to skip the cache
 * @returns The projects with loading, error and last-updated state and a `refresh` function
 */
export const useDevpostProjects = (options: UseDevpostProjectsOptions = {}): DevpostHookState => {
  const {
    username = DEFAULT_USERNAME,
    ttlMs = DEFAULT_TTL,
    cacheKey = `devpost_projects_${username}`,
    forceFresh = false,
  } = options;

  const [projects, setProjects] = useState<DevpostProject[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);

  const inFlightRef = useRef<Promise<void> | null>(null);

  const load = useCallback(async (opts?: { bypassCache?: boolean; background?: boolean }) => {
    const { bypassCache = false, background = false } = opts || {};
    if (inFlightRef.current) return inFlightRef.current;

    /**
     * Uses the cached project list while it is fresh; otherwise fetches and parses the Devpost page and caches the result.
     */
    const exec = async () => {
      try {
        if (!background) {
          setLoading(true);
          setError(null);
        }
        const now = Date.now();
        if (!bypassCache) {
          try {
            const raw = localStorage.getItem(cacheKey);
            if (raw) {
              const parsed: CacheEnvelope = JSON.parse(raw);
              if (parsed.version === CACHE_VERSION) {
                const age = now - parsed.fetchedAt;
                if (age < ttlMs) {
                  setProjects(parsed.projects);
                  setLastUpdated(parsed.fetchedAt);
                  setLoading(false);
                  return; // Fresh cache, no fetch
                } else {
                  // Serve stale immediately, then background refresh
                  setProjects(parsed.projects);
                  setLastUpdated(parsed.fetchedAt);
                  // Proceed to fetch fresh (do not return)
                }
              }
            }
          } catch {
            // Corrupt cache - ignore
          }
        }

        const profileUrl = `${BASE_URL}/${encodeURIComponent(username)}`;
  const res = await fetch(profileUrl, { credentials: "omit" });
        if (!res.ok) throw new Error(`Devpost fetch failed: ${res.status}`);
        const html = await res.text();
        const parsed = parseDevpostProjects(html);

        // Persist cache
        const envelope: CacheEnvelope = { fetchedAt: now, projects: parsed, version: CACHE_VERSION };
        try {
          localStorage.setItem(cacheKey, JSON.stringify(envelope));
        } catch { /* ignore quota errors */ }

        setProjects(parsed);
        setLastUpdated(now);
      } catch (err) {
        if (!background) setError((err as Error).message || "Unknown error fetching Devpost projects");
      } finally {
        if (!background) setLoading(false);
      }
    };

    const p = exec();
    inFlightRef.current = p.finally(() => { inFlightRef.current = null; });
    return p;
  }, [cacheKey, ttlMs, username]);

  // Initial load with optional cache skip
  useEffect(() => {
    load({ bypassCache: forceFresh });
    // Background revalidation if we served stale cache
    const raw = localStorage.getItem(cacheKey);
    if (raw && !forceFresh) {
      try {
        const parsed: CacheEnvelope = JSON.parse(raw);
        if (parsed.version === CACHE_VERSION) {
          const age = Date.now() - parsed.fetchedAt;
          if (age >= ttlMs) {
            // Stale - perform background refresh
            load({ bypassCache: true, background: true });
          }
        }
      } catch {/* ignore */}
    }
  }, [cacheKey, forceFresh, load, ttlMs]);

  const refresh = useCallback(async () => {
    await load({ bypassCache: true });
  }, [load]);

  return { projects, loading, error, lastUpdated, refresh };
};
