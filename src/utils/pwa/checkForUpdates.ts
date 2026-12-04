/**
 * Asks the registered service worker to check for a new version.
 */
export const checkForUpdates = () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.ready.then((registration) => {
      registration.update();
    });
  }
};
