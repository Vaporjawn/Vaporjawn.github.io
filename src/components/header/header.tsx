import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Home as HomeIcon,
  Work as WorkIcon,
  Description as DescriptionIcon,
  Info as InfoIcon,
  Build as BuildIcon,
  ContactMail as ContactMailIcon,
  Article as ArticleIcon,
} from "@mui/icons-material";
import { NavigateFunction, useNavigate, useLocation } from "react-router-dom";
import HomePath from "../../routes/homePath";
import DarkModeToggle from "./components/darkModeToggle";
import {
  VaporwavePink,
  VaporwavePurple,
  VaporwaveBlue,
  VaporwaveBlueGreen,
  VaporwaveGreen,
} from "../../colors";

/**
 * Site navigation bar with a drawer on narrower screens and the dark mode toggle.
 *
 * @param args - Whether dark mode is on, and its setter
 */
const Header = (args: {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { darkMode, setDarkMode } = args;
  const navigate: NavigateFunction = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("xl"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", path: HomePath, icon: <HomeIcon /> },
    { label: "About", path: "/about", icon: <InfoIcon /> },
    { label: "Services", path: "/services", icon: <BuildIcon /> },
    { label: "Projects", path: "/projects", icon: <WorkIcon /> },
    { label: "Blog", path: "/blog", icon: <ArticleIcon /> },
    { label: "Resume", path: "/resume", icon: <DescriptionIcon /> },
    { label: "Activity", path: "/activity", icon: <InfoIcon /> },
    { label: "Contact", path: "/contact", icon: <ContactMailIcon /> },
  ];

  /**
   * Opens or closes the mobile navigation drawer.
   */
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  /**
   * Navigates to a route and closes the mobile drawer.
   *
   * @param path - Route to open
   */
  const handleNavigation = (path: string) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  /**
   * Tells whether the given path is the current route, so its navigation item can be highlighted.
   *
   * @param path - Route path to compare
   * @returns True when it is the current path
   */
  const isActivePath = (path: string) => {
    return location.pathname === path;
  };

  const drawer = (
    <Box
      sx={{
        width: 280,
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        background: darkMode
          ? `linear-gradient(135deg, ${VaporwaveBlue}20, ${VaporwavePurple}20)`
          : `linear-gradient(135deg, ${VaporwaveBlue}10, ${VaporwavePurple}10)`,
        backdropFilter: "blur(20px)",
        borderRight: `1px solid ${darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: 2,
          borderBottom: `1px solid ${darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            background: `linear-gradient(45deg, ${VaporwavePink}, ${VaporwaveBlueGreen})`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
          }}
        >
          Vaporjawn
        </Typography>
        <IconButton
          onClick={handleDrawerToggle}
          color="inherit"
          aria-label="Close navigation menu"
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ pt: 3 }}>
        {navItems.map((item) => (
          <ListItemButton
            component="li"
            key={item.label}
            sx={{
              mb: 1,
              mx: 2,
              width: "auto",
              minHeight: 44,
              borderRadius: 3,
              background: isActivePath(item.path)
                ? `linear-gradient(45deg, ${VaporwavePurple}30, ${VaporwaveBlue}30)`
                : "transparent",
              backdropFilter: isActivePath(item.path) ? "blur(10px)" : "none",
              border: isActivePath(item.path)
                ? `1px solid ${VaporwavePurple}50`
                : "1px solid transparent",
              cursor: "pointer",
              transition: "all 0.3s ease",
              "&:hover": {
                background: `linear-gradient(45deg, ${VaporwavePurple}20, ${VaporwaveBlue}20)`,
                backdropFilter: "blur(10px)",
                border: `1px solid ${VaporwavePurple}30`,
                transform: "translateX(5px)",
              },
            }}
            onClick={() => handleNavigation(item.path)}
          >
            <Box sx={{ mr: 2, color: VaporwaveBlueGreen }}>{item.icon}</Box>
            <ListItemText
              primary={item.label}
              sx={{
                "& .MuiListItemText-primary": {
                  fontWeight: isActivePath(item.path) ? "bold" : "normal",
                  color: isActivePath(item.path) ? VaporwaveGreen : "inherit",
                },
              }}
            />
          </ListItemButton>
        ))}
      </List>
      <Box
        sx={{
          mt: "auto",
          p: 2,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          top: 0,
          left: 0,
          right: 0,
          background: darkMode
            ? `linear-gradient(135deg, ${VaporwaveBlue}95, ${VaporwavePurple}95, ${VaporwavePink}95)`
            : `linear-gradient(135deg, ${VaporwaveBlue}85, ${VaporwavePurple}85, ${VaporwavePink}85)`,
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
          boxShadow: darkMode
            ? `0 8px 32px ${VaporwavePurple}30`
            : `0 8px 32px ${VaporwaveBlue}20`,
          zIndex: theme.zIndex.appBar,
        }}
      >
        <Toolbar
          sx={{ minHeight: { xs: 64, md: 70, lg: 80 }, px: { xs: 2, md: 3 } }}
        >
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                mr: 2,
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
                "&:hover": {
                  background: "rgba(255,255,255,0.2)",
                  transform: "scale(1.05)",
                },
                transition: "all 0.3s ease",
              }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Typography
            variant={isMobile ? "h6" : "h5"}
            component="div"
            sx={{
              flexGrow: isMobile ? 1 : 0,
              mr: isMobile ? 0 : { lg: 3, xl: 4 },
              background: `linear-gradient(45deg, ${VaporwaveGreen}, ${VaporwaveBlueGreen}, ${VaporwavePink})`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: "bold",
              fontSize: {
                xs: "1.3rem",
                sm: "1.5rem",
                lg: "1.8rem",
                xl: "2rem",
              },
              textShadow: `0 0 20px ${VaporwaveBlueGreen}50`,
              cursor: "pointer",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.05)",
                filter: "brightness(1.2)",
              },
            }}
            onClick={() => handleNavigation(HomePath)}
          >
            Vaporjawn
          </Typography>

          {!isMobile && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexGrow: 1,
                gap: 0.5,
                [theme.breakpoints.up(1536)]: { gap: 1 },
                flexWrap: "nowrap",
                overflow: "visible",
                minHeight: { lg: 70, xl: 80 },
                py: 2,
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  startIcon={item.icon}
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    color: "white",
                    px: 1.5,
                    py: 1,
                    borderRadius: 3,
                    minWidth: "auto",
                    whiteSpace: "nowrap",
                    position: "relative",
                    background: isActivePath(item.path)
                      ? "rgba(255,255,255,0.2)"
                      : "transparent",
                    backdropFilter: isActivePath(item.path)
                      ? "blur(10px)"
                      : "none",
                    border: isActivePath(item.path)
                      ? "1px solid rgba(255,255,255,0.3)"
                      : "1px solid transparent",
                    fontWeight: isActivePath(item.path) ? "bold" : "normal",
                    fontSize: "0.875rem",
                    [theme.breakpoints.up(1536)]: {
                      px: 2.5,
                      py: 1.5,
                      fontSize: "1rem",
                    },
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      transform: "translateY(-2px)",
                      boxShadow: `0 8px 25px ${VaporwavePurple}40`,
                    },
                    "&:active": {
                      transform: "translateY(0px)",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {!isMobile && (
            <Box sx={{ ml: "auto", flexShrink: 0 }}>
              <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", xl: "none" },
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: 280,
            background: "transparent",
            backdropFilter: "blur(20px)",
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Header;
