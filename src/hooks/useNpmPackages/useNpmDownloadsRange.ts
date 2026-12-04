import { useQuery } from "@tanstack/react-query";
import { runLimited } from "../activityFetch/runLimited";
import { fetchNpmDownloadsRange } from "./fetchNpmDownloadsRange";

/**
 * Loads the last month of daily downloads for one package. Requests share the page-wide limit of four in flight, and a failure leaves the sparkline out rather than showing an error.
 *
 * @param name - Package name
 * @returns The daily counts, or null while loading or when unavailable
 */
export const useNpmDownloadsRange = (name: string): number[] | null => {
  const query = useQuery<number[], Error>({
    queryKey: ["npm-downloads-range", name],
    queryFn: () => runLimited(() => fetchNpmDownloadsRange(name)),
    staleTime: 6 * 60 * 60 * 1000,
    retry: 0,
  });
  return query.data ?? null;
};
