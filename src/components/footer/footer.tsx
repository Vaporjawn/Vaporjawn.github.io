/**
 * Footer Component
 * Main footer with brand info, navigation links, services, social icons and legal links
 * @module components/footer/Footer
 */

import React from "react";
import { Box, Divider, Grid } from "@mui/material";
import { usePortfolio } from "../../hooks/usePortfolioData";
import { FooterContainer } from "./styledComponents";
import {
  DEFAULT_BIO,
  DEFAULT_EMAIL,
  DEFAULT_NAME,
  quickLinks,
  services,
} from "./constants";
import { FooterBackToTop } from "./components/FooterBackToTop";
import { FooterBrand } from "./components/FooterBrand";
import { FooterLegalRow } from "./components/FooterLegalRow";
import { FooterNavColumn } from "./components/FooterNavColumn";
import { FooterNowStrip } from "./components/FooterNowStrip";
import { FooterOpenToWork } from "./components/FooterOpenToWork";
import { FooterRssLink } from "./components/FooterRssLink";
import { FooterSocialIcons } from "./components/FooterSocialIcons";

/**
 * Footer component composing the brand, navigation, social and legal sections
 *
 * @returns Footer component with multi-section layout
 */
const Footer: React.FC = () => {
  const portfolio = usePortfolio();
  const info = portfolio?.personalInfo;

  return (
    <FooterContainer component="footer">
      <Box
        sx={{
          maxWidth: "lg",
          mx: "auto",
          px: { xs: 2, sm: 3, md: 4 },
          width: "100%",
        }}
      >
        <Grid container spacing={{ xs: 2, md: 3 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <FooterBrand bio={info?.bio || DEFAULT_BIO} email={info?.email || DEFAULT_EMAIL} />
            <FooterOpenToWork />
          </Grid>
          <Grid size={{ xs: 12, md: 3.5 }}>
            <FooterNavColumn title="Quick Links" links={quickLinks} />
          </Grid>
          <Grid size={{ xs: 12, md: 3.5 }}>
            <FooterNavColumn title="Services" links={services} />
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.25)" }} />

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <FooterNowStrip />

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "center", md: "flex-end" },
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <FooterSocialIcons />
            <Box sx={{ display: "flex", gap: 1 }}>
              <FooterRssLink />
              <FooterBackToTop />
            </Box>
          </Box>

          <FooterLegalRow name={info?.name || DEFAULT_NAME} />
        </Box>
      </Box>
    </FooterContainer>
  );
};

export default Footer;
