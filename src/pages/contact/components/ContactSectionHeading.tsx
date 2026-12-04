/**
 * @module pages/contact/components/ContactSectionHeading
 * @description
 * One heading style for every section of the Contact page, so the page reads as a single system
 * instead of four differently coloured titles.
 */

import React from "react";
import { Box, Typography, useTheme } from "@mui/material";

/**
 * Props for ContactSectionHeading
 */
interface ContactSectionHeadingProps {
  /** Heading text */
  title: string;
  /** One line of supporting copy shown under the title */
  subtitle?: string;
  /** Heading level to render; the page title is the only `h1` */
  level?: "h1" | "h2";
  /** Space below the block, in theme spacing units */
  spacing?: number;
}

/**
 * Centred gradient section heading with an optional subtitle.
 *
 * @param props - Title, optional subtitle, heading level and bottom spacing
 * @returns The heading block
 */
export const ContactSectionHeading: React.FC<ContactSectionHeadingProps> = ({
  title,
  subtitle,
  level = "h2",
  spacing = 3,
}) => {
  const theme = useTheme();
  const isPageTitle = level === "h1";

  return (
    <Box sx={{ textAlign: "center", mb: spacing }}>
      <Typography
        variant={isPageTitle ? "h3" : "h4"}
        component={level}
        sx={{
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: "-0.5px",
          fontSize: isPageTitle
            ? { xs: "1.9rem", md: "2.6rem" }
            : { xs: "1.4rem", md: "1.75rem" },
          background: `linear-gradient(60deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            mt: 0.75,
            mx: "auto",
            maxWidth: 640,
            color: theme.palette.text.secondary,
            fontSize: { xs: "0.95rem", md: "1.02rem" },
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};
