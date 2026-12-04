import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  SwipeableDrawer,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { MOBILE_MORE_ITEMS } from "../../constants/navItems";
import { isNavItemActive } from "../../helpers/isNavItemActive";

/**
 * Bottom sheet listing the pages that do not fit in the mobile bar. Swipe it down to close it.
 *
 * @param args - Whether it is open, the function that closes it, and the current location's path
 */
const MobileMoreSheet = (args: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) => {
  const { open, onClose, pathname } = args;

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => undefined}
      disableSwipeToOpen
      slotProps={{
        paper: {
          sx: {
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            pb: "env(safe-area-inset-bottom, 0px)",
            // The theme makes drawer papers transparent; the sheet needs a solid surface over the page.
            bgcolor: "background.paper",
            backgroundImage: "none",
            backdropFilter: "none",
          },
        },
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 4,
          borderRadius: 2,
          bgcolor: "divider",
          mx: "auto",
          mt: 1.5,
        }}
      />
      <Typography
        variant="overline"
        component="h2"
        sx={{ px: 3, pt: 1.5, display: "block" }}
      >
        More
      </Typography>
      <Box component="nav" aria-label="More pages">
        <List sx={{ pb: 2 }}>
          {MOBILE_MORE_ITEMS.map((item) => {
            const active = isNavItemActive(pathname, item.path);
            return (
              <ListItemButton
                key={item.path}
                component={RouterLink}
                to={item.path}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                sx={{
                  minHeight: 48,
                  mx: 1,
                  borderRadius: 2,
                  fontWeight: active ? 700 : 500,
                  position: "relative",
                  "&::before": {
                    content: "''",
                    position: "absolute",
                    left: 0,
                    top: 12,
                    bottom: 12,
                    width: 3,
                    borderRadius: 3,
                    bgcolor: active ? "primary.main" : "transparent",
                  },
                }}
              >
                <ListItemIcon
                  sx={{ color: active ? "primary.main" : "inherit" }}
                >
                  <item.Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{ primary: { sx: { fontWeight: "inherit" } } }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>
    </SwipeableDrawer>
  );
};

export default MobileMoreSheet;
