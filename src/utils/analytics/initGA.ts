const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || "";

/**
 * Loads the Google Analytics 4 gtag script and configures it with `VITE_GA_MEASUREMENT_ID`. Does nothing (with a console warning) on the server or when the measurement ID is missing. SRI is deliberately not used because Google serves dynamic script content; the CSP `script-src` allowlist and HTTPS protect the load instead.
 */
export const initGA = (): void => {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) {
    console.warn("Google Analytics not initialized: Missing measurement ID");
    return;
  }

  // Load GA4 script
  // Note: SRI (Subresource Integrity) is not used here because:
  // 1. GA script includes dynamic query parameters that change content
  // 2. Google frequently updates the script, making hash maintenance impractical
  // 3. CSP restricts script-src to trusted domains (www.googletagmanager.com)
  // 4. HTTPS ensures transport layer security
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.crossOrigin = "anonymous"; // Enable CORS for better error reporting
  document.head.appendChild(script);

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  /**
   * Standard Google `gtag` shim. It must stay a `function` expression because gtag.js expects the
   * `arguments` object itself (not an array of the arguments) to be pushed onto `dataLayer`.
   */
  window.gtag = function gtag(..._args) {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    send_page_view: false, // We'll send page views manually
  });

  console.log("Google Analytics initialized");
};
