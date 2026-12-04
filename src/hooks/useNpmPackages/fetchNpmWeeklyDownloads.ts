/**
 * Fetch weekly downloads for a package using npm downloads API.
 * Non-critical; failures are swallowed (we return undefined).
 */
export const fetchNpmWeeklyDownloads = async (pkgName: string): Promise<number | undefined> => {
  try {
    const resp = await fetch(`https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(pkgName)}`);
    if (!resp.ok) return undefined;
    const json = await resp.json();
    if (typeof json.downloads === "number") return json.downloads;
  } catch {
    // ignore
  }
  return undefined;
};
