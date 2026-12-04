import React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { useWindowedCount } from "../hooks/useWindowedCount";
import type { ProjectsCardGridProps } from "../types/ProjectsCardGridProps";
import ProjectsCardGrid from "./ProjectsCardGrid";
import ShowMoreFooter from "./ShowMoreFooter";

/** Collection cards rendered per page. */
const COLLECTION_PAGE_SIZE = 12;

/**
 * Collapsed-by-default group for curated list repos ("awesome-*"), so they stop crowding the first
 * screen of the main grid. The cards mount only when it is opened and load in pages like the grid.
 */
const ProjectsCollections: React.FC<ProjectsCardGridProps> = (props) => {
  const { projects } = props;
  const { count, showMore } = useWindowedCount(
    String(projects.length),
    COLLECTION_PAGE_SIZE
  );
  if (projects.length === 0) return null;

  return (
    <Accordion
      disableGutters
      variant="outlined"
      slotProps={{ transition: { unmountOnExit: true } }}
      sx={{ mt: 4, borderRadius: 1, "&::before": { display: "none" } }}
    >
      <AccordionSummary
        expandIcon={<ExpandMore />}
        aria-controls="projects-collections-panel"
        id="projects-collections-header"
      >
        <Typography component="h2" variant="h6" sx={{ mr: 2 }}>
          Collections ({projects.length})
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", alignSelf: "center" }}
        >
          Curated lists of tools and APIs
        </Typography>
      </AccordionSummary>
      <AccordionDetails id="projects-collections-panel">
        <ProjectsCardGrid {...props} projects={projects.slice(0, count)} />
        <ShowMoreFooter
          remaining={projects.length - count}
          onShowMore={showMore}
        />
      </AccordionDetails>
    </Accordion>
  );
};

export default ProjectsCollections;
