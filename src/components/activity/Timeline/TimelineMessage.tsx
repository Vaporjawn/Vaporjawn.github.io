import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Link, Typography } from "@mui/material";

import type { ActivityEvent } from "../types";

interface TimelineMessageProps {
  /** Event whose message is shown */
  event: ActivityEvent;
}

/**
 * The message of an event as a link when it has a target: a router link for pages on this site, a new-tab link for everything else, plain text otherwise.
 *
 * @param props - The event
 */
export const TimelineMessage: React.FC<TimelineMessageProps> = ({ event }) => {
  const sx = { wordBreak: "break-word" } as const;
  if (event.url && event.internal) {
    return (
      <Link component={RouterLink} to={event.url} variant="body2" color="text.primary" underline="hover" sx={sx}>
        {event.message}
      </Link>
    );
  }
  if (event.url) {
    return (
      <Link
        href={event.url}
        target="_blank"
        rel="noopener noreferrer"
        variant="body2"
        color="text.primary"
        underline="hover"
        sx={sx}
      >
        {event.message}
      </Link>
    );
  }
  return (
    <Typography variant="body2" sx={sx}>
      {event.message}
    </Typography>
  );
};
