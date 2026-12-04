import type { GithubRepo } from "../../../../hooks/useGithubRepos";
import type { RepoStats } from "./RepoStats";

/**
 * Sums stars/forks and counts repos from a list of GitHub repos.
 *
 * @example
 * ```ts
 * const { repos } = useGithubRepos();
 * const stats = computeRepoStats(repos);
 * ```
 */
export const computeRepoStats = (repos: GithubRepo[]): RepoStats => {
  return repos.reduce(
    (acc, repo) => ({
      totalStars: acc.totalStars + repo.stargazersCount,
      totalForks: acc.totalForks + repo.forksCount,
      totalRepos: acc.totalRepos + 1,
    }),
    { totalStars: 0, totalForks: 0, totalRepos: 0 }
  );
};
