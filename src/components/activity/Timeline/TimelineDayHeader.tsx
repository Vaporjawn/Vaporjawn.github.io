import React from "react";
import { Typography } from "@mui/material";

interface TimelineDayHeaderProps {
  /** Heading text such as "Today" or "Tue 24 Nov" */
  label: string;
}

/**
 * Sticky heading above one day's rows in the timeline.
 *
 * @param props - The day label
 */
export const TimelineDayHeader: React.FC<TimelineDayHeaderProps> = ({ label }) => (
  <Typography
    variant="overline"
    component="h3"
    sx={{
      position: "sticky",
      top: { xs: 56, md: 64 },
      zIndex: 1,
      display: "block",
      py: 0.5,
      bgcolor: "background.paper",
      color: "text.secondary",
      fontWeight: 600,
      letterSpacing: 0.8,
      lineHeight: 1.8,
    }}
  >
    {label}
  </Typography>
);
