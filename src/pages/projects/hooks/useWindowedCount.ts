import { useCallback, useState } from "react";

/**
 * Tracks how many list items to render, growing by one page at a time. The count returns to a
 * single page whenever `resetKey` changes (a new filter, search or sort).
 *
 * @param resetKey Any string that changes when the list should start over.
 * @param pageSize Items per page.
 * @returns The current count and a function that adds a page.
 */
export const useWindowedCount = (
  resetKey: string,
  pageSize: number
): { count: number; showMore: () => void } => {
  const [state, setState] = useState({ key: resetKey, count: pageSize });
  const count = state.key === resetKey ? state.count : pageSize;
  const showMore = useCallback(
    () => setState({ key: resetKey, count: count + pageSize }),
    [resetKey, count, pageSize]
  );
  return { count, showMore };
};
