import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { runLimited } from "../activityFetch/runLimited";
import type { ActivityEvent } from "../../components/activity/types";
import { fetchNpmPackument } from "./fetchNpmPackument";
import type { NpmPackageNormalized } from "./NpmPackageNormalized";
import { packumentToEvents } from "./packumentToEvents";

/** Packages whose history is loaded. */
const MAX_PACKAGES = 10;

/** Most version events kept overall. */
const MAX_EVENTS = 40;

/**
 * Loads each package's registry history (one query per package, so a slow one never blocks the rest) and returns one publish event per version, newest first, capped at 40 overall.
 *
 * @param packages - Packages from the npm search
 * @returns Version publish events for every package that has loaded so far
 */
export const useNpmVersionEvents = (packages: NpmPackageNormalized[]): ActivityEvent[] => {
  const names = packages.slice(0, MAX_PACKAGES).map((p) => p.name);
  const results = useQueries({
    queries: names.map((name) => ({
      queryKey: ["npm-packument", name],
      queryFn: () => runLimited(() => fetchNpmPackument(name)),
      staleTime: 6 * 60 * 60 * 1000,
      retry: 0,
    })),
  });
  const signature = results.map((r) => r.dataUpdatedAt).join(",");
  const namesKey = names.join(",");
  return useMemo(
    () =>
      results
        .flatMap((r, i) => (r.data ? packumentToEvents(names[i], r.data) : []))
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, MAX_EVENTS),
    // `results` is a new array every render; its update times identify when the data changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [signature, namesKey]
  );
};
