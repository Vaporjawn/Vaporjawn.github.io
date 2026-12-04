import React, { useEffect } from "react";
import { Box, Button } from "@mui/material";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";

interface ShowMoreFooterProps {
  /** How many items are still hidden. */
  remaining: number;
  onShowMore: () => void;
}

/**
 * Sits below a windowed list. Adds the next page when it scrolls near the viewport, and also
 * offers a "Show more" button so keyboard users and tests do not depend on scrolling.
 */
const ShowMoreFooter: React.FC<ShowMoreFooterProps> = ({
  remaining,
  onShowMore,
}) => {
  const [ref, nearViewport] = useIntersectionObserver({ rootMargin: "600px" });

  useEffect(() => {
    if (nearViewport && remaining > 0) onShowMore();
  }, [nearViewport, remaining, onShowMore]);

  // The wrapper stays mounted at zero so the observer keeps its element across filter changes.
  return (
    <Box
      ref={ref}
      sx={{
        display: "flex",
        justifyContent: "center",
        py: remaining > 0 ? 3 : 0,
      }}
    >
      {remaining > 0 && (
        <Button variant="outlined" onClick={onShowMore}>
          Show more ({remaining} left)
        </Button>
      )}
    </Box>
  );
};

export default ShowMoreFooter;
