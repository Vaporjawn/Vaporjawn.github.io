import { canonicalRepo } from "./canonicalRepo";

/**
 * URL of GitHub's generated social preview image for a repository, or undefined when the URL
 * is not a github.com repository. The site's CSP already allows https images.
 *
 * @param repoUrl Repository URL such as https://github.com/owner/name.
 */
export const getGithubPreviewImage = (repoUrl?: string): string | undefined => {
  const canonical = canonicalRepo(repoUrl);
  const match = canonical?.match(/^github\.com\/([^/]+)\/([^/]+)$/);
  if (!match) return undefined;
  return `https://opengraph.githubassets.com/1/${match[1]}/${match[2]}`;
};
