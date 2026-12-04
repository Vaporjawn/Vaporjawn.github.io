/**
 * Hook for creating parallax backgrounds with theme awareness
 *
 * Provides memoized background generation that automatically responds
 * to theme changes while maintaining performance optimization.
 *
 * @param config - Background configuration (without isDark, derived from theme)
 * @returns Memoized CSS background string
 *
 * @example
 * ```tsx
 * import { useParallaxBackground } from './utils/backgroundUtils';
 *
 * const MyComponent = () => {
 *   const background = useParallaxBackground({
 *     bannerImage: heroBanner,
 *     skylinePath: DEFAULT_SKYLINE_PATH
 *   });
 *
 *   return <Box sx={{ background }} />;
 * };
 * ```
 */
export type { ParallaxBackgroundConfig } from "./ParallaxBackgroundConfig";
export { createParallaxBackground } from "./createParallaxBackground";
export { DEFAULT_SKYLINE_PATH } from "./DEFAULT_SKYLINE_PATH";
export { useParallaxBackground } from "./useParallaxBackground";
