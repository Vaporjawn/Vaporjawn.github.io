/**
 * Matches the messages browsers and bundlers produce when a lazily loaded
 * JavaScript chunk cannot be fetched (stale deploy, flaky network, offline).
 */
const CHUNK_LOAD_ERROR_PATTERN =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Loading chunk [\w-]+ failed|ChunkLoadError/i;

/**
 * Reports whether an error was caused by a failed dynamic import or chunk load,
 * which is fixed by reloading the page rather than by a code change.
 *
 * @param error - The thrown value to inspect.
 * @returns True when the error looks like a chunk load failure.
 */
export const isChunkLoadError = (error: unknown): boolean => {
  if (!(error instanceof Error)) {
    return false;
  }
  return (
    error.name === "ChunkLoadError" ||
    CHUNK_LOAD_ERROR_PATTERN.test(error.message)
  );
};
