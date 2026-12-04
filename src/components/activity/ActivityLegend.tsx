/**
 * Activity Graph Legend
 * Displays legend explaining activity graph glyphs and event types
 * @module components/activity/ActivityLegend
 */

import React from "react";
import { alpha, Box, Typography, Stack } from "@mui/material";

import { KIND_ITEMS } from "./constants";

/**
 * Legend component for the activity graph
 * Explains the meaning of different event type glyphs and the lane structure
 */
export const ActivityLegend: React.FC = () => {
  return (
    <Box
      component="section"
      aria-labelledby="activity-legend-heading"
      id="activity-legend"
      sx={{
        mt: 3,
        p: 2,
        borderRadius: 2,
        border: theme => `1px solid ${theme.palette.divider}`,
  background: theme => alpha(theme.palette.text.primary, 0.03),
      }}
    >
      <Typography id="activity-legend-heading" variant="subtitle2" gutterBottom sx={{
        fontWeight: 600
      }}>
        Activity Graph Legend
      </Typography>
      <Typography variant="caption" component="p" sx={{ mb: 2, lineHeight: 1.4 }}>
        The first lane is the GitHub trunk. Each GitHub repository branches horizontally from the trunk on the row of its first visible event; connectors show the relationship. The separate <Typography component="strong" variant="inherit" sx={{ fontWeight: 700 }}>npm</Typography> lane lists package publish events. Hover or focus bubbles for details.
      </Typography>
      <Stack direction="row" spacing={1.5} useFlexGap sx={{
        flexWrap: "wrap"
      }}>
        {KIND_ITEMS.map(item => (
          <Stack
            key={item.label}
            direction="row"
            spacing={0.75}
            sx={{
              alignItems: "center",
              minWidth: 140
            }}>
            <Box
              aria-hidden
              sx={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                bgcolor: "action.hover",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {item.glyph}
            </Box>
            <Typography variant="caption" component="div" sx={{ fontSize: 11, lineHeight: 1.2 }}>
              <Typography component="strong" variant="inherit" sx={{ fontWeight: 700 }}>{item.label}</Typography>
              <Typography component="span" variant="inherit" sx={{ ml: 0.5, opacity: 0.65 }}>
                {item.description}
              </Typography>
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
};

export default ActivityLegend;
