import type { ActivityEvent } from "../types";
import { localIso } from "./localIso";

/**
 * Builds an activity event for tests with sensible defaults (a GitHub push on 24 Nov 2026), overridable per field.
 *
 * @param overrides - Fields to change
 * @returns A complete event
 */
export const makeEvent = (overrides: Partial<ActivityEvent> = {}): ActivityEvent => ({
  id: `evt-${Math.random().toString(36).slice(2, 10)}`,
  createdAt: localIso(2026, 11, 24),
  message: "Pushed to main",
  kind: "push",
  source: "GitHub",
  repo: "Vaporjawn/site",
  url: "https://github.com/Vaporjawn/site",
  ...overrides,
});
