import { vi } from "vitest";
import { useGithubRepos } from "../../../../hooks/useGithubRepos";

/**
 * Sets what the mocked useGithubRepos hook returns. The calling test file must
 * mock the hook module with vi.mock first.
 *
 * @param state Fields to override on top of an idle, empty result.
 */
export const mockGithubRepos = (
  state: Partial<ReturnType<typeof useGithubRepos>>
) =>
  (useGithubRepos as ReturnType<typeof vi.fn>).mockReturnValue({
    repos: [],
    loading: false,
    error: null,
    refresh: vi.fn(),
    lastUpdated: null,
    ...state,
  });
