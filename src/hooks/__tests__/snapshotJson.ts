/**
 * Builds the text of a valid activity snapshot with one commit event.
 *
 * @param generatedAt - ISO time the snapshot claims to be generated at
 * @returns JSON text
 */
export const snapshotJson = (generatedAt: string): string =>
  JSON.stringify({
    version: 1,
    generatedAt,
    events: [
      { id: "commit:1", kind: "push", repo: "Vaporjawn/site", message: "Fix the header", createdAt: "2026-12-03T10:00:00Z", url: "https://github.com/x/y/commit/1" },
    ],
    contributions: [{ date: "2026-12-03", count: 4 }],
  });
