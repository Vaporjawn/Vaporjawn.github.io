import { vi } from "vitest";

/**
 * Builds the value a mocked useNpmPackages returns: one dated and one undated package, loaded, no error.
 *
 * @returns Mock hook state
 */
export const makeNpmState = () => ({
  packages: [
    { name: "dated", version: "1.0.0", description: "d", date: "2026-11-20T00:00:00Z", keywords: [] },
    { name: "undated", version: "1.0.0", description: "u", keywords: [] },
  ],
  loading: false,
  refreshing: false,
  error: null,
  dataUpdatedAt: Date.now(),
  refresh: vi.fn().mockResolvedValue(undefined),
});
