import type { TrafficSource } from "../types";

/**
 * Classify traffic source based on referrer
 * @param referrer - Document referrer
 * @returns Traffic source classification
 */
export const classifyTrafficSource = (referrer: string): TrafficSource => {
  if (!referrer || referrer === window.location.origin) {
    return "direct";
  }

  const ref = referrer.toLowerCase();

  // Social media sources
  const socialDomains = [
    "facebook.com",
    "twitter.com",
    "linkedin.com",
    "instagram.com",
    "github.com",
    "reddit.com",
    "t.co", // Twitter shortened URLs
  ];

  if (socialDomains.some((domain) => ref.includes(domain))) {
    return "social";
  }

  // Search engines
  const searchDomains = ["google.com", "bing.com", "yahoo.com", "duckduckgo.com"];

  if (searchDomains.some((domain) => ref.includes(domain))) {
    return "search";
  }

  // Everything else is referral
  return "referral";
};
