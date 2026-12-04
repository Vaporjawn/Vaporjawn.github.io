import { vi } from "vitest";
import { matchesMediaQuery } from "./matchesMediaQuery";

/**
 * Makes window.matchMedia behave as if the viewport were the given width, so responsive components render their
 * desktop or compact layout in jsdom, which has no layout engine of its own.
 *
 * @param viewportWidth - The simulated viewport width in pixels
 */
export const mockViewport = (viewportWidth: number) => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: matchesMediaQuery(query, viewportWidth),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
};
