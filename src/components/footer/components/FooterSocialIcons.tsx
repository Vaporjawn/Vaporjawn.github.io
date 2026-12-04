import React from "react";
import { Box, Typography } from "@mui/material";
import { socialLinks } from "../../../data/socialLinks";
import { socialGroups } from "../constants";
import { FooterSocialIcon } from "./FooterSocialIcon";

/**
 * The footer's social icons, clustered by group (code, social, connect). Clusters are centered
 * on mobile and left-aligned from md up, matching the footer columns above.
 *
 * @returns The grouped icon rows
 */
export const FooterSocialIcons: React.FC = () => (
  <Box
    sx={{
      display: "flex",
      flexWrap: "wrap",
      gap: { xs: 2, md: 4 },
      justifyContent: { xs: "center", md: "flex-start" },
    }}
  >
    {socialGroups.map(({ group, label }) => {
      const links = socialLinks.filter((link) => link.group === group);
      if (links.length === 0) return null;
      return (
        <Box
          key={group}
          role="group"
          aria-label={label}
          sx={{ display: "flex", flexDirection: "column", alignItems: { xs: "center", md: "flex-start" } }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "common.white",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              mb: 0.5,
            }}
          >
            {label}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, justifyContent: { xs: "center", md: "flex-start" } }}>
            {links.map((link) => (
              <FooterSocialIcon key={link.key} link={link} />
            ))}
          </Box>
        </Box>
      );
    })}
  </Box>
);
