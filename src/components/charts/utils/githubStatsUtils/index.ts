/**
 * Pure helpers that turn raw `GithubRepo[]` (from `useGithubRepos`) into the
 * aggregate shapes `GitHubStatsChart` renders: summary stats and a
 * per-language repo-count distribution.
 *
 * Kept separate from `GitHubStatsChart.tsx` and from `homePage.tsx` so the
 * aggregation logic is independently testable without rendering React or
 * hitting the network.
 *
 * @module components/charts/utils/githubStatsUtils
 */
export type { RepoStats } from "./RepoStats";
export type { LanguageSlice } from "./LanguageSlice";
export { computeRepoStats } from "./computeRepoStats";
export { computeLanguageDistribution } from "./computeLanguageDistribution";
export { profileToRepoStats } from "./profileToRepoStats";
export { profileToLanguageSlices } from "./profileToLanguageSlices";
