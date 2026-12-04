import { snapshotJson } from "./snapshotJson";

/**
 * A successful response for the snapshot file.
 *
 * @param generatedAt - ISO time the snapshot claims
 * @returns A promise of the response stand-in
 */
export const snapshotResponse = (generatedAt: string) =>
  Promise.resolve({ ok: true, status: 200, text: async () => snapshotJson(generatedAt) });
