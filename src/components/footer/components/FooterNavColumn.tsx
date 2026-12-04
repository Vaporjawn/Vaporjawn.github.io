import React, { useId } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Link as RouterLink } from "react-router-dom";
import type { NavLink } from "../constants";
import { FooterLink, FooterSection, FooterTitle } from "../styledComponents";

interface FooterNavColumnProps {
  /** Column heading */
  title: string;
  /** Links listed in the column */
  links: NavLink[];
}

/**
 * A titled column of footer links. On viewports below the md breakpoint it collapses into an
 * accordion (closed by default, links unmounted while closed so they are not tabbable);
 * from md up it renders the plain list.
 *
 * @param props - Column heading and links
 * @returns The link column
 */
export const FooterNavColumn: React.FC<FooterNavColumnProps> = ({ title, links }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const idBase = useId();

  const linkNodes = links.map((link) => (
    <FooterLink
      key={link.label}
      component={RouterLink}
      to={link.path}
      sx={{ display: "flex", alignItems: "center", gap: 1.25 }}
    >
      {link.icon && <link.icon aria-hidden="true" fontSize="small" sx={{ flexShrink: 0 }} />}
      {link.label}
    </FooterLink>
  ));

  if (!isMobile) {
    return (
      <FooterSection>
        <FooterTitle variant="h6">{title}</FooterTitle>
        <Box component="nav" aria-label={title}>
          {linkNodes}
        </Box>
      </FooterSection>
    );
  }

  return (
    <Accordion
      disableGutters
      elevation={0}
      square
      slotProps={{ transition: { unmountOnExit: true } }}
      sx={{
        bgcolor: "transparent",
        color: "common.white",
        backgroundImage: "none",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
        "&::before": { display: "none" },
      }}
    >
      <AccordionSummary
        id={`${idBase}-header`}
        aria-controls={`${idBase}-panel`}
        expandIcon={<ExpandMoreIcon sx={{ color: "common.white" }} />}
        sx={{ minHeight: 48, px: 0 }}
      >
        <FooterTitle variant="h6" sx={{ mb: 0 }}>
          {title}
        </FooterTitle>
      </AccordionSummary>
      <AccordionDetails id={`${idBase}-panel`} sx={{ px: 0, pt: 0 }}>
        <Box component="nav" aria-label={title}>
          {linkNodes}
        </Box>
      </AccordionDetails>
    </Accordion>
  );
};
