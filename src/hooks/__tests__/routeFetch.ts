import { vi } from "vitest";

/**
 * Installs a global fetch stand-in that answers the snapshot URL and every other URL separately.
 *
 * @param routes - Handlers for the snapshot file and for the live API
 */
export const routeFetch = (routes: { snapshot: () => Promise<unknown>; live: () => Promise<unknown> }) => {
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) => (url.includes("data/activity.json") ? routes.snapshot() : routes.live()))
  );
};
