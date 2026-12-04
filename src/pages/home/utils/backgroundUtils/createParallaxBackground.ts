import type { ParallaxBackgroundConfig } from "./ParallaxBackgroundConfig";

/**
 * Creates a multi-layer parallax background with gradient overlay
 *
 * Generates CSS background string with:
 * - Gradient overlay (light or dark mode)
 * - Optional skyline image layer
 * - Banner image as base layer
 *
 * Supports seamless theme transitions and consistent visual identity
 * across hero and call-to-action sections.
 *
 * @param config - Background configuration object
 * @returns CSS background string with layered images
 *
 * @example
 * ```tsx
 * // Dark mode with skyline
 * const darkBg = createParallaxBackground({
 *   isDark: true,
 *   primaryColor: '#1976d2',
 *   skylinePath: '/skyline.jpg',
 *   bannerImage: banner
 * });
 *
 * // Light mode without skyline
 * const lightBg = createParallaxBackground({
 *   isDark: false,
 *   primaryColor: '#1976d2',
 *   bannerImage: banner
 * });
 * ```
 */
export const createParallaxBackground = ({
  isDark,
  primaryColor,
  skylinePath,
  bannerImage,
}: ParallaxBackgroundConfig): string => {
  // Build gradient overlay based on theme mode
  const gradientOverlay = isDark
    ? `linear-gradient(135deg, rgba(8,8,18,0.55) 0%, rgba(18,0,36,0.65) 55%, ${primaryColor}20 100%)`
    : `linear-gradient(135deg, rgba(255,255,255,0.62) 0%, rgba(250,250,255,0.70) 55%, ${primaryColor}15 100%)`;

  // Build image layers array
  const imageLayers: string[] = [];

  // Add skyline if provided
  if (skylinePath) {
    imageLayers.push(`url(${skylinePath})`);
  }

  // Always add banner as base layer
  imageLayers.push(`url(${bannerImage})`);

  // Combine gradient with image layers
  return [gradientOverlay, ...imageLayers].join(", ");
};
