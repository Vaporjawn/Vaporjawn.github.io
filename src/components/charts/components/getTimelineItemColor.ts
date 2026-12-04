import type { Theme } from "@mui/material/styles";
import type { TimelineItemProps } from "./TimelineItemProps";

/**
 * Helper function to get theme color based on timeline event type
 * @param type - Timeline event type
 * @param theme - MUI theme object
 * @returns Hex color string
 */
export const getTimelineItemColor = (type: TimelineItemProps["type"], theme: Theme) => {
  switch (type) {
    case "work":
      return theme.palette.primary.main;
    case "education":
      return theme.palette.secondary.main;
    case "achievement":
      return theme.palette.success.main;
    default:
      return theme.palette.primary.main;
  }
};
