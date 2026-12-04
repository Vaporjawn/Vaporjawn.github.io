import { useState } from "react";
import { MoreHoriz } from "@mui/icons-material";
import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  useTheme,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { MOBILE_BAR_HEIGHT } from "../../constants/headerLayout";
import { MOBILE_BAR_ITEMS, MOBILE_MORE_ITEMS } from "../../constants/navItems";
import { createHeaderBackground } from "../../helpers/createHeaderBackground";
import { isNavItemActive } from "../../helpers/isNavItemActive";
import MobileMoreSheet from "../MobileMoreSheet/MobileMoreSheet";

/**
 * Fixed bottom navigation for small screens: the four most-used pages plus a More button that opens a sheet with the rest.
 *
 * @param args - The current location's path
 */
const MobileBottomNav = (args: { pathname: string }) => {
  const { pathname } = args;
  const theme = useTheme();
  const [sheetOpen, setSheetOpen] = useState(false);
  const barItem = MOBILE_BAR_ITEMS.find((item) =>
    isNavItemActive(pathname, item.path)
  );
  const moreActive = MOBILE_MORE_ITEMS.some((item) =>
    isNavItemActive(pathname, item.path)
  );
  const selected = barItem ? barItem.path : moreActive ? "more" : null;

  return (
    <>
      <Paper
        component="nav"
        aria-label="Primary mobile"
        square
        elevation={8}
        sx={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: theme.zIndex.appBar,
          pb: "env(safe-area-inset-bottom, 0px)",
          backgroundImage: createHeaderBackground(theme),
          backdropFilter: "blur(20px)",
        }}
      >
        <BottomNavigation
          showLabels
          value={selected}
          sx={{ height: MOBILE_BAR_HEIGHT, background: "transparent" }}
        >
          {MOBILE_BAR_ITEMS.map((item) => (
            <BottomNavigationAction
              key={item.path}
              component={RouterLink}
              to={item.path}
              value={item.path}
              label={item.label}
              icon={<item.Icon />}
              aria-current={item.path === selected ? "page" : undefined}
              sx={mobileActionSx}
            />
          ))}
          <BottomNavigationAction
            value="more"
            label="More"
            icon={<MoreHoriz />}
            aria-haspopup="dialog"
            aria-current={selected === "more" ? "true" : undefined}
            onClick={() => setSheetOpen(true)}
            sx={mobileActionSx}
          />
        </BottomNavigation>
      </Paper>
      <MobileMoreSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        pathname={pathname}
      />
    </>
  );
};

/** Styling shared by every action in the bar: white on the gradient, a full-size touch target, and room for five items on a 320px screen. */
const mobileActionSx = {
  minWidth: 0,
  px: 0.5,
  color: "rgba(255,255,255,0.9)",
  "&.Mui-selected": { color: "#fff", fontWeight: 700 },
  "& .MuiBottomNavigationAction-label": {
    fontSize: "0.75rem",
    "&.Mui-selected": { fontSize: "0.75rem" },
  },
  "&:focus-visible": { outline: "2px solid #fff", outlineOffset: -4 },
} as const;

export default MobileBottomNav;
