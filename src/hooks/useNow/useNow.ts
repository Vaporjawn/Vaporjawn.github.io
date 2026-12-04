import { useEffect, useState } from "react";

/**
 * Returns the current time in ms and re-renders on a fixed interval, so "5m ago" labels stay current with a single timer.
 *
 * @param intervalMs - Tick length in milliseconds (default 30 seconds)
 * @returns The current time, updated every tick
 */
export const useNow = (intervalMs = 30_000): number => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
};
