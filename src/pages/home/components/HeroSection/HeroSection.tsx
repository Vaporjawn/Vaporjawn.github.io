/**
 * @module pages/home/components/HeroSection
 * @description
 * Main hero banner orchestrator for the homepage.
 * Composes HeroContent and HeroProfile subcomponents with responsive grid layout.
 * Features parallax background, animations, and theme-aware styling.
 *
 * @example
 * ```tsx
 * import { HeroSection } from './components/HeroSection';
 *
 * <HeroSection background={backgroundGradient} />
 * ```
 */

import React from "react";
import { Box, Grid } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import type { HeroSectionProps } from "./types";
import { HeroContent } from "./HeroContent";
import { HeroProfile } from "./HeroProfile";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - Jest will mock these via moduleNameMapper
import profileImage from "../../../../assets/profile-picture.jpeg";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - Jest will mock these via moduleNameMapper
import profileImageWebP from "../../../../assets/profile-picture.webp";

/**
 * HeroSection Component
 *
 * Main hero banner component that orchestrates profile image and text content sections.
 * Implements responsive 8/4 column grid layout with parallax background effects.
 *
 * Features:
 * - Responsive layout (stacked on mobile, side-by-side on desktop)
 * - Parallax background with multiple layers
 * - Theme-aware shadow and styling
 * - Staggered entrance animations via subcomponents
 *
 * @component
 * @param {HeroSectionProps} props - Component props
 * @param {string} props.background - Background CSS string with gradient and images
 * @returns {JSX.Element} Rendered hero section
 *
 * @example
 * ```tsx
 * const background = 'linear-gradient(...), url(...), url(...)';
 * <HeroSection background={background} />
 * ```
 */
// Defaults match the site's real positioning (src/data/portfolio.json) so a caller
// that forgets to pass these still gets the correct, current-title copy rather than
// silently reverting to old generic placeholder text.
const DEFAULT_NAME = "Victor Williams";
const DEFAULT_TITLE = "Senior Full Stack Software Engineer";
const DEFAULT_BIO =
  "Senior Full Stack Software Engineer with 9+ years building and leading full-stack platforms across fintech, legal tech, and marketplace industries.";

/**
 * Home page hero section.
 *
 * @param props - Background style, and optional name, title and bio text overriding the defaults
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  background,
  name = DEFAULT_NAME,
  title = DEFAULT_TITLE,
  bio = DEFAULT_BIO,
}) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: "relative",
        // clamp()-based sizing scales continuously with viewport width
        // instead of jumping only at the xs/md breakpoint, so a 320px
        // phone gets noticeably tighter spacing than a 599px one rather
        // than both getting the same "xs" value.
        mb: "clamp(2rem, 5vw, 3rem)",
        borderRadius: 4,
        overflow: "hidden",
        px: "clamp(1rem, 5vw, 3rem)",
        py: "clamp(1.5rem, 6vw, 4rem)",
        minHeight: { xs: "clamp(260px, 62vw, 420px)", md: 480 },
        background,
        backgroundSize: "cover, cover, cover",
        backgroundPosition: "center, center, center",
        backgroundRepeat: "no-repeat, no-repeat, no-repeat",
        backgroundAttachment: { xs: "scroll", md: "fixed" },
        boxShadow:
          theme.palette.mode === "dark"
            ? `0 10px 40px ${theme.palette.primary.main}40`
            : `0 10px 40px ${theme.palette.primary.main}30`,
      }}
    >
      <Grid
        container
        spacing={{ xs: 2, md: 4 }}
        sx={{
          alignItems: "flex-start",
          position: "relative",
          zIndex: 1,
          flexDirection: { xs: "column", md: "row" },
          flexWrap: { xs: "wrap", md: "nowrap" }
        }}>
        {/* Content Section - Name, Title, Bio, Social Links */}
        <Grid
          size={{ xs: 12, md: 8 }}
          sx={{
            width: { xs: "100%", md: "66.666%" },
            maxWidth: { xs: "100%", md: "66.666%" },
            flexBasis: { xs: "100%", md: "66.666%" },
          }}
        >
          <HeroContent name={name} title={title} bio={bio} />
        </Grid>

        {/* Profile Image Section */}
        <Grid
          size={{ xs: 12, md: 4 }}
          sx={{
            width: { xs: "100%", md: "33.333%" },
            maxWidth: { xs: "100%", md: "33.333%" },
            flexBasis: { xs: "100%", md: "33.333%" },
            // On phones the photo comes first, above the name.
            order: { xs: -1, md: 2 },
            alignSelf: { xs: "flex-start", md: "center" },
          }}
        >
          <HeroProfile
            src={profileImage}
            srcWebP={profileImageWebP}
            alt="Victor Williams - Software Engineer"
          />
        </Grid>
      </Grid>
    </Box>
  );
};
