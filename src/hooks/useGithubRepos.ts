import { useCallback, useEffect, useRef, useState } from "react";

export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description?: string;
  htmlUrl: string;
  homepage?: string | null;
  stargazersCount: number;
  forksCount: number;
  language?: string | null;
  topics?: string[];
  updatedAt: string; // ISO timestamp
  pushedAt?: string; // last push
}

interface UseGithubReposOptions {
  username?: string;
  ttlMs?: number; // cache TTL
  cacheKey?: string;
  includeForks?: boolean; // default false
  perPage?: number; // default 100
}

interface GithubReposState {
  repos: GithubRepo[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
  lastUpdated: number | null;
}

// 3h TTL default
const DEFAULT_TTL = 1000 * 60 * 60 * 3;
const DEFAULT_USERNAME = "vaporjawn";

interface CacheEnvelope {
  fetchedAt: number;
  repos: GithubRepo[];
  version: number;
}
const CACHE_VERSION = 1;
const MAX_PAGES = 5; // safety cap: 5 x per_page repos

/**
 * Read and validate the cache envelope. Never throws: storage can be missing
 * (SSR/tests), blocked (Safari private mode, disabled cookies) or hold junk.
 */
function readCacheEnvelope(cacheKey: string): CacheEnvelope | null {
  try {
    const raw = window.localStorage?.getItem(cacheKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEnvelope;
    if (parsed.version !== CACHE_VERSION || !Array.isArray(parsed.repos)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function useGithubRepos(options: UseGithubReposOptions = {}): GithubReposState {
  const {
    username = DEFAULT_USERNAME,
    ttlMs = DEFAULT_TTL,
    cacheKey = `github_repos_${username}`,
    includeForks = false,
    perPage = 100,
  } = options;

  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const inFlightRef = useRef<boolean>(false);
  const hasReposRef = useRef<boolean>(false);

  const fetchRepos = useCallback(async (bypassCache = false) => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setError(null);
    if (!bypassCache) setLoading(true);
    try {
      const now = Date.now();
      if (!bypassCache) {
        const cached = readCacheEnvelope(cacheKey);
        if (cached) {
          setRepos(cached.repos);
          hasReposRef.current = cached.repos.length > 0;
          setLastUpdated(cached.fetchedAt);
          if (now - cached.fetchedAt < ttlMs) {
            setLoading(false);
            inFlightRef.current = false;
            return; // fresh cache
          }
          // stale: keep showing it and continue to refresh below
        }
      }

      // Using GitHub public API (unauthenticated) - subject to 60/hr rate limit for IP.
      // We fetch repositories sorted by updated desc for recency ordering.
      // Paginate so accounts with more than `perPage` repos are not truncated.
      const json: unknown[] = [];
      for (let page = 1; page <= MAX_PAGES; page++) {
        const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${perPage}&page=${page}&sort=updated&direction=desc`;
        const resp = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
        if (!resp.ok) {
          throw new Error(`GitHub repos fetch failed: ${resp.status}`);
        }
        const pageJson: unknown = await resp.json();
        if (!Array.isArray(pageJson)) throw new Error("Unexpected GitHub API response");
        json.push(...pageJson);
        if (pageJson.length < perPage) break;
      }

      interface GithubRepoApiShape {
        id: number;
        name: string;
        full_name: string;
        description?: string | null;
        html_url: string;
        homepage?: string | null;
        stargazers_count: number;
        forks_count: number;
        language?: string | null;
        topics?: string[];
        updated_at: string;
        pushed_at?: string;
        fork?: boolean;
      }

      let normalized: GithubRepo[] = (json as GithubRepoApiShape[]).map((r) => ({
        id: r.id,
        name: r.name,
        fullName: r.full_name,
        description: r.description ?? undefined,
        htmlUrl: r.html_url,
        homepage: r.homepage ?? undefined,
        stargazersCount: r.stargazers_count ?? 0,
        forksCount: r.forks_count ?? 0,
        language: r.language ?? undefined,
        topics: Array.isArray(r.topics) ? r.topics : undefined,
        updatedAt: r.updated_at,
        pushedAt: r.pushed_at,
      }));

      if (!includeForks) {
        // filter out forks
        normalized = normalized.filter((_, idx) => !(json as GithubRepoApiShape[])[idx].fork);
      }

      // Write cache
      try {
        const envelope: CacheEnvelope = { fetchedAt: now, repos: normalized, version: CACHE_VERSION };
        window.localStorage?.setItem(cacheKey, JSON.stringify(envelope));
      } catch { /* quota or blocked storage: ignore */ }

      setRepos(normalized);
      hasReposRef.current = normalized.length > 0;
      setLastUpdated(now);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Failed to load GitHub repositories";
      if (hasReposRef.current) {
        // Keep showing cached data, but leave a trace instead of failing silently.
        console.warn("[useGithubRepos] Refresh failed, serving cached repos:", message);
      } else {
        setError(message);
      }
    } finally {
      setLoading(false);
      inFlightRef.current = false;
    }
  }, [cacheKey, includeForks, perPage, ttlMs, username]);

  useEffect(() => {
    // fetchRepos serves a fresh cache, or serves stale data and revalidates.
    fetchRepos();
  }, [fetchRepos]);

  const refresh = useCallback(() => fetchRepos(true), [fetchRepos]);

  return { repos, loading, error, refresh, lastUpdated };
}

export default useGithubRepos;
