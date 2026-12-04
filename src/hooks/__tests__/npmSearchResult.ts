/**
 * Builds an npm search response for the given package names, newest first by date.
 *
 * @param names - Package names
 * @returns Search response body
 */
export const npmSearchResult = (names: string[]) => ({
  objects: names.map((name, idx) => ({
    package: {
      name,
      version: `1.0.${idx}`,
      description: `Desc ${name}`,
      date: new Date(Date.UTC(2026, 10, 30 - idx)).toISOString(),
      links: { npm: `https://www.npmjs.com/package/${name}` },
      keywords: [`k${idx}`],
    },
  })),
});
