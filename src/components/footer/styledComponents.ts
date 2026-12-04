/**
 * Footer Styled Components
 * MUI styled components for footer layout and styling
 * @module components/footer/styledComponents
 */

import { Box, Typography, Link, IconButton } from "@mui/material";
import { keyframes, styled } from "@mui/material/styles";

/**
 * Custom styled image component for brand icons
 * Ensures square aspect ratio without stretching
 */
export const ImgIcon = styled("img")(() => ({
  width: 24,
  height: 24,
  display: "block",
  objectFit: "contain",
  aspectRatio: "1 / 1",
  // Prevent sub-pixel rendering blur in some browsers
  imageRendering: "-webkit-optimize-contrast",
}));

/**
 * Main footer container with gradient background
 * Full-width viewport bleed for edge-to-edge design
 */
export const FooterContainer = styled(Box)<{
  component?: React.ElementType;
}>(({ theme }) => ({
  position: "relative",
  width: "100%",
  // A dark scrim over the gradient keeps white text above WCAG AA contrast in both themes.
  background: `linear-gradient(rgba(12, 8, 32, 0.6), rgba(12, 8, 32, 0.6)),
    linear-gradient(135deg,
    ${theme.palette.secondary.main} 0%,
    ${theme.palette.primary.main} 50%,
    ${theme.palette.secondary.dark} 100%)`,
  padding: theme.spacing(4, 2),
  color: theme.palette.common.white,
  boxSizing: "border-box",
}));

/**
 * Footer section wrapper with responsive bottom margin
 * Provides consistent spacing between footer sections
 */
export const FooterSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4),
  [theme.breakpoints.up("md")]: {
    marginBottom: 0,
  },
}));

/**
 * Section title with gradient text effect
 * Uses vaporwave color palette for brand consistency
 */
export const FooterTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.2rem",
  letterSpacing: "0.05em",
  marginBottom: theme.spacing(2),
  background: `linear-gradient(45deg, ${theme.palette.vaporwave.pink}, ${theme.palette.vaporwave.purple})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textTransform: "uppercase",
}));

/**
 * Footer navigation link with hover animation
 * Includes horizontal slide effect on hover
 */
export const FooterLink = styled(Link)(({ theme }) => ({
  color: theme.palette.common.white,
  textDecoration: "none",
  fontSize: "0.9rem",
  fontWeight: 500,
  lineHeight: 2,
  transition: "all 0.3s ease",
  display: "block",
  "&:hover": {
    color: theme.palette.vaporwave.pink,
    transform: "translateX(4px)",
  },
})) as typeof Link;

/**
 * Brand name text with gradient and glow effect
 * Prominent display for site branding
 */
export const BrandText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.5rem",
  letterSpacing: "0.1em",
  background: `linear-gradient(45deg, ${theme.palette.vaporwave.green}, ${theme.palette.vaporwave.blueGreen}, ${theme.palette.vaporwave.pink})`,
  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textShadow: `0 0 20px ${theme.palette.vaporwave.blueGreen}50`,
  marginBottom: theme.spacing(1),
}));

/**
 * Props for styled icon button with brand colors
 * Supports custom brand colors and hover states
 */
export interface StyledIconButtonProps {
  /** Base brand color for the icon */
  $brandcolor?: string;
  /** Hover state color */
  $hovercolor?: string;
  /** Whether to preserve original asset colors (for logos) */
  $preserve?: boolean;
}

/**
 * Styled icon button for social media links
 * Supports brand-specific colors and hover effects
 */
export const StyledIconButton = styled(IconButton, {
  shouldForwardProp: (prop) =>
    prop !== "$brandcolor" && prop !== "$hovercolor" && prop !== "$preserve",
})<StyledIconButtonProps>(
  ({ theme, $brandcolor, $hovercolor, $preserve }) => ({
    color: $preserve
      ? theme.palette.common.white
      : $brandcolor || theme.palette.common.white,
    transition: "all 0.3s ease",
    backgroundColor: "rgba(255,255,255,0.08)",
    "&:hover": {
      color: $preserve
        ? $brandcolor || theme.palette.vaporwave.pink
        : $hovercolor || $brandcolor || theme.palette.vaporwave.pink,
      backgroundColor: "rgba(255,255,255,0.16)",
      transform: "translateY(-2px) scale(1.05)",
      boxShadow: `0 4px 15px ${theme.palette.vaporwave.purple}40`,
    },
  })
);

/**
 * Container for legal links with responsive layout
 * Horizontal on desktop, vertical on mobile
 */
export const LegalSection = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(2),
  flexWrap: "wrap",
  marginTop: theme.spacing(2),
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    gap: theme.spacing(1),
  },
}));

/** Soft expanding ring used by the live dot. */
const livePulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.55); }
  70% { box-shadow: 0 0 0 7px rgba(74, 222, 128, 0); }
  100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
`;

/**
 * Small green dot that pulses to signal live activity (used by the last-pushed pill).
 * The animation is switched off for visitors who prefer reduced motion.
 */
export const LiveDot = styled("span")({
  display: "inline-block",
  width: 8,
  height: 8,
  borderRadius: "50%",
  backgroundColor: "#4ade80",
  flexShrink: 0,
  animation: `${livePulse} 2s ease-out infinite`,
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
});

/**
 * Glass pill used to frame short pieces of footer information.
 * Matches the translucent tiles of the social icons.
 */
export const GlassPill = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: 10,
  padding: "6px 14px 6px 12px",
  borderRadius: 999,
  border: "1px solid rgba(255,255,255,0.18)",
  backgroundColor: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(6px)",
}));
