/**
 * @module pages/about/components/AboutBioSection
 * @description
 * Bio section component for the About page, displaying personal information,
 * professional summary, and technical details about the website's stack.
 *
 * @example
 * ```tsx
 * import { AboutBioSection } from './components';
 *
 * <AboutBioSection
 *   portfolioData={portfolioData}
 * />
 * ```
 */

import React from "react";
import { Box, Chip, Link, Typography, Paper, useTheme } from "@mui/material";
import { PortfolioData } from "../../../contexts/PortfolioContext";
import {
  VaporwaveBlueGreen,
  VaporwavePink,
  VaporwavePurple,
} from "../../../colors";

/**
 * Props interface for AboutBioSection component
 *
 * @interface AboutBioSectionProps
 */
export interface AboutBioSectionProps {
  /**
   * Portfolio data containing personal information and bio
   * @type {PortfolioData | null}
   */
  portfolioData: PortfolioData | null;
}

/**
 * A tech badge shown under the bio, mirroring the GitHub profile README badges.
 */
interface TechBadge {
  label: string;
  background: string;
  color: string;
  href: string;
}

/**
 * Builds a GitHub repository-search link for a topic or language, matching the
 * links the GitHub profile README uses on its badges.
 */
const githubSearchUrl = (query: string): string =>
  `https://github.com/search?q=${encodeURIComponent(
    `user:Vaporjawn fork:false is:public ${query}`
  )}&type=repositories`;

/** Tech badges, in the order they appear on the GitHub profile README. */
const TECH_BADGES: TechBadge[] = [
  {
    label: "TypeScript",
    background: "#3178C6",
    color: "#fff",
    href: githubSearchUrl("language:TypeScript"),
  },
  {
    label: "React",
    background: "#20232a",
    color: "#61DAFB",
    href: githubSearchUrl("topic:react"),
  },
  {
    label: "Node.js",
    background: "#2f7d32",
    color: "#fff",
    href: githubSearchUrl("node in:name,description,topics"),
  },
  {
    label: "Go",
    background: "#00758f",
    color: "#fff",
    href: githubSearchUrl("language:Go"),
  },
  {
    label: "Python",
    background: "#3776ab",
    color: "#fff",
    href: githubSearchUrl("language:Python"),
  },
  {
    label: "C#/.NET",
    background: "#68217a",
    color: "#fff",
    href: githubSearchUrl("language:C#"),
  },
  {
    label: "AWS",
    background: "#232f3e",
    color: "#FF9900",
    href: githubSearchUrl("aws in:name,description,topics"),
  },
  {
    label: "Azure",
    background: "#0063b1",
    color: "#fff",
    href: githubSearchUrl("azure in:name,description,topics"),
  },
  {
    label: "Rust",
    background: "#b7410e",
    color: "#fff",
    href: githubSearchUrl("language:Rust"),
  },
  {
    label: "Swift",
    background: "#d93f1f",
    color: "#fff",
    href: githubSearchUrl("language:Swift"),
  },
];

/** "Currently" highlights, copied from the GitHub profile README. */
const HIGHLIGHTS: { icon: string; content: React.ReactNode }[] = [
  {
    icon: "🍎",
    content: "Currently building native Mac apps in Rust and Swift",
  },
  { icon: "🌐", content: "Looking to collaborate on web projects" },
  {
    icon: "🎧",
    content: (
      <>
        I make music as{" "}
        <Link
          href="https://vaporjawn.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Vaporjawn
        </Link>
      </>
    ),
  },
  {
    icon: "🌍",
    content: (
      <>
        I build tools for Esperanto at{" "}
        <Link
          href="https://esperantaskanaduko.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          esperantaskanaduko.com
        </Link>
      </>
    ),
  },
  { icon: "💬", content: "Ask me anything, I am happy to help" },
  { icon: "⚡️", content: "Fun fact: anything is possible" },
  {
    icon: "📫",
    content: (
      <>
        How to reach me:{" "}
        <Link href="mailto:victor.williams.dev@gmail.com">
          victor.williams.dev@gmail.com
        </Link>
      </>
    ),
  },
  {
    icon: "💖",
    content: (
      <>
        Like what I build?{" "}
        <Link
          href="https://github.com/sponsors/Vaporjawn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sponsor me on GitHub
        </Link>
      </>
    ),
  },
];

/**
 * AboutBioSection Component
 *
 * Displays the user's bio, personal information, and technical stack details
 * in a styled Paper container with gradient background effects.
 *
 * @component
 * @param {AboutBioSectionProps} props - Component props
 * @returns {JSX.Element} Rendered bio section
 *
 * @example
 * ```tsx
 * <AboutBioSection portfolioData={portfolioData} />
 * ```
 */
