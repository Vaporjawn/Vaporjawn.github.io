/**
 * Reports a virtual page view to Hotjar for single-page-app navigation.
 *
 * @param path - The new route path
 */
export const trackHotjarPageView = (path: string): void => {
  if (!window.hj) return;

  window.hj("stateChange", path);
};
