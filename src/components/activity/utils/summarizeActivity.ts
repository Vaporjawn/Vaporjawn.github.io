import type { ActivityEvent, ActivitySummary } from "../types";

interface SummarizeInput {
  /** Every merged event */
  events: ActivityEvent[];
  /** npm packages with optional weekly downloads */
  packages: Array<{ weeklyDownloads?: number }>;
  /** True when the GitHub source failed and returned nothing */
  githubFailed: boolean;
  /** True when the npm source failed and returned nothing */
  npmFailed: boolean;
}

/**
 * Computes the numbers in the summary strip. A figure whose source failed with no data is null (shown as "No data") instead of a misleading 0.
 *
 * @param input - Events, packages and per-source failure flags
 * @returns The typed summary
 */
export const summarizeActivity = ({
  events,
  packages,
  githubFailed,
  npmFailed,
}: SummarizeInput): ActivitySummary => {
  const times = events
    .map((e) => new Date(e.createdAt).getTime())
    .filter((t) => !Number.isNaN(t));
  const githubEvents = events.filter((e) => e.source === "GitHub");
  const noGithub = githubFailed && githubEvents.length === 0;
  const downloads = packages
    .map((p) => p.weeklyDownloads)
    .filter((n): n is number => typeof n === "number");
  const noNpm = npmFailed && packages.length === 0;
  const noEvents = noGithub && noNpm && events.length === 0;
  return {
    lastActivityAt: times.length ? new Date(Math.max(...times)).toISOString() : null,
    eventCount: noEvents ? null : events.length,
    windowSince: times.length ? new Date(Math.min(...times)).toISOString() : null,
    repoCount: noGithub ? null : new Set(githubEvents.map((e) => e.repo).filter(Boolean)).size,
    packageCount: noNpm ? null : packages.length,
    weeklyDownloads: downloads.length ? downloads.reduce((a, b) => a + b, 0) : null,
    prsMerged: noGithub ? null : events.filter((e) => e.kind === "pr-merge").length,
  };
};
