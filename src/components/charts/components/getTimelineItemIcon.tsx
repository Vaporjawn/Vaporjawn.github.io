import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import type { TimelineItemProps } from "./TimelineItemProps";

/**
 * Helper function to get icon based on timeline event type
 * @param type - Timeline event type
 * @returns React icon component
 */
export const getTimelineItemIcon = (type: TimelineItemProps["type"]) => {
  switch (type) {
    case "work":
      return <WorkIcon />;
    case "education":
      return <SchoolIcon />;
    case "achievement":
      return <EmojiEventsIcon />;
    default:
      return <WorkIcon />;
  }
};
