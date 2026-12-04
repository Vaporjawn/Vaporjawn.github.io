/**
 * @module pages/home/utils/backgroundUtils
 * @description
 * Utility functions for generating parallax background effects on homepage.
 * Provides consistent background styling across HeroSection and CallToActionSection.
 *
 * @example
 * ```tsx
 * import { createParallaxBackground } from './utils/backgroundUtils';
 *
 * const background = createParallaxBackground({
 *   isDark: true,
 *   primaryColor: theme.palette.primary.main,
 *   skylinePath: '/philadelphia-skyline.jpg',
 *   bannerImage: heroBanner
 * });
 * ```
 */

/**
 * Configuration for parallax background generation
 */
export interface ParallaxBackgroundConfig {
  /** Whether dark mode is active */
  isDark: boolean;
  /** Primary theme color for gradient overlay */
  primaryColor: string;
  /** Path to skyline background image (optional) */
  skylinePath?: string;
  /** Path to banner background image */
  bannerImage: string;
}
