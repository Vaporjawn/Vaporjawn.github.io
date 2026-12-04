import React, { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import TagChip from "../../../components/TagChip/TagChip";

interface TopicChipRowProps {
  /** Every topic offered as a filter. */
  tags: string[];
  /** The topic currently applied, if any. */
  selectedTag: string | undefined;
  /** Called with a topic when its chip is pressed. */
  onTagClick: (tag: string) => void;
}

/**
 * The blog's topic filter chips. From md up they wrap onto as many rows as needed; below md they
 * stay on one horizontally scrolling row (with a fade on the right edge) so about 25 chips do not
 * push the first article off the screen. The applied chip is scrolled into view.
 *
 * @param props - Topics, the applied topic and the press handler
 * @returns The chip row
 */
const TopicChipRow: React.FC<TopicChipRowProps> = ({
  tags,
  selectedTag,
  onTagClick,
}) => {
  const rowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pressed = rowRef.current?.querySelector<HTMLElement>(
      "[aria-pressed='true']"
    );
    pressed?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selectedTag]);

  return (
    <Box
      ref={rowRef}
      role="group"
      aria-label="Filter by topic"
      sx={(theme) => ({
        display: "flex",
        flexWrap: "wrap",
        gap: 0.75,
        [theme.breakpoints.down("md")]: {
          flexWrap: "nowrap",
          overflowX: "auto",
          scrollSnapType: "x proximity",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
          pb: 0.5,
          maskImage:
            "linear-gradient(to right, #000 calc(100% - 32px), transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, #000 calc(100% - 32px), transparent)",
          "& > *": { flexShrink: 0, scrollSnapAlign: "start" },
        },
      })}
    >
      {tags.map((tag) => (
        <TagChip
          key={tag}
          label={tag}
          clickable
          pressed={selectedTag === tag}
          aria-pressed={selectedTag === tag}
          onClick={() => onTagClick(tag)}
          sx={{
            transition: "all 0.2s",
            "&:hover": { transform: "translateY(-2px)" },
          }}
        />
      ))}
    </Box>
  );
};

export default TopicChipRow;
