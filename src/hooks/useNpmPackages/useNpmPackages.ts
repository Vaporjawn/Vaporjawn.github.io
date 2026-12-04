import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { describeActivityError } from "../activityFetch/describeActivityError";
import { fetchNpmPackages } from "./fetchNpmPackages";
import type { NpmPackageNormalized } from "./NpmPackageNormalized";
import { readNpmPackagesCache } from "./readNpmPackagesCache";
import { writeNpmPackagesCache } from "./writeNpmPackagesCache";

interface UseNpmPackagesOptions {
  maintainer?: string; // default: vaporjawn
  size?: number; // limit results (npm search default 20)
  cacheTtlMs?: number; // default 12h
  fetchDownloads?: boolean; // default true - enrich with weekly downloads
  retry?: number | false; // retries after a failed request (default 1)
}

interface UseNpmPackagesState {
  packages: NpmPackageNormalized[];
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

const DEFAULT_CACHE_KEY = "npm_packages_vaporjawn_v1";

const DEFAULT_TTL = 1000 * 60 * 60 * 12;

/**
 * Loads npm packages by maintainer with TanStack Query. The last good result is kept in localStorage so a repeat visit paints at once and revalidates in the background; cached data stays available while a refetch runs or fails.
 *
 * @param options - Maintainer, result size, cache lifetime, download enrichment and retry count
 * @returns Packages, loading flags, error text and an awaitable refresh
 */
export const useNpmPackages = (options: UseNpmPackagesOptions = {}): UseNpmPackagesState => {
  const {
    maintainer = "vaporjawn",
    size = 20,
    cacheTtlMs = DEFAULT_TTL,
    fetchDownloads = true,
    retry = 1,
  } = options;
  const cacheKey = `${DEFAULT_CACHE_KEY}_${maintainer}_${size}`;

  const query = useQuery<NpmPackageNormalized[], Error>({
    queryKey: ["npm-packages", maintainer, size, fetchDownloads],
    queryFn: async () => {
      const data = await fetchNpmPackages(maintainer, size, fetchDownloads);
      writeNpmPackagesCache(cacheKey, data);
      return data;
    },
    staleTime: cacheTtlMs,
    retry,
    initialData: () => readNpmPackagesCache(cacheKey)?.data,
    initialDataUpdatedAt: () => readNpmPackagesCache(cacheKey)?.fetchedAt,
  });

  const { refetch } = query;
  const refresh = useCallback(async () => {
    await refetch({ throwOnError: true });
  }, [refetch]);

  return {
    packages: query.data ?? [],
    loading: query.isLoading,
    refreshing: query.isFetching,
    error: query.error ? describeActivityError(query.error, query.dataUpdatedAt || undefined, "npm") : null,
    dataUpdatedAt: query.dataUpdatedAt,
    refresh,
  };
};
