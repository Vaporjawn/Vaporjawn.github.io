import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import { PushPin, PushPinOutlined } from "@mui/icons-material";

interface FeaturedToggleProps {
  /** Project name, used in the accessible label. */
  projectTitle: string;
  featured: boolean;
  /** False outside development, where featured status cannot be changed. */
  canToggle: boolean;
  onToggle: () => void;
}

/**
 * Pin button that marks a project as featured. Uses a pin rather than a star so
 * it cannot be confused with the GitHub stars count. Outside development it is
 * read-only: a pinned project shows a static pin, an unpinned one shows nothing.
 */
const FeaturedToggle: React.FC<FeaturedToggleProps> = ({
  projectTitle,
  featured,
  canToggle,
  onToggle,
}) => {
  if (!canToggle) {
    if (!featured) return null;
    return (
      <Tooltip title="Featured project" arrow>
        <PushPin
          role="img"
          aria-label={`${projectTitle} is a featured project`}
          fontSize="small"
          sx={{ color: (theme) => theme.palette.vaporwave.pinkText, m: 0.5 }}
        />
      </Tooltip>
    );
  }

  return (
    <Tooltip
      title={featured ? "Remove from featured" : "Add to featured"}
      arrow
    >
      <IconButton
        onClick={onToggle}
        size="small"
        aria-label={`Feature ${projectTitle}`}
        aria-pressed={featured}
        sx={{
          color: (theme) =>
            featured
              ? theme.palette.vaporwave.pink
              : theme.palette.text.secondary,
          "&:hover": { color: (theme) => theme.palette.vaporwave.pinkText },
          "&:focus-visible": {
            outline: "2px solid currentColor",
            outlineOffset: 2,
          },
        }}
      >
        {featured ? (
          <PushPin fontSize="small" />
        ) : (
          <PushPinOutlined fontSize="small" />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default FeaturedToggle;
