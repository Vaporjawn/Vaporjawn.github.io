const HOTJAR_SITE_ID = import.meta.env.VITE_HOTJAR_SITE_ID || "";

const HOTJAR_VERSION = import.meta.env.VITE_HOTJAR_VERSION || "6";

/**
 * Loads the Hotjar script for heatmaps and session recordings. Does nothing when `VITE_HOTJAR_SITE_ID` is missing or off the browser. SRI is not used for the same reasons as GA4; the CSP allowlist and HTTPS protect the load.
 */
export const initHotjar = (): void => {
  if (typeof window === "undefined" || !HOTJAR_SITE_ID) {
    console.warn("Hotjar not initialized: Missing site ID");
    return;
  }

  // Initialize Hotjar
  // Note: SRI not used for same reasons as GA4 (dynamic content, frequent updates)
  // Security enforced via CSP script-src whitelist and HTTPS
  const hjid = parseInt(HOTJAR_SITE_ID, 10);
  const hjsv = parseInt(HOTJAR_VERSION, 10);

  if (!window.hj) {
    /**
     * Command queue stand-in for `window.hj`: stores calls made before the Hotjar script has loaded, and the script replays them afterwards.
     */
    const queued = (..._args: unknown[]) => {
      (queued.q = queued.q || []).push(_args);
    };
    queued.q = [] as unknown[][];
    window.hj = queued;
  }
  window._hjSettings = { hjid, hjsv };

  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous"; // Enable CORS for better error reporting
  script.src = `https://static.hotjar.com/c/hotjar-${hjid}.js?sv=${hjsv}`;
  document.head.appendChild(script);

  console.log("Hotjar initialized");
};
