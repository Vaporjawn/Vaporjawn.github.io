import React from "react";
import { Box, Stack, Tooltip, Typography } from "@mui/material";

import type { ActivityEvent } from "../types";
import { getKindMeta, relativeTime } from "../utils";
import { TimelineKindIcon } from "./TimelineKindIcon";
import { TimelineMessage } from "./TimelineMessage";
import { TimelineRepoBadge } from "./TimelineRepoBadge";

interface TimelineRowProps {
  /** Event to show */
  event: ActivityEvent;
}

/**
 * One event on the timeline: kind icon, message, repository badge, source and a relative time whose tooltip gives the exact local time.
 *
 * @param props - The event
 */
export const TimelineRow: React.FC<TimelineRowProps> = ({ event }) => (
  <Box component="li" sx={{ display: "flex", gap: 1.5, py: 0.75, alignItems: "flex-start" }}>
    <TimelineKindIcon kind={event.kind} />
    <Box sx={{ minWidth: 0, flex: 1 }}>
      <TimelineMessage event={event} />
      <Stack direction="row" spacing={1} useFlexGap sx={{ alignItems: "center", flexWrap: "wrap", mt: 0.25 }}>
        <TimelineRepoBadge event={event} />
        <Typography variant="caption" color="text.secondary">
          {getKindMeta(event.kind).label} · {event.source}
        </Typography>
        <Tooltip title={new Date(event.createdAt).toLocaleString()}>
          <Typography component="time" dateTime={event.createdAt} variant="caption" color="text.secondary">
            {relativeTime(event.createdAt)}
          </Typography>
        </Tooltip>
      </Stack>
    </Box>
  </Box>
);
