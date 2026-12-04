/**
 * @module pages/contact/components/FAQSection
 * @description
 * FAQ accordion section component for Contact page.
 * Displays frequently asked questions in an expandable accordion layout.
 *
 * @example
 * ```tsx
 * import { FAQSection } from './components';
 *
 * <FAQSection faqs={faqData} />
 * ```
 */

import React from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  useTheme,
  alpha,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";

import type { FAQ } from "../types";
import { ContactSectionHeading } from "./ContactSectionHeading";

/**
 * Props interface for FAQSection component
 *
 * @interface FAQSectionProps
 */
interface FAQSectionProps {
  /**
   * Array of FAQ items to display
   * @type {FAQ[]}
   */
  faqs: FAQ[];
}

/**
 * FAQSection Component
 *
 * Displays FAQs in an accordion layout with category chips.
 * Supports scroll-to-anchor functionality via the #faq hash.
 *
 * @component
 * @param {FAQSectionProps} props - Component props
 * @returns {JSX.Element} Rendered FAQ section
 *
 * @example
 * ```tsx
 * const faqs = [...];
 * <FAQSection faqs={faqs} />
 * ```
 */
export const FAQSection: React.FC<FAQSectionProps> = ({ faqs }) => {
  const theme = useTheme();
  const accent = theme.palette.primary.main;

  return (
    <Box
      id="faq"
      component="section"
      sx={{ mb: { xs: 4, md: 5 }, scrollMarginTop: "120px" }}
    >
      <ContactSectionHeading
        title="Frequently Asked Questions"
        subtitle="Find answers to common inquiries about my services and processes."
      />

      <Box sx={{ maxWidth: 900, mx: "auto" }}>
        {faqs.map((faq) => (
          <Accordion
            key={faq.question}
            disableGutters
            elevation={0}
            sx={{
              mb: 1,
              bgcolor: alpha(
                accent,
                theme.palette.mode === "dark" ? 0.07 : 0.04
              ),
              border: `1px solid ${alpha(accent, 0.2)}`,
              borderRadius: "12px !important",
              "&:before": { display: "none" },
              "&.Mui-expanded": {
                borderColor: alpha(accent, 0.5),
                boxShadow: `0 6px 20px ${alpha(accent, 0.15)}`,
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: accent }} />}
              sx={{
                minHeight: 52,
                "& .MuiAccordionSummary-content": {
                  alignItems: "center",
                  gap: 1.5,
                  my: 1,
                  flexWrap: { xs: "wrap", sm: "nowrap" },
                },
              }}
            >
              <Chip
                label={faq.category}
                size="small"
                variant="outlined"
                sx={{
                  width: 112,
                  flexShrink: 0,
                  textTransform: "capitalize",
                  fontWeight: 600,
                  fontSize: "0.72rem",
                  color: theme.palette.text.secondary,
                  borderColor: alpha(accent, 0.35),
                }}
              />
              <Typography
                variant="subtitle1"
                component="h3"
                sx={{ fontWeight: 600, lineHeight: 1.3 }}
              >
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0, pb: 2 }}>
              <Typography
                variant="body2"
                sx={{
                  color: theme.palette.text.secondary,
                  lineHeight: 1.7,
                  fontSize: "0.95rem",
                  pl: { xs: 0, sm: 14.5 },
                }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};
