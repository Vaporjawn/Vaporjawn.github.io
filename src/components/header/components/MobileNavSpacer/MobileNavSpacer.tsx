import { Box } from "@mui/material";
import { MOBILE_BAR_HEIGHT } from "../../constants/headerLayout";

/**
 * Empty block the height of the mobile bottom bar, placed after the footer so the bar never covers it.
 */
const MobileNavSpacer = () => (
  <Box
    aria-hidden
    sx={{
      display: { xs: "block", lg: "none" },
      height: `calc(${MOBILE_BAR_HEIGHT}px + env(safe-area-inset-bottom, 0px))`,
    }}
  />
);

export default MobileNavSpacer;
