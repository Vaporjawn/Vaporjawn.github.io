import { Box } from "@mui/material";
import { ROOMY_QUERY } from "../../constants/headerLayout";
import { DESKTOP_NAV_ITEMS } from "../../constants/navItems";
import { isNavItemActive } from "../../helpers/isNavItemActive";
import DesktopNavLink from "../DesktopNavLink/DesktopNavLink";

/**
 * The primary navigation of the desktop bar.
 *
 * @param args - The current location's path
 */
const DesktopNav = (args: { pathname: string }) => (
  <Box
    component="nav"
    aria-label="Primary"
    sx={{
      display: "flex",
      alignItems: "center",
      flexGrow: 1,
      gap: 0.25,
      flexWrap: "nowrap",
      [ROOMY_QUERY]: { gap: 1 },
    }}
  >
    {DESKTOP_NAV_ITEMS.map((item) => (
      <DesktopNavLink
        key={item.path}
        item={item}
        active={isNavItemActive(args.pathname, item.path)}
      />
    ))}
  </Box>
);

export default DesktopNav;
