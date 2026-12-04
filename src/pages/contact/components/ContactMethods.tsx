/**
 * @module pages/contact/components/ContactMethods
 * @description
 * Page title plus one card per way to reach Victor (email, LinkedIn, scheduling). Each card is a
 * single link or button, so it works with the keyboard and a screen reader as well as the mouse.
 *
 * @example
 * ```tsx
 * import { ContactMethods } from './components';
 *
 * <ContactMethods contactMethods={methods} onScheduleClick={openCalendly} />
 * ```
 */

import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardActionArea,
  useTheme,
  alpha,
  type SxProps,
  type Theme,
} from "@mui/material";
import { Launch as LaunchIcon } from "@mui/icons-material";

import type { ContactMethod } from "../types";
import { readableMethodColor } from "../utils/readableMethodColor";
import { ContactSectionHeading } from "./ContactSectionHeading";

/**
 * Props interface for ContactMethods component
 */
interface ContactMethodsProps {
  /** Contact method configurations, one card each */
  contactMethods: ContactMethod[];
  /** Called when the "Schedule a Call" card is activated */
  onScheduleClick: () => void;
}

/**
 * Page title and the row of contact method cards.
 *
 * @param props - The methods to show and the schedule callback
 * @returns The title and card grid
 */
export const ContactMethods: React.FC<ContactMethodsProps> = ({
  contactMethods,
  onScheduleClick,
}) => {
  const theme = useTheme();

  /**
   * Props that make a card's action area behave as the right element: a button that opens the
   * scheduler, a plain `mailto:` link, or an external link in a new tab.
   *
   * @param method - The contact method the card represents
   * @returns Props to spread onto `CardActionArea`
   */
  const actionProps = (method: ContactMethod) => {
    if (method.title === "Schedule a Call") {
      return { onClick: onScheduleClick };
    }
    if (method.link.startsWith("mailto:")) {
      return { component: "a", href: method.link };
    }
    return {
      component: "a",
      href: method.link,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  };

  return (
    <Box component="section" sx={{ mb: { xs: 4, md: 5 } }}>
      <ContactSectionHeading
        level="h1"
        title="Let's Work Together"
        subtitle="Choose the most convenient way to reach out, and I'll get back to you as soon as possible."
        spacing={3}
      />

      <Grid container spacing={{ xs: 1.5, md: 2 }}>
        {contactMethods.map((method) => (
          <Grid size={{ xs: 12, md: 4 }} key={method.title}>
            <Card
              variant="outlined"
              sx={{
                height: "100%",
                borderRadius: 3,
                borderColor: alpha(method.color, 0.35),
                background: `linear-gradient(160deg, ${alpha(method.color, theme.palette.mode === "dark" ? 0.14 : 0.08)}, transparent 70%)`,
                transition:
                  "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
                "&:hover, &:focus-within": {
                  transform: "translateY(-3px)",
                  borderColor: method.color,
                  boxShadow: `0 10px 28px ${alpha(method.color, 0.28)}`,
                },
              }}
            >
              <CardActionArea
                {...actionProps(method)}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  textAlign: "center",
                  gap: 0.5,
                  px: 2.5,
                  py: 2.5,
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 56,
                    height: 56,
                    mb: 0.75,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    background: `linear-gradient(135deg, ${method.color}, ${theme.palette.vaporwave.blueGreen})`,
                    boxShadow: `0 6px 18px ${alpha(method.color, 0.4)}`,
                  }}
                >
                  {React.cloneElement(
                    method.icon as React.ReactElement<{ sx?: SxProps<Theme> }>,
                    { sx: { fontSize: 28 } }
                  )}
                </Box>
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{ fontWeight: 700, lineHeight: 1.2 }}
                >
                  {method.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.text.secondary, mb: 1.25 }}
                >
                  {method.description}
                </Typography>
                <Box
                  title={method.action}
                  sx={{
                    mt: "auto",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    maxWidth: "100%",
                    px: 1.75,
                    py: 0.75,
                    borderRadius: 99,
                    border: `1px solid ${alpha(method.color, 0.5)}`,
                    color: readableMethodColor(theme, method.color),
                    fontSize: "0.85rem",
                    lineHeight: 1.4,
                    fontWeight: 600,
                  }}
                >
                  <Box
                    component="span"
                    sx={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {method.action}
                  </Box>
                  <LaunchIcon sx={{ fontSize: 15, flexShrink: 0 }} />
                </Box>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
