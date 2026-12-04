import React, { useId, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";

interface HeroBioProps {
  /** The biography text */
  bio: string;
}

/**
 * The hero biography. From md up it is shown in full; below md it is clamped to three lines so the
 * first phone screen is not a wall of text, with a "Read more" toggle (44 px tall, `aria-expanded`)
 * that expands it in place.
 *
 * @param props - The biography text
 * @returns The bio paragraph and, on small screens, its toggle
 */
export const HeroBio: React.FC<HeroBioProps> = ({ bio }) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(false);
  const bioId = useId();

  return (
    <Box
      sx={{
        mb: "clamp(1rem, 4vw, 2rem)",
        position: "relative",
        zIndex: 10,
      }}
    >
      <Typography
        id={bioId}
        variant="body1"
        sx={{
          fontSize: "clamp(0.9rem, 3vw, 1.15rem)",
          lineHeight: 1.55,
          maxWidth: "640px",
          color:
            theme.palette.mode === "dark"
              ? theme.palette.grey[200]
              : theme.palette.text.primary,
          [theme.breakpoints.down("md")]: expanded
            ? {}
            : {
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 3,
                overflow: "hidden",
              },
        }}
      >
        {bio}
      </Typography>
      <Button
        type="button"
        size="small"
        aria-expanded={expanded}
        aria-controls={bioId}
        onClick={() => setExpanded((value) => !value)}
        sx={{
          display: { xs: "inline-flex", md: "none" },
          minHeight: 44,
          minWidth: 44,
          px: 1,
          mt: 0.25,
          ml: -1,
          textTransform: "none",
          fontWeight: 700,
          color: "text.primary",
          textDecoration: "underline",
        }}
      >
        {expanded ? "Show less" : "Read more"}
      </Button>
    </Box>
  );
};
