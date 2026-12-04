import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import RssFeedIcon from "@mui/icons-material/RssFeed";

/**
 * Icon link to the blog's RSS feed (public/rss.xml, served as a plain static file).
 *
 * @returns The RSS link
 */
export const FooterRssLink: React.FC = () => (
  <Tooltip title="RSS feed">
    <IconButton
      component="a"
      href="/rss.xml"
      aria-label="RSS feed"
      sx={{
        color: "common.white",
        bgcolor: "rgba(255,255,255,0.08)",
        minWidth: 44,
        minHeight: 44,
        "&:hover": { bgcolor: "rgba(255,255,255,0.16)" },
      }}
    >
      <RssFeedIcon />
    </IconButton>
  </Tooltip>
);
