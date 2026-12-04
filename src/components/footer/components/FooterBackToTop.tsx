import React from "react";
import { IconButton, Tooltip, useMediaQuery } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

/**
 * Icon button that scrolls the page to the top. Scrolling is instant when the visitor prefers reduced motion.
 *
 * @returns The back-to-top button
 */
export const FooterBackToTop: React.FC = () => {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  return (
    <Tooltip title="Back to top">
      <IconButton
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
        sx={{
          color: "common.white",
          bgcolor: "rgba(255,255,255,0.08)",
          minWidth: 44,
          minHeight: 44,
          "&:hover": { bgcolor: "rgba(255,255,255,0.16)" },
        }}
      >
        <KeyboardArrowUpIcon />
      </IconButton>
    </Tooltip>
  );
};
