import React from "react";
import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { legalLinks } from "../constants";
import { FooterLink, LegalSection } from "../styledComponents";

interface FooterLegalRowProps {
  /** Name shown in the copyright line */
  name: string;
}

/**
 * Bottom row of the footer: copyright line and the legal links.
 *
 * @param props - Name for the copyright line
 * @returns The legal row
 */
export const FooterLegalRow: React.FC<FooterLegalRowProps> = ({ name }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexDirection: isMobile ? "column" : "row",
        gap: isMobile ? 2 : 4,
        width: "100%",
      }}
    >
      <Typography
        variant="body2"
        sx={{ color: "common.white", fontWeight: 500, fontSize: "0.875rem" }}
      >
        © {new Date().getFullYear()} {name}. All rights reserved.
      </Typography>

      <LegalSection>
        {legalLinks.map((link, index) => (
          <React.Fragment key={link.path}>
            <FooterLink component={RouterLink} to={link.path} sx={{ display: "inline" }}>
              {link.label}
            </FooterLink>
            {index < legalLinks.length - 1 && (
              <Typography
                variant="body2"
                aria-hidden="true"
                sx={{
                  color: "common.white",
                  display: { xs: "none", sm: "inline" },
                  fontWeight: 500,
                }}
              >
                •
              </Typography>
            )}
          </React.Fragment>
        ))}
      </LegalSection>
    </Box>
  );
};
