import type { GithubRepo } from "../../../../hooks/useGithubRepos";
import { getTagColor } from "../../../../utils/tagColor";
import type { LanguageSlice } from "./LanguageSlice";

const OTHER_COLOR = "#858585";

/**
 * Buckets repos by primary language. By default every distinct language gets
 * its own slice, sorted by repo count descending — with 11 languages across
 * this account's repos at the time of writing, there's no real risk of an
 * unreadable chart, and lumping the tail into "Other" hid real information
 * (which language "Other" even meant) for no real space savings. Pass an
 * explicit `maxSlices` to opt back into top-N-plus-"Other" bucketing if the
 * account ever grows enough distinct languages for that to matter again.
 * Repos with no reported language (e.g. docs-only repos) are excluded
 * entirely.
 *
 * @example
 * ```ts
 * const { repos } = useGithubRepos();
 * const languageData = computeLanguageDistribution(repos); // every language, no cap
 * const top5 = computeLanguageDistribution(repos, 5); // top 5 + "Other"
 * ```
 */
export const computeLanguageDistribution = (
  repos: GithubRepo[],
  maxSlices = Infinity
): LanguageSlice[] => {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  if (counts.size === 0) return [];

  const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, maxSlices);
  const rest = sorted.slice(maxSlices);
  const otherCount = rest.reduce((sum, [, count]) => sum + count, 0);

  const slices: LanguageSlice[] = top.map(([name, count]) => ({
    name,
    value: count,
    color: getTagColor(name),
  }));

  if (otherCount > 0) {
    slices.push({ name: "Other", value: otherCount, color: OTHER_COLOR });
  }

  return slices;
};
