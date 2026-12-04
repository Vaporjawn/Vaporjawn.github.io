import React from "react";
import { Box, alpha, useTheme } from "@mui/material";

import type { ActivityKind } from "../types";
import { getKindColor, getKindMeta } from "../utils";

interface TimelineKindIconProps {
  /** Kind whose icon is drawn */
  kind: ActivityKind;
}

/**
 * Round badge with the kind's icon, sitting on the timeline rail. It is decorative; the kind is also stated in the row's text.
 *
 * @param props - The kind
 */
export const TimelineKindIcon: React.FC<TimelineKindIconProps> = ({ kind }) => {
  const theme = useTheme();
  const meta = getKindMeta(kind);
  const color = getKindColor(theme, meta.color);
  return (
    <Box
      aria-hidden="true"
      sx={{
        flex: "none",
        width: 28,
        height: 28,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color,
        bgcolor: "background.paper",
        border: `1px solid ${alpha(color, 0.55)}`,
        position: "relative",
        zIndex: 1,
      }}
    >
      <meta.Icon sx={{ fontSize: 16 }} />
    </Box>
  );
};
