/**
 * Builds a GitHub repository-search link for a topic or language, matching the
 * links the GitHub profile README uses on its badges.
 */
export const githubSearchUrl = (query: string): string =>
  `https://github.com/search?q=${encodeURIComponent(
    `user:Vaporjawn fork:false is:public ${query}`
  )}&type=repositories`;
