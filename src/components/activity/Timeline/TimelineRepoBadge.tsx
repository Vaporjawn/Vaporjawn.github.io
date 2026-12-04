import React from "react";
import { Chip } from "@mui/material";

import type { ActivityEvent } from "../types";

interface TimelineRepoBadgeProps {
  /** Event whose repository or package is shown */
  event: ActivityEvent;
}

/**
 * Small outlined badge naming the repository (linked to GitHub) or the npm package an event belongs to.
 *
 * @param props - The event
 */
export const TimelineRepoBadge: React.FC<TimelineRepoBadgeProps> = ({ event }) => {
  if (!event.repo || event.repo === "unknown") return null;
  const href = event.source === "GitHub" ? `https://github.com/${event.repo}` : undefined;
  return (
    <Chip
      size="small"
      variant="outlined"
      label={event.repo}
      component={href ? "a" : "span"}
      href={href}
      target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined}
      clickable={Boolean(href)}
      sx={{ maxWidth: "100%", height: 20, fontSize: 11 }}
    />
  );
};
