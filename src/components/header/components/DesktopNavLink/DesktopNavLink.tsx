import { Button } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import type { NavItem } from "../../constants/NavItem";
import { ROOMY_QUERY } from "../../constants/headerLayout";

/**
 * One item of the desktop bar: a real link, with an underline that slides to it when it becomes the current page.
 *
 * @param args - The item, and whether it is the current page
 */
const DesktopNavLink = (args: { item: NavItem; active: boolean }) => {
  const { item, active } = args;
  const reduceMotion = useReducedMotion();

  return (
    <Button
      component={RouterLink}
      to={item.path}
      aria-current={active ? "page" : undefined}
      startIcon={<item.Icon fontSize="small" />}
      sx={{
        position: "relative",
        minWidth: "auto",
        whiteSpace: "nowrap",
        color: "#fff",
        fontWeight: 600,
        borderRadius: 2,
        py: 1,
        px: 1.25,
        fontSize: "0.8125rem",
        // Icons, roomier padding and larger text only appear when there is room for them.
        "& .MuiButton-startIcon": { display: "none" },
        [ROOMY_QUERY]: {
          px: 2,
          fontSize: "0.95rem",
          "& .MuiButton-startIcon": { display: "inherit" },
        },
        "&:hover": { background: "rgba(255,255,255,0.12)" },
        "&:focus-visible": { outline: "2px solid #fff", outlineOffset: 2 },
      }}
    >
      {item.label}
      {active && (
        <motion.span
          layoutId="nav-indicator"
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 500, damping: 40 }
          }
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            bottom: 2,
            height: 3,
            borderRadius: 3,
            background: "#fff",
          }}
        />
      )}
    </Button>
  );
};

export default DesktopNavLink;
