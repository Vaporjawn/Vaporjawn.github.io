import React from "react";
import { Link, Typography } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import { BrandText, FooterSection } from "../styledComponents";

interface FooterBrandProps {
  /** Short biography shown under the brand name */
  bio: string;
  /** Contact address used for the mailto link */
  email: string;
}

/**
 * Brand column of the footer: site name, short bio and the contact email link.
 *
 * @param props - Bio text and email address
 * @returns The brand column
 */
export const FooterBrand: React.FC<FooterBrandProps> = ({ bio, email }) => (
  <FooterSection>
    <BrandText variant="h3">Vaporjawn</BrandText>
    <Typography
      variant="body2"
      sx={{
        color: "common.white",
        mb: 2,
        mt: 0.5,
        lineHeight: 1.7,
        fontSize: "0.875rem",
        fontWeight: 400,
      }}
    >
      {bio}
    </Typography>
    <Link
      href={`mailto:${email}`}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        minHeight: { xs: 44, md: "auto" },
        color: "common.white",
        textDecoration: "none",
        fontSize: "0.9rem",
        fontWeight: 500,
        transition: "color 0.3s ease",
        "&:hover": { color: "vaporwave.blueGreen" },
      }}
    >
      <EmailIcon fontSize="small" />
      {email}
    </Link>
  </FooterSection>
);
