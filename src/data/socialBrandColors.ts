// Centralized brand color definitions for social / contact icons.
// light = default for light theme; dark = default for dark theme
// Optional hover* overrides allow brand-compliant or accessible contrast adjustments.
// Fallback: if hover not supplied we derive by lightening/darkening in component logic.

export type SocialBrandKey =
  | "github"
  | "gitlab"
  | "linkedin"
  | "x"
  | "twitter"
  | "bluesky"
  | "email"
  | "resume"
  | "npm"
  | "devpost"
  | "buymeacoffee"
  | "reddit"
  | "threads"
  | "calendly";

export interface BrandColorSpec {
  light: string;
  dark: string;
  hoverLight?: string;
  hoverDark?: string;
  // Whether we should keep original asset colors (for raster / svg logos) and not tint parent
  preserveAsset?: boolean;
}

export const brandColors: Record<SocialBrandKey, BrandColorSpec> = {
  github: {
    light: "#181717",
    dark: "#ffffff",
  },
  gitlab: {
    light: "#e24329",
    dark: "#fc6d26",
  },
  linkedin: {
    light: "#0A66C2",
    dark: "#0A66C2",
  },
  x: {
    light: "#000000",
    dark: "#ffffff",
  },
  twitter: {
    light: "#0c7bbd", // brand #1DA1F2 is 2.7:1 on the light page
    dark: "#1DA1F2",
  },
  bluesky: {
    light: "#0a7aff",
    dark: "#0a7aff",
    preserveAsset: true,
  },
  email: {
    light: "#444444",
    dark: "#ffffff",
  },
  resume: {
    light: "#5E35B1", // using theme violet-like accent (approx)
    dark: "#B39DDB",
  },
  npm: {
    light: "#CB3837",
    dark: "#CB3837",
    preserveAsset: true,
  },
  devpost: {
    light: "#003E54",
    dark: "#00A7C0",
    preserveAsset: true,
  },
  buymeacoffee: {
    // Brand yellow is about 1.3:1 on the light page, so light mode uses a deep amber (5.6:1 on #f5f5f5).
    light: "#7a5c00",
    dark: "#FFDD00",
    preserveAsset: true,
  },
  reddit: {
    light: "#FF4500",
    dark: "#FF4500",
  },
  threads: {
    light: "#000000",
    dark: "#FFFFFF",
  },
  calendly: {
    light: "#006BFF",
    dark: "#3D9EFF",
  },
};

/**
 * Looks up a social platform's brand color for the current theme mode.
 *
 * @param key - The platform
 * @param mode - Light or dark theme
 * @param hover - True to prefer the hover variant when the platform defines one
 * @returns The color, or `undefined` for an unknown platform
 */
export const getBrandColor = (
  key: SocialBrandKey,
  mode: "light" | "dark",
  hover = false
): string | undefined => {
  const spec = brandColors[key];
  if (!spec) return undefined;
  if (hover) {
    if (mode === "light" && spec.hoverLight) return spec.hoverLight;
    if (mode === "dark" && spec.hoverDark) return spec.hoverDark;
  }
  return mode === "dark" ? spec.dark : spec.light;
};
