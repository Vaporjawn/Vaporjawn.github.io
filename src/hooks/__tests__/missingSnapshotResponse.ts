/**
 * The response a static host gives for a missing data file: the HTML fallback page with status 200.
 *
 * @returns A promise of the response stand-in
 */
export const missingSnapshotResponse = () =>
  Promise.resolve({ ok: true, status: 200, text: async () => "<!doctype html><html></html>" });
