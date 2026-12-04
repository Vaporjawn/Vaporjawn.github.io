/**
 * Reports whether a URL points at github.com (a code repository page, such as
 * `https://github.com/owner/repo#readme`) rather than a live site.
 *
 * GitHub Pages hosts (`*.github.io`) are NOT treated as repository URLs.
 *
 * @param url - Candidate URL, possibly empty or unparseable.
 * @returns `true` only for a parseable URL whose host is `github.com` or `www.github.com`.
 */
export const isGithubRepoUrl = (url?: string | null): boolean => {
  if (!url) return false;
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host === "github.com" || host === "www.github.com";
  } catch {
    return false;
  }
};

export default isGithubRepoUrl;
