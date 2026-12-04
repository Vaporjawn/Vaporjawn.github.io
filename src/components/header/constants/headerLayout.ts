/** Below this breakpoint the header shrinks to logo and theme control and navigation moves to the bottom bar. */
export const COMPACT_BREAKPOINT = "lg" as const;

/** Header height in pixels at each breakpoint; published to the page as the --header-height CSS variable. */
export const HEADER_HEIGHT = { xs: 56, md: 64, lg: 80 } as const;

/** Name of the CSS variable that carries the current header height. */
export const HEADER_HEIGHT_VAR = "--header-height";

/** Media query for screens roomy enough for the bar's optional extras: nav icons, larger text and the social icons. */
export const ROOMY_QUERY = "@media (min-width:1440px)";

/** Scroll distance in pixels within which the header always stays visible. */
export const HIDE_ON_SCROLL_THRESHOLD = 80;

/** Height in pixels of the mobile bottom navigation bar, not counting the device's safe area. */
export const MOBILE_BAR_HEIGHT = 56;
