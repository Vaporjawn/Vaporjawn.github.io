/**
 * Canonicalizes a repository URL for matching: host plus path, lowercased,
 * without a trailing ".git" or slash.
 *
 * @param url Repository URL, possibly missing.
 */
export const canonicalRepo = (url?: string | null): string | undefined => {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    const path = (parsed.host + parsed.pathname)
      .replace(/\.git$/i, "")
      .replace(/\/$/, "");
    return path.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
};
