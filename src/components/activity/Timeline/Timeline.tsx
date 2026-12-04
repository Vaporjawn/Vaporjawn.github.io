import React, { useMemo } from "react";
import { Box } from "@mui/material";

import type { TimelineItem } from "../types";
import { formatDayLabel, groupItemsByDay } from "../utils";
import { TimelineCollapsedRow } from "./TimelineCollapsedRow";
import { TimelineDayHeader } from "./TimelineDayHeader";
import { TimelineRow } from "./TimelineRow";

interface TimelineProps {
  /** Items to show, newest first */
  items: TimelineItem[];
  /** Current moment, injectable for tests */
  now?: Date;
}

/**
 * A vertical, day-grouped timeline with a thin rail connecting the kind icons. It replaces the old commit graph and reads at any width.
 *
 * @param props - Items and an optional clock
 */
export const Timeline: React.FC<TimelineProps> = ({ items, now }) => {
  const days = useMemo(() => groupItemsByDay(items), [items]);
  return (
    <Box component="ol" aria-label="Activity timeline" sx={{ listStyle: "none", m: 0, p: 0 }}>
      {days.map((day) => (
        <Box component="li" key={day.day} sx={{ mb: 2 }}>
          <TimelineDayHeader label={formatDayLabel(day.day, now)} />
          <Box
            component="ul"
            sx={{
              listStyle: "none",
              m: 0,
              p: 0,
              position: "relative",
              "&::before": {
                content: "\"\"",
                position: "absolute",
                left: 13,
                top: 14,
                bottom: 14,
                width: 2,
                bgcolor: "divider",
              },
            }}
          >
            {day.items.map((item) =>
              item.type === "single" ? (
                <TimelineRow key={item.id} event={item.event} />
              ) : (
                <TimelineCollapsedRow key={item.id} group={item} />
              )
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
};
