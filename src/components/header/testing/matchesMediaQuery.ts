/**
 * Evaluates the width and motion parts of a media query string for a viewport of the given width. Understands the
 * `(min-width:Npx)` and `(max-width:Npx)` conditions MUI's breakpoint helpers produce, joined with "and"; any other
 * condition (for example prefers-reduced-motion) counts as not matching.
 *
 * @param query - The media query, with or without a leading "@media"
 * @param viewportWidth - The simulated viewport width in pixels
 * @returns Whether the query matches
 */
export const matchesMediaQuery = (
  query: string,
  viewportWidth: number
): boolean =>
  query
    .replace(/^@media\s*/, "")
    .split(/\s+and\s+/)
    .every((condition) => {
      const min = condition.match(/\(min-width:\s*([\d.]+)px\)/);
      if (min) return viewportWidth >= Number(min[1]);
      const max = condition.match(/\(max-width:\s*([\d.]+)px\)/);
      if (max) return viewportWidth <= Number(max[1]);
      return false;
    });
