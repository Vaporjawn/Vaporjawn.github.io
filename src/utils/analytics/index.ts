// Google Analytics 4 Integration
// Initialize with your GA4 Measurement ID
// Also logs analytics to Firebase Firestore for admin dashboard
export { initGA } from "./initGA";
export { trackPageView } from "./trackPageView";
export { trackEvent } from "./trackEvent";
export { trackProjectView } from "./trackProjectView";
export { trackProjectClick } from "./trackProjectClick";
export { trackResumeDownload } from "./trackResumeDownload";
export { trackContactFormSubmit } from "./trackContactFormSubmit";
export { trackSocialClick } from "./trackSocialClick";
export { trackThemeToggle } from "./trackThemeToggle";
export { trackSkillInteraction } from "./trackSkillInteraction";
export { trackScrollDepth } from "./trackScrollDepth";
export { trackTimeOnPage } from "./trackTimeOnPage";
export { trackCTAClick } from "./trackCTAClick";
export { trackNavigation } from "./trackNavigation";
export { trackSearch } from "./trackSearch";
export { trackFilter } from "./trackFilter";
export { trackBlogRead } from "./trackBlogRead";
export { trackCalendlyOpen } from "./trackCalendlyOpen";
export { trackNewsletterSignup } from "./trackNewsletterSignup";
export { trackErrorEncountered } from "./trackErrorEncountered";
export { trackExternalLink } from "./trackExternalLink";
export { trackVideoPlay } from "./trackVideoPlay";
export { trackFileDownload } from "./trackFileDownload";
export { initScrollTracking } from "./initScrollTracking";
export { initTimeTracking } from "./initTimeTracking";
declare global {
  interface Window {
    gtag?: (
      _command: string,
      _targetId: string | Date,
      _config?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}
