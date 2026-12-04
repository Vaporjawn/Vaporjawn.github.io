import { vi } from "vitest";

/**
 * Replaces window.matchMedia with a fake whose result the test controls, so a test can start with the operating
 * system preferring light or dark and then change its mind.
 *
 * @param initialMatches - Whether the media query matches at first
 * @returns A function that changes the match result and notifies every registered listener
 */
export const createMatchMediaController = (initialMatches: boolean) => {
  let matches = initialMatches;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    get matches() {
      return matches;
    },
    media: query,
    addEventListener: (
      _type: string,
      listener: (event: MediaQueryListEvent) => void
    ) => listeners.add(listener),
    removeEventListener: (
      _type: string,
      listener: (event: MediaQueryListEvent) => void
    ) => listeners.delete(listener),
  }));
  return (next: boolean) => {
    matches = next;
    listeners.forEach((listener) =>
      listener({ matches: next } as MediaQueryListEvent)
    );
  };
};
