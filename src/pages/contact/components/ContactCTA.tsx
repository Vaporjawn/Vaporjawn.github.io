/**
 * @module pages/contact/components/ContactCTA
 * @description
 * Call-to-action component for Contact page.
 * Displays final engagement options with email and scheduling buttons.
 *
 * @example
 * ```tsx
 * import { ContactCTA } from './components';
 *
 * <ContactCTA
 *   email="victor.williams.dev@gmail.com"
 *   onScheduleClick={() => setCalendlyOpen(true)}
 * />
 * ```
 */

import React from "react";
import { Box, Typography, Button, useTheme, alpha } from "@mui/material";
import { Email as EmailIcon, Event as EventIcon } from "@mui/icons-material";

/**
 * Props interface for ContactCTA component
 *
 * @interface ContactCTAProps
 */
interface ContactCTAProps {
  /**
   * Email address for mailto link
   * @type {string}
   */
  email: string;

  /**
   * Callback when Schedule button is clicked
   * @type {() => void}
   */
  onScheduleClick: () => void;
}

/**
 * ContactCTA Component
 *
 * Final call-to-action section with email and scheduling options.
 * Provides alternative engagement methods for users.
 *
 * @component
 * @param {ContactCTAProps} props - Component props
 * @returns {JSX.Element} Rendered CTA section
 *
 * @example
 * ```tsx
 * <ContactCTA
 *   email="hello@example.com"
 *   onScheduleClick={() => setModalOpen(true)}
 * />
 * ```
 */
export const ContactCTA: React.FC<ContactCTAProps> = ({
  email,
  onScheduleClick,
}) => {
  const theme = useTheme();
  const { primary, secondary } = theme.palette;
  const gradient = `linear-gradient(45deg, ${primary.main}, ${secondary.main})`;

  return (
    <Box
      component="section"
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "stretch", md: "center" },
        justifyContent: "space-between",
        gap: 2,
        px: { xs: 2.5, md: 4 },
        py: { xs: 2.5, md: 3 },
        borderRadius: 3,
        border: `1px solid ${alpha(primary.main, 0.3)}`,
        background: `linear-gradient(135deg, ${alpha(primary.main, 0.12)}, ${alpha(secondary.main, 0.1)})`,
      }}
    >
      <Box>
        <Typography
          variant="h5"
          component="h2"
          sx={{
            fontWeight: 700,
            fontSize: { xs: "1.3rem", md: "1.5rem" },
            mb: 0.5,
          }}
        >
          Ready to Get Started?
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: theme.palette.text.secondary }}
        >
          Choose the communication method that works best for you. I'm here to
          help bring your ideas to life.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.5,
          flexShrink: 0,
        }}
      >
        <Button
          variant="contained"
          href={`mailto:${email}`}
          startIcon={<EmailIcon />}
          sx={{
            background: gradient,
            color: "#fff",
            fontWeight: 600,
            borderRadius: 2,
            textTransform: "none",
            whiteSpace: "nowrap",
          }}
        >
          Send Email
        </Button>
        <Button
          variant="outlined"
          onClick={onScheduleClick}
          startIcon={<EventIcon />}
          sx={{
            borderColor: theme.palette.vaporwave.cyanText,
            color: theme.palette.vaporwave.cyanText,
            fontWeight: 600,
            borderRadius: 2,
            borderWidth: 2,
            textTransform: "none",
            whiteSpace: "nowrap",
            "&:hover": {
              borderWidth: 2,
              bgcolor: alpha(theme.palette.vaporwave.cyanText, 0.1),
            },
          }}
        >
          Schedule Meeting
        </Button>
      </Box>
    </Box>
  );
};
