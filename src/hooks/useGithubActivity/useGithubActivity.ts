import { useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { describeActivityError } from "../activityFetch/describeActivityError";
import type { ActivityData } from "./ActivityData";
import type { ContributionDay } from "./ContributionDay";
import { fetchGithubActivityData } from "./fetchGithubActivityData";
import type { GithubActivityItem } from "./GithubActivityItem";
import type { GithubActivityKind } from "./GithubActivityKind";
import { readGithubActivityCache } from "./readGithubActivityCache";
import { writeGithubActivityCache } from "./writeGithubActivityCache";

interface UseGithubActivityOptions {
  username?: string; // default vaporjawn
  perPage?: number; // default 30 (GitHub API default)
  cacheTtlMs?: number; // default 10m (events change more frequently than npm packages)
  includeTypes?: GithubActivityKind[]; // optional filter after normalization
  retry?: number | false; // retries after a failed request (default 1)
}

interface UseGithubActivityState {
  events: GithubActivityItem[];
  contributions: ContributionDay[];
  snapshotGeneratedAt: string | null;
  /** True only while there is no data to show yet */
  loading: boolean;
  /** True during any fetch, including a background refresh over cached data */
  refreshing: boolean;
  /** Banner text for the latest failure, null when the last fetch worked */
  error: string | null;
  /** When the data on screen was fetched (ms), 0 when there is none */
  dataUpdatedAt: number;
  /** Refetches; resolves when fresh data arrived and rejects when the fetch failed */
  refresh: () => Promise<void>;
}

const DEFAULT_USER = "vaporjawn";

const DEFAULT_TTL = 1000 * 60 * 10;

const DEFAULT_CACHE_KEY = "gh_activity_v1";

/**
 * Loads recent GitHub activity with TanStack Query. The last good result is kept in localStorage so a repeat visit paints at once and revalidates in the background; cached data stays available while a refetch runs or fails.
 *
 * @param options - Username, cache lifetime, event limit and retry count
 * @returns Events, contributions, loading flags, error text and an awaitable refresh
 */
export const useGithubActivity = (options: UseGithubActivityOptions = {}): UseGithubActivityState => {
  const {
    username = DEFAULT_USER,
    perPage = 30,
    cacheTtlMs = DEFAULT_TTL,
    includeTypes,
    retry = 1,
  } = options;
  const cacheKey = `${DEFAULT_CACHE_KEY}_${username}_${perPage}`;

  const query = useQuery<ActivityData, Error>({
    queryKey: ["github-activity", username, perPage],
    queryFn: async () => {
      const data = await fetchGithubActivityData(username, perPage);
      writeGithubActivityCache(cacheKey, data);
      return data;
    },
    staleTime: cacheTtlMs,
    retry,
    initialData: () => readGithubActivityCache(cacheKey)?.data,
    initialDataUpdatedAt: () => readGithubActivityCache(cacheKey)?.fetchedAt,
  });

  const { refetch } = query;
  const refresh = useCallback(async () => {
    await refetch({ throwOnError: true });
  }, [refetch]);

  const events = useMemo(() => {
    const all = query.data?.events ?? [];
    return includeTypes && includeTypes.length ? all.filter((e) => includeTypes.includes(e.kind)) : all;
  }, [query.data, includeTypes]);

  return {
    events,
    contributions: query.data?.contributions ?? [],
    snapshotGeneratedAt: query.data?.snapshotGeneratedAt ?? null,
    loading: query.isLoading,
    refreshing: query.isFetching,
    error: query.error ? describeActivityError(query.error, query.dataUpdatedAt || undefined, "GitHub") : null,
    dataUpdatedAt: query.dataUpdatedAt,
    refresh,
  };
};