export const AboutBioSection: React.FC<AboutBioSectionProps> = ({
  portfolioData,
}) => {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        minWidth: 0,
        overflowWrap: "anywhere",
        p: { xs: 2.5, sm: 4, md: 5 },
        background: (theme) =>
          theme.palette.mode === "dark"
            ? `linear-gradient(145deg, ${VaporwavePurple}22, rgba(26,26,46,0.8) 45%, ${VaporwaveBlueGreen}14)`
            : `linear-gradient(145deg, ${VaporwavePurple}14, rgba(255,255,255,0.9) 45%, ${VaporwaveBlueGreen}10)`,
        backdropFilter: "blur(10px)",
        borderRadius: 4,
        border: (theme) =>
          `1px solid ${VaporwavePurple}${theme.palette.mode === "dark" ? "66" : "44"}`,
        boxShadow: (theme) =>
          `0 8px 32px ${VaporwavePurple}${theme.palette.mode === "dark" ? "30" : "20"}`,
        position: "relative",
        overflow: "hidden",
        // Vaporwave accent bar across the top of the card
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${VaporwavePink}, ${VaporwavePurple}, ${VaporwaveBlueGreen})`,
        },
        "& a:not(.MuiChip-root)": {
          color: VaporwavePink,
          textDecorationColor: `${VaporwavePink}80`,
          "&:hover": { color: VaporwaveBlueGreen },
        },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 3,
            fontSize: "clamp(1.75rem, 4vw, 3rem)",
            background: `linear-gradient(45deg, ${VaporwavePink}, ${VaporwavePurple}, ${VaporwaveBlueGreen})`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            textShadow: `0 0 20px ${VaporwavePurple}50`,
          }}
        >
          About
          <br />
          <Box component="span" sx={{ whiteSpace: "nowrap" }}>
            {portfolioData?.personalInfo.name || "Me"}
          </Box>{" "}
          <Box
            component="span"
            aria-hidden
            sx={{ WebkitTextFillColor: "initial" }}
          >
            👋🏽
          </Box>
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 1,
            mb: 3,
          }}
          aria-label="Technologies"
          role="list"
        >
          {TECH_BADGES.map((badge) => (
            <Chip
              key={badge.label}
              role="listitem"
              component="a"
              href={badge.href}
              target="_blank"
              rel="noopener noreferrer"
              clickable
              size="small"
              label={badge.label}
              sx={{
                borderRadius: 1,
                fontWeight: 600,
                backgroundColor: badge.background,
                color: badge.color,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  backgroundColor: badge.background,
                  transform: "translateY(-2px)",
                  boxShadow: `0 4px 14px ${VaporwavePurple}80`,
                },
              }}
            />
          ))}
        </Box>
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "1.05rem", md: "1.15rem" },
            lineHeight: 1.7,
            color: "text.secondary",
            mb: 3,
          }}
        >
          {portfolioData?.personalInfo.bio || (
            <>
              I'm a passionate developer focused on building interactive
              experiences, performant web interfaces, and accessible user
              journeys. I love working across the stack, experimenting with
              visual effects, and refining details that make digital products
              feel polished and intentional.
            </>
          )}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "1.05rem", md: "1.15rem" },
            lineHeight: 1.7,
            color: "text.secondary",
            mb: 3,
          }}
        >
          Outside of coding, I explore creative tech, gaming culture, design
          systems, and ways to elevate personal digital identity. This site
          evolves as an experimental canvas—showcasing projects, iterations, and
          ideas in motion.
        </Typography>
        <Box
          component="ul"
          sx={{
            display: "inline-block",
            textAlign: "left",
            listStyle: "none",
            m: 0,
            mb: 3,
            p: 0,
          }}
        >
          {HIGHLIGHTS.map(({ icon, content }) => (
            <Typography
              key={icon}
              component="li"
              variant="body1"
              sx={{ color: "text.secondary", lineHeight: 1.9 }}
            >
              <span aria-hidden="true">{icon}</span> {content}
            </Typography>
          ))}
        </Box>
        <Typography
          variant="body2"
          sx={{
            color: theme.palette.text.secondary,
            mt: 2,
            fontStyle: "italic",
          }}
        >
          This site is built with React, TypeScript, Vite, and Material-UI,
          featuring a custom theme and modern development practices.
        </Typography>
      </Box>
    </Paper>
  );
};

export default AboutBioSection;
