import React, { useMemo, useState } from "react";
import { Box, Container, Fade, Grid, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import SEO from "../../components/SEO/SEO";
import { useDevpostProjects } from "../../hooks/useDevpostProjects";
import { useGithubRepos } from "../../hooks/useGithubRepos";
import { useNpmPackages } from "../../hooks/useNpmPackages";
import { useProjects } from "../../hooks/usePortfolioData";
import { useStarredProjects } from "../../hooks/useStarredProjects";
import { formatRelativeTime } from "../../utils/formatRelativeTime";
import ProjectCard from "./components/ProjectCard";
import ProjectCardSkeleton from "./components/ProjectCardSkeleton";
import ProjectsEmptyState from "./components/ProjectsEmptyState";
import ProjectsErrorAlert from "./components/ProjectsErrorAlert";
import ProjectsTable from "./components/ProjectsTable";
import ProjectsTableSkeleton from "./components/ProjectsTableSkeleton";
import ProjectsToolbar from "./components/ProjectsToolbar";
import { buildUnifiedProjects } from "./functions/buildUnifiedProjects";
import { countBy } from "./functions/countBy";
import { filterProjects } from "./functions/filterProjects";
import { sortProjects } from "./functions/sortProjects";
import { useProjectsViewState } from "./hooks/useProjectsViewState";
import type { ProjectSortKey } from "./types/ProjectFilters";

/** Number of placeholder cards shown while data loads. */
const SKELETON_COUNT = 6;

/**
 * Projects page: merges portfolio, GitHub, npm and Devpost data into one list
 * shown as cards or a table, with search, filters and sort kept in the URL.
 */
const ProjectsPage: React.FC = () => {
  const theme = useTheme();
  const { projects } = useProjects();
  const {
    repos: githubRepos,
    loading: githubLoading,
    error: githubError,
    refresh: refreshGithub,
    lastUpdated: githubLastUpdated,
  } = useGithubRepos();
  const { packages: npmPackages, loading: npmLoading } = useNpmPackages();
  const { projects: devpostProjects, loading: devpostLoading } =
    useDevpostProjects();
  const { toggleStar, isStarred, canModifyStars } = useStarredProjects();
  const view = useProjectsViewState();
  const { filters } = view;
  const [errorDismissed, setErrorDismissed] = useState(false);

  const unifiedProjects = useMemo(
    () =>
      buildUnifiedProjects({
        projects,
        githubRepos,
        npmPackages,
        devpostProjects,
      }),
    [projects, githubRepos, npmPackages, devpostProjects]
  );

  const filteredProjects = useMemo(
    () =>
      sortProjects(
        filterProjects(unifiedProjects, filters, isStarred),
        filters.sortBy,
        filters.sortOrder,
        isStarred
      ),
    [unifiedProjects, filters, isStarred]
  );

  const statuses = useMemo(
    () => [...new Set((projects || []).map((p) => p.status).filter(Boolean))],
    [projects]
  );
  const categories = useMemo(
    () => [...new Set((projects || []).map((p) => p.category).filter(Boolean))],
    [projects]
  );

  const statusCounts = useMemo(
    () =>
      countBy(
        filterProjects(
          unifiedProjects,
          { ...filters, statusFilter: "all" },
          isStarred
        ),
        "status"
      ),
    [unifiedProjects, filters, isStarred]
  );
  const categoryCounts = useMemo(
    () =>
      countBy(
        filterProjects(
          unifiedProjects,
          { ...filters, categoryFilter: "all" },
          isStarred
        ),
        "category"
      ),
    [unifiedProjects, filters, isStarred]
  );

  const npmCount = useMemo(
    () =>
      unifiedProjects.filter((p) => p.npm && p.sources.includes("npm")).length,
    [unifiedProjects]
  );
  const devpostCount = useMemo(
    () =>
      unifiedProjects.filter((p) => p.devpost && p.sources.includes("devpost"))
        .length,
    [unifiedProjects]
  );
  const featuredCount = useMemo(
    () => unifiedProjects.filter((p) => isStarred(p.id, p.featured)).length,
    [unifiedProjects, isStarred]
  );

  const loading = githubLoading || npmLoading || devpostLoading;
  const showSkeleton = loading && unifiedProjects.length === 0;
  const showError = Boolean(githubError) && !errorDismissed;
  const showEmptyState =
    !showSkeleton &&
    filteredProjects.length === 0 &&
    !(githubError && unifiedProjects.length === 0);

  /** Sorts by the clicked column; clicking the active descending column flips it to ascending. */
  const handleHeaderSort = (key: ProjectSortKey) => {
    const nextOrder =
      filters.sortBy === key && filters.sortOrder === "desc" ? "asc" : "desc";
    view.setSort(key, nextOrder);
  };

  return (
    <>
      <SEO
        title="Projects | Victor Williams"
        description="Explore Victor Williams' portfolio of web development projects built with React, TypeScript, and modern technologies."
        keywords="Victor Williams Projects, React Projects, TypeScript, Web Development Portfolio, Open Source"
        url="https://vaporjawn.dev/projects"
      />

      <Container
        maxWidth="xl"
        sx={{ pt: { xs: 2, sm: 3 }, pb: 4, px: { xs: 2, sm: 3, md: 4 } }}
      >
        <Fade in timeout={1000}>
          <Box>
            <Box sx={{ textAlign: "center", mb: 2.5 }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 700,
                  mb: 0.5,
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                My Projects
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "text.secondary", maxWidth: 600, mx: "auto" }}
              >
                A collection of projects showcasing my journey in software
                development
              </Typography>
            </Box>

            <ProjectsToolbar
              view={view}
              statuses={statuses}
              categories={categories}
              statusCounts={statusCounts}
              categoryCounts={categoryCounts}
              npmCount={npmCount}
              featuredCount={featuredCount}
              devpostCount={devpostCount}
              resultCount={filteredProjects.length}
              totalCount={unifiedProjects.length}
              refreshing={loading && unifiedProjects.length > 0}
              refreshedLabel={formatRelativeTime(githubLastUpdated)}
            />

            {showError && (
              <ProjectsErrorAlert
                onRetry={refreshGithub}
                onDismiss={() => setErrorDismissed(true)}
              />
            )}

            {showSkeleton ? (
              view.viewMode === "cards" ? (
                <Grid container spacing={3}>
                  {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                    <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={index}>
                      <ProjectCardSkeleton />
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <ProjectsTableSkeleton />
              )
            ) : view.viewMode === "cards" ? (
              <Grid container spacing={3}>
                {filteredProjects.map((project, index) => (
                  <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={project.id}>
                    <ProjectCard
                      project={project}
                      index={index}
                      featured={isStarred(project.id, project.featured)}
                      canToggleFeatured={canModifyStars()}
                      onToggleFeatured={() =>
                        toggleStar(project.id, project.featured)
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <ProjectsTable
                projects={filteredProjects}
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onHeaderSort={handleHeaderSort}
                isFeatured={(project) =>
                  isStarred(project.id, project.featured)
                }
                canToggleFeatured={canModifyStars()}
                onToggleFeatured={(project) =>
                  toggleStar(project.id, project.featured)
                }
              />
            )}

            {showEmptyState && (
              <ProjectsEmptyState onClearFilters={view.clearAllFilters} />
            )}
          </Box>
        </Fade>
      </Container>
    </>
  );
};

export default ProjectsPage;
