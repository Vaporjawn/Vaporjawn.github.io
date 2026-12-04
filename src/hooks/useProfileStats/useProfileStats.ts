import { useEffect, useState } from "react";
import { fetchProfileStats } from "./fetchProfileStats";
import type { ProfileStats } from "./ProfileStats";

/** How long a downloaded copy is reused before the file is read again. */
const MAX_AGE_MS = 60 * 60 * 1000;

/** The one in-flight or finished download shared by every component using the hook. */
const shared: { promise?: Promise<ProfileStats>; at: number } = { at: 0 };

/** Starts a download unless a recent one exists; a failed download is not kept. */
const load = (): Promise<ProfileStats> => {
  if (!shared.promise || Date.now() - shared.at > MAX_AGE_MS) {
    shared.at = Date.now();
    const promise = fetchProfileStats();
    shared.promise = promise;
    promise.catch(() => {
      if (shared.promise === promise) shared.promise = undefined;
    });
  }
  return shared.promise;
};

/**
 * The private-inclusive profile numbers (languages by lines of code, repository, star and fork
 * totals) the profile README is built from. They refresh on the profile repository's schedule and
 * are re-read at most once an hour; `data` stays undefined until loaded or if the file is
 * unavailable, so callers can fall back to the public GitHub API.
 */
export const useProfileStats = (): {
  data: ProfileStats | undefined;
  loading: boolean;
} => {
  const [state, setState] = useState<{
    data: ProfileStats | undefined;
    loading: boolean;
  }>({ data: undefined, loading: true });

  useEffect(() => {
    let cancelled = false;
    load().then(
      (data) => {
        if (!cancelled) setState({ data, loading: false });
      },
      () => {
        if (!cancelled) setState({ data: undefined, loading: false });
      }
    );
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
};
