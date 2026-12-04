import { vi } from "vitest";
import { makeEvent } from "../../components/activity/__tests__/makeEvent";
import { localIso } from "../../components/activity/__tests__/localIso";

/**
 * Builds the value a mocked useGithubActivity returns: one merged PR and one star, loaded, no error.
 *
 * @returns Mock hook state
 */
export const makeGithubState = () => ({
  events: [
    makeEvent({ id: "m", kind: "pr-merge", message: "Merged PR #1", createdAt: localIso(2026, 11, 30, 9) }),
    makeEvent({ id: "s", kind: "star", message: "Starred other/repo", createdAt: localIso(2026, 11, 30, 8) }),
  ],
  contributions: [],
  loading: false,
  refreshing: false,
  error: null,
  dataUpdatedAt: Date.now(),
  snapshotGeneratedAt: null,
  refresh: vi.fn().mockResolvedValue(undefined),
});
