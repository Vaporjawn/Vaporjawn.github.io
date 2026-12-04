import React, { useState } from "react";
import { Box, Button, Collapse, Stack, Typography } from "@mui/material";

import type { TimelineItem } from "../types";
import { describeGroup, relativeTime } from "../utils";
import { TimelineKindIcon } from "./TimelineKindIcon";
import { TimelineRow } from "./TimelineRow";

interface TimelineCollapsedRowProps {
  /** A group of same-day, same-kind events */
  group: Extract<TimelineItem, { type: "group" }>;
}

/**
 * Several same-kind events of one day shown as one row ("3 pushes to owner/repo"), with a button that expands the individual events.
 *
 * @param props - The group
 */
export const TimelineCollapsedRow: React.FC<TimelineCollapsedRowProps> = ({ group }) => {
  const [open, setOpen] = useState(false);
  const listId = `${group.id}-events`;
  return (
    <Box component="li" sx={{ py: 0.75 }}>
      <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}>
        <TimelineKindIcon kind={group.kind} />
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {describeGroup(group)}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", mt: 0.25 }}>
            <Typography variant="caption" color="text.secondary">
              {relativeTime(group.events[0].createdAt)}
            </Typography>
            <Button
              size="small"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={listId}
              sx={{ minWidth: 0, py: 0, fontSize: 12 }}
            >
              {open ? "Hide details" : `Show ${group.events.length}`}
            </Button>
          </Stack>
        </Box>
      </Box>
      <Collapse in={open} unmountOnExit>
        <Box component="ul" id={listId} sx={{ listStyle: "none", m: 0, p: 0, pl: 5 }}>
          {group.events.map((event) => (
            <TimelineRow key={event.id} event={event} />
          ))}
        </Box>
      </Collapse>
    </Box>
  );
};
