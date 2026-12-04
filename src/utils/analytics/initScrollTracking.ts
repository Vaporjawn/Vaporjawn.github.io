import { trackScrollDepth } from "./trackScrollDepth";

// Utility to track scroll depth automatically
let scrollDepthTracked = { 25: false, 50: false, 75: false, 100: false };

/**
 * Starts reporting scroll-depth milestones (25, 50, 75 and 100 percent) to Google Analytics, each once. Returns a cleanup function that removes the scroll listener, or nothing on the server.
 */
export const initScrollTracking = (): (() => void) | void => {
  if (typeof window === "undefined") return;

  /**
   * Computes how far down the page the visitor is and reports each depth milestone the first time it is passed.
   */
  const handleScroll = () => {
    const scrollPercentage = Math.round(
      (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
    );

    [25, 50, 75, 100].forEach((depth) => {
      if (scrollPercentage >= depth && !scrollDepthTracked[depth as keyof typeof scrollDepthTracked]) {
        scrollDepthTracked[depth as keyof typeof scrollDepthTracked] = true;
        trackScrollDepth(depth);
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  // Reset on navigation
  return () => {
    window.removeEventListener("scroll", handleScroll);
    scrollDepthTracked = { 25: false, 50: false, 75: false, 100: false };
  };
};
