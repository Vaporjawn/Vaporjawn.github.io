import React, { useState } from "react";
import { Box, Chip, Popover } from "@mui/material";
import TagChip from "../../../components/TagChip/TagChip";

interface ProjectTagChipsProps {
  labels: string[];
  /** Tags currently applied as filters (compared case-insensitively). */
  activeTags: string[];
  onToggleTag: (tag: string) => void;
  /** Chips shown before the rest collapse into a "+N" popover. */
  max?: number;
}

/**
 * Row of clickable tag chips. Clicking one toggles it as a filter (`aria-pressed` reflects it);
 * the "+N" chip opens a popover listing the remaining tags as the same clickable chips.
 */
const ProjectTagChips: React.FC<ProjectTagChipsProps> = ({
  labels,
  activeTags,
  onToggleTag,
  max = 3,
}) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  if (labels.length === 0) return null;
  const active = activeTags.map((tag) => tag.toLowerCase());
  const rest = labels.slice(max);

  /** One tag chip that toggles its filter. */
  const renderChip = (label: string) => {
    const pressed = active.includes(label.toLowerCase());
    return (
      <TagChip
        key={label}
        label={label}
        clickable
        pressed={pressed}
        aria-pressed={pressed}
        onClick={() => onToggleTag(label)}
        sx={{ position: "relative", zIndex: 1 }}
      />
    );
  };

  return (
    <Box sx={{ display: "flex", gap: { xs: 1, md: 0.5 }, flexWrap: "wrap" }}>
      {labels.slice(0, max).map(renderChip)}
      {rest.length > 0 && (
        <>
          <Chip
            label={`+${rest.length}`}
            size="small"
            clickable
            variant="outlined"
            aria-label={`Show ${rest.length} more tags`}
            aria-haspopup="dialog"
            onClick={(event) => setAnchor(event.currentTarget)}
            sx={{
              fontSize: "0.7rem",
              position: "relative",
              zIndex: 1,
              height: { xs: 32, md: 24 },
              minWidth: { xs: 44, md: 0 },
            }}
          />
          <Popover
            open={Boolean(anchor)}
            anchorEl={anchor}
            onClose={() => setAnchor(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          >
            <Box
              role="group"
              aria-label="More tags"
              sx={{
                p: 1.5,
                display: "flex",
                flexWrap: "wrap",
                gap: 0.5,
                maxWidth: 320,
              }}
            >
              {rest.map(renderChip)}
            </Box>
          </Popover>
        </>
      )}
    </Box>
  );
};

export default ProjectTagChips;
