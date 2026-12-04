import React from "react";
import { Box, Chip, Typography, useMediaQuery, useTheme } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { legalLinks } from "../constants";
import { LegalSection } from "../styledComponents";

interface FooterLegalRowProps {
  /** Name shown in the copyright line */
  name: string;
}

/**
 * Bottom row of the footer: copyright line and the legal links as icon chips.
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

      <LegalSection sx={{ mt: 0 }}>
        {legalLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Chip
              key={link.path}
              component={RouterLink}
              to={link.path}
              clickable
              icon={Icon ? <Icon /> : undefined}
              label={link.label}
              sx={{
                color: "common.white",
                fontWeight: 500,
                height: { xs: 44, md: 36 },
                px: 0.5,
                bgcolor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.14)",
                transition: "all 0.3s ease",
                "& .MuiChip-icon": { color: "inherit" },
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.16)",
                  color: "vaporwave.pink",
                  transform: "translateY(-2px)",
                },
              }}
            />
          );
        })}
      </LegalSection>
    </Box>
  );
};
