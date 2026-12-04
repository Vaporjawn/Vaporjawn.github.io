import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./App.css";
import { BrowserRouter, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Router from "./router.tsx";

/** Shared QueryClient for React Query server-state management */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 2,
    },
  },
});
import { initGA, trackPageView, initScrollTracking, initTimeTracking } from "./utils/analytics";
import { initSentry } from "./utils/errorTracking";
import { initPerformanceMonitoring, monitorLongTasks } from "./utils/performanceMonitoring";
import { registerServiceWorker, setupInstallPrompt } from "./utils/pwa";
import { initHotjar } from "./utils/hotjar";
import { initializeFirebase } from "./backend/firebase";

// Material Web Components imports removed - not currently used in the application
// import "@material/web/button/filled-button.js";
// import "@material/web/button/outlined-button.js";
// import "@material/web/checkbox/checkbox.js";

// Initialize Firebase services
try {
  console.log(`[App] Initializing Firebase... (Build timestamp: ${new Date().toISOString()})`);
  initializeFirebase({
    enableAnalytics: true,
    enableOfflinePersistence: true,
  });
  console.log("[App] Firebase initialized successfully");
} catch (error) {
  console.error("[App] Failed to initialize Firebase:", error);
  // Continue app initialization even if Firebase fails
}

// Initialize monitoring services
if (import.meta.env.PROD) {
  initSentry();
  initGA();
  initHotjar();
  initPerformanceMonitoring();
  monitorLongTasks();
  registerServiceWorker();
  setupInstallPrompt();
}

/**
 * Reports a page view to analytics on every route change.
 *
 * @param props - The app tree to render
 */
const AnalyticsWrapper = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();

  useEffect(() => {
    if (import.meta.env.PROD) {
      trackPageView({
        page_title: document.title,
        page_location: window.location.href,
        page_path: location.pathname,
      });

      // Initialize scroll depth tracking
      const cleanupScroll = initScrollTracking();

      // Initialize time on page tracking
      const cleanupTime = initTimeTracking();

      // Cleanup tracking on unmount
      return () => {
        if (cleanupScroll) cleanupScroll();
        if (cleanupTime) cleanupTime();
      };
    }
  }, [location]);

  return <>{children}</>;
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <BrowserRouter>
          <AnalyticsWrapper>
            <Router />
          </AnalyticsWrapper>
        </BrowserRouter>
      </HelmetProvider>
      {/* DevTools panel — tree-shaken from production builds automatically */}
      <ReactQueryDevtools initialIsOpen={false} buttonPosition="bottom-right" />
    </QueryClientProvider>
  </StrictMode>
);
