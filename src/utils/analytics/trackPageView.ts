interface PageView {
  page_title: string;
  page_location: string;
  page_path: string;
}

/**
 * Reports a page view to Google Analytics.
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

};
