import { logPageView as logFirestorePageView } from "../../services/analytics";

interface PageView {
  page_title: string;
  page_location: string;
  page_path: string;
}

/**
 * Reports a page view to Google Analytics and mirrors it to Firestore for the admin dashboard.
 *
 * @param pageData - Title, full location and path of the page that was viewed
 */
export const trackPageView = (pageData: PageView): void => {
  // Log to Google Analytics
  if (window.gtag) {
    window.gtag("event", "page_view", {
      page_title: pageData.page_title,
      page_location: pageData.page_location,
      page_path: pageData.page_path,
    });
  }

  // Log to Firebase Firestore for admin dashboard
  logFirestorePageView(pageData.page_path, pageData.page_title).catch((error) => {
    console.error("[Analytics] Failed to log page view to Firestore:", error);
  });
};
