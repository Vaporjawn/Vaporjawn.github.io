/**
 * Builds a minimal GitHub repo record for page tests.
 *
 * @param id Numeric repo id.
 * @param name Repo name.
 */
export const makeRepo = (id: number, name: string) => ({
  id,
  name,
  fullName: `vaporjawn/${name}`,
  description: `${name} description`,
  htmlUrl: `https://github.com/vaporjawn/${name}`,
  stargazersCount: 0,
  forksCount: 0,
  updatedAt: "2026-01-01T00:00:00Z",
});
