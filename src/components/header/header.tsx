import React, { useState } from "react";
import {
  AppBar,
  Box,
  GlobalStyles,
  Toolbar,
  alpha,
  useMediaQuery,
  useScrollTrigger,
  useTheme,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import type { ThemePreference } from "../../hooks/useThemeMode";
import ContactButton from "./components/ContactButton/ContactButton";
import DesktopNav from "./components/DesktopNav/DesktopNav";
import HeaderLogo from "./components/HeaderLogo/HeaderLogo";
import HeaderSocialLinks from "./components/HeaderSocialLinks/HeaderSocialLinks";
import MobileBottomNav from "./components/MobileBottomNav/MobileBottomNav";
import ThemeModeMenu from "./components/ThemeModeMenu/ThemeModeMenu";
import {
  COMPACT_BREAKPOINT,
  HEADER_HEIGHT,
  HEADER_HEIGHT_VAR,
  HIDE_ON_SCROLL_THRESHOLD,
} from "./constants/headerLayout";
import { CONTACT_PATH } from "./constants/navItems";
import { createHeaderBackground } from "./helpers/createHeaderBackground";
import { isKeyboardFocus } from "./helpers/isKeyboardFocus";
import { isNavItemActive } from "./helpers/isNavItemActive";

/**
 * Site header. On wide screens it is a bar with the logo, the page links, social icons, the theme menu and a Contact
 * button; below the compact breakpoint it shrinks to the logo and theme menu and the pages move to a bottom bar. The
 * bar hides while scrolling down and returns on scroll up or keyboard focus, and it publishes its height as the
 * --header-height CSS variable so the page can offset itself exactly.
 *
 * @param args - The visitor's theme preference and the function that saves a new one
 */
const Header = (args: {
  themePreference: ThemePreference;
  onThemePreferenceChange: (next: ThemePreference) => void;
}) => {
  const { themePreference, onThemePreferenceChange } = args;
  const theme = useTheme();
  const { pathname } = useLocation();
  const isCompact = useMediaQuery(theme.breakpoints.down(COMPACT_BREAKPOINT));
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const scrolledDown = useScrollTrigger({
    threshold: HIDE_ON_SCROLL_THRESHOLD,
  });
  const [keyboardInside, setKeyboardInside] = useState(false);
  const dark = theme.palette.mode === "dark";

  /**
   * Keeps the bar visible once a keyboard user tabs into it.
   *
   * @param event - The focus event bubbling from inside the bar
   */
  const handleFocus = (event: React.FocusEvent<HTMLElement>) => {
    if (isKeyboardFocus(event.target)) setKeyboardInside(true);
  };

  /**
   * Lets the bar hide again once focus has left it.
   *
   * @param event - The blur event bubbling from inside the bar
   */
  const handleBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
      setKeyboardInside(false);
  };

  return (
    <>
      <GlobalStyles
        styles={{
          ":root": {
            [HEADER_HEIGHT_VAR]: `${HEADER_HEIGHT.xs}px`,
            [theme.breakpoints.up("md")]: {
              [HEADER_HEIGHT_VAR]: `${HEADER_HEIGHT.md}px`,
            },
            [theme.breakpoints.up("lg")]: {
              [HEADER_HEIGHT_VAR]: `${HEADER_HEIGHT.lg}px`,
            },
          },
          html: { scrollPaddingTop: `calc(var(${HEADER_HEIGHT_VAR}) + 8px)` },
        }}
      />
      <AppBar
        position="fixed"
        onFocus={handleFocus}
        onBlur={handleBlur}
        sx={{
          // Slid off-screen rather than hidden, so its links stay focusable and tabbing into it brings it back.
          transform:
            scrolledDown && !keyboardInside ? "translateY(-100%)" : "none",
          transition: reduceMotion ? "none" : "transform 225ms ease",
          background: createHeaderBackground(theme),
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
          boxShadow: `0 8px 32px ${alpha(dark ? theme.palette.vaporwave.purple : theme.palette.vaporwave.blue, dark ? 0.19 : 0.12)}`,
        }}
      >
        <Toolbar
          sx={{ minHeight: `var(${HEADER_HEIGHT_VAR})`, px: { xs: 2, md: 3 } }}
        >
          <HeaderLogo />
          {isCompact ? (
            <ThemeModeMenu
              preference={themePreference}
              onChange={onThemePreferenceChange}
            />
          ) : (
            <>
              <DesktopNav pathname={pathname} />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  flexShrink: 0,
                }}
              >
                <HeaderSocialLinks />
                <ThemeModeMenu
                  preference={themePreference}
                  onChange={onThemePreferenceChange}
                />
                <ContactButton
                  active={isNavItemActive(pathname, CONTACT_PATH)}
                />
              </Box>
            </>
          )}
        </Toolbar>
      </AppBar>
      {isCompact && <MobileBottomNav pathname={pathname} />}
    </>
  );
};

export default Header;
