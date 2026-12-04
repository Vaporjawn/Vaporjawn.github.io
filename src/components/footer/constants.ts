/**
 * Footer Constants
 * Static data for footer navigation, services, and legal links
 * @module components/footer/constants
 */

import type { SocialLinkGroup } from "../../data/socialLinks";

/** Contact address used when the portfolio data has none. */
export const DEFAULT_EMAIL = "victor.williams.dev@gmail.com";

/** Name used in the copyright line when the portfolio data has none. */
export const DEFAULT_NAME = "Victor Williams";

/** Bio shown in the footer when the portfolio data has none. */
export const DEFAULT_BIO =
  "Technology leader and full-stack engineer with a track record of scaling engineering teams and shipping enterprise-grade products.";

/**
 * Navigation link configuration
 */
export interface NavLink {
  /** Display label for the link */
  label: string;
  /** Route path */
  path: string;
}

/**
 * Quick navigation links displayed in footer
 * Links to main sections of the application
 */
export const quickLinks: NavLink[] = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Blog", path: "/blog" },
  { label: "Services", path: "/services" },
  { label: "Contact", path: "/contact" },
  { label: "Resume", path: "/resume" },
  { label: "Activity", path: "/activity" },
];

/**
 * Service offerings displayed in footer
 * Each entry links to the package card on /services that covers it
 */
export const services: NavLink[] = [
  { label: "Web Development", path: "/services#development" },
  { label: "React Development", path: "/services#development" },
  { label: "TypeScript Solutions", path: "/services#development" },
  { label: "Cloud Solutions", path: "/services#development" },
  { label: "API Development", path: "/services#development" },
  { label: "Technical Consulting", path: "/services#consultation" },
  { label: "UI/UX Design", path: "/services#development" },
  { label: "Portfolio Development", path: "/services#development" },
];

/**
 * Order and headings of the clusters the footer's social icons are shown in
 */
export const socialGroups: { group: SocialLinkGroup; label: string }[] = [
  { group: "code", label: "Code" },
  { group: "social", label: "Social" },
  { group: "connect", label: "Connect" },
];

/**
 * Legal and informational links displayed in footer
 * Links to policies and frequently asked questions
 */
export const legalLinks: NavLink[] = [
  { label: "FAQs", path: "/contact#faq" },
  { label: "Privacy Policy", path: "/privacy" },
  { label: "Terms of Service", path: "/terms" },
];
