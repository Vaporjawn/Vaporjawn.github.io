import type { ProfileStats } from "../../../../hooks/useProfileStats";
import type { RepoStats } from "./RepoStats";

/**
 * Stars, forks and repository count for the stat cards, taken from the profile numbers so private
 * repositories are included.
 *
 * @param profile The published profile numbers.
 */
export const profileToRepoStats = (profile: ProfileStats): RepoStats => ({
  totalStars: profile.repositories.stars,
  totalForks: profile.repositories.forks,
  totalRepos: profile.repositories.total,
});
