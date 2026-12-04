/**
 * Builds a GitHub REST API repository record like the one the hook receives.
 *
 * @param id - Numeric repository id, also used in the name
 * @param fork - Whether the repository is a fork
 */
export const buildApiRepo = (id: number, fork = false) => ({
  id,
  name: `repo-${id}`,
  full_name: `me/repo-${id}`,
  description: null,
  html_url: `https://github.com/me/repo-${id}`,
  homepage: null,
  stargazers_count: 1,
  forks_count: 0,
  language: "TypeScript",
  topics: [],
  updated_at: "2026-01-01T00:00:00Z",
  pushed_at: "2026-01-01T00:00:00Z",
  fork,
});
