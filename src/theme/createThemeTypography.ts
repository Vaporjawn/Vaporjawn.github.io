import type { ThemeOptions } from "@mui/material/styles";

/**
 * System font stack. Lato and Inter were named in the old theme and stylesheet but neither was
 * ever loaded (no font link or @font-face), so visitors silently got the fallback anyway. The
 * system stack is what actually renders, needs no network request and fits the CSP.
 */
const FONT_STACK =
  "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif";

/**
 * Builds the typography scale: fluid headings and body, plus the subtitle, caption and overline
 * variants that previously fell back to MUI defaults with unrelated spacing.
 *
 * @returns The `typography` option for `createTheme`
 */
export const createThemeTypography = (): ThemeOptions["typography"] => ({
  fontFamily: FONT_STACK,
  h1: {
    fontWeight: 700,
    fontSize: "clamp(2rem, 5vw + 1rem, 3rem)", // Fluid: 2rem (mobile) → 3rem (desktop)
    lineHeight: 1.2,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  h2: {
    fontWeight: 700,
    fontSize: "clamp(1.75rem, 4vw + 0.5rem, 2.5rem)", // Fluid: 1.75rem → 2.5rem
    lineHeight: 1.3,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  h3: {
    fontWeight: 600,
    fontSize: "clamp(1.5rem, 3vw + 0.5rem, 2rem)", // Fluid: 1.5rem → 2rem
    lineHeight: 1.4,
    letterSpacing: "0.05em",
  },
  h4: {
    fontWeight: 600,
    fontSize: "clamp(1.25rem, 2vw + 0.5rem, 1.5rem)", // Fluid: 1.25rem → 1.5rem
    lineHeight: 1.4,
    letterSpacing: "0.05em",
  },
  h5: {
    fontWeight: 600,
    fontSize: "clamp(1.125rem, 1.5vw + 0.5rem, 1.25rem)", // Fluid: 1.125rem → 1.25rem
    lineHeight: 1.5,
    letterSpacing: "0.02em",
  },
  h6: {
    fontWeight: 600,
    fontSize: "clamp(1rem, 1vw + 0.5rem, 1.1rem)", // Fluid: 1rem → 1.1rem
    lineHeight: 1.5,
    letterSpacing: "0.02em",
  },
  subtitle1: {
    fontWeight: 500,
    fontSize: "clamp(1rem, 0.5vw + 0.8rem, 1.125rem)",
    lineHeight: 1.6,
    letterSpacing: "0.02em",
  },
  subtitle2: {
    fontWeight: 600,
    fontSize: "clamp(0.875rem, 0.5vw + 0.7rem, 1rem)",
    lineHeight: 1.6,
    letterSpacing: "0.02em",
  },
  body1: {
    fontSize: "clamp(0.9375rem, 0.5vw + 0.75rem, 1rem)", // Fluid: 0.9375rem → 1rem
    lineHeight: 1.75,
    letterSpacing: "0.02em",
  },
  body2: {
    fontSize: "clamp(0.8125rem, 0.5vw + 0.625rem, 0.875rem)", // Fluid: 0.8125rem → 0.875rem
    lineHeight: 1.6,
    letterSpacing: "0.01em",
  },
  caption: {
    fontSize: "0.75rem",
    lineHeight: 1.5,
    letterSpacing: "0.03em",
  },
  overline: {
    fontWeight: 700,
    fontSize: "0.75rem",
    lineHeight: 1.5,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
  },
  button: {
    fontWeight: 700,
    fontSize: "clamp(0.8125rem, 0.5vw + 0.625rem, 0.875rem)", // Fluid button text
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
});
