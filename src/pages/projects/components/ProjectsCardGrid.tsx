import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProjectsCardGridProps } from "../types/ProjectsCardGridProps";
import ProjectCard from "./ProjectCard";

/** After this long the first-paint entrance is over and later cards appear without replaying it. */
const ENTRANCE_WINDOW_MS = 900;

/**
 * Responsive grid of project cards (1, 2 and 3 columns). Cards rise in with a short stagger on the
 * first paint only. After that, filtering moves the remaining cards with a position-only layout
 * animation and fades the removed ones out. Under reduced motion there is no layout, entrance or
 * exit animation at all.
 */
const ProjectsCardGrid: React.FC<ProjectsCardGridProps> = ({
  projects,
  isFeatured,
  canToggleFeatured,
  onToggleFeatured,
  highlightTerms,
  activeTags,
  onToggleTag,
  onOpenDetails,
}) => {
  const reduceMotion = useReducedMotion();
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), ENTRANCE_WINDOW_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(3, minmax(0, 1fr))",
        },
        gap: 3,
      }}
    >
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            layout={reduceMotion ? false : "position"}
            initial={reduceMotion || settled ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
              delay: reduceMotion || settled ? 0 : Math.min(index, 8) * 0.04,
              layout: { type: "spring", stiffness: 400, damping: 40 },
            }}
            style={{ height: "100%" }}
          >
            <ProjectCard
              project={project}
              featured={isFeatured(project)}
              canToggleFeatured={canToggleFeatured}
              onToggleFeatured={() => onToggleFeatured(project)}
              highlightTerms={highlightTerms}
              activeTags={activeTags}
              onToggleTag={onToggleTag}
              onOpenDetails={() => onOpenDetails(project)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </Box>
  );
};

export default ProjectsCardGrid;
