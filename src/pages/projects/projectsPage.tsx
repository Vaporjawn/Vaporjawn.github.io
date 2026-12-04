import React, { useMemo, useState } from "react";
import { Box, Container, Fade, GlobalStyles, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import SEO from "../../components/SEO/SEO";
import { useDevpostProjects } from "../../hooks/useDevpostProjects";
import { useGithubRepos } from "../../hooks/useGithubRepos";
import { useNpmPackages } from "../../hooks/useNpmPackages";
import type { NpmStatus } from "./types/NpmStatus";
import { useProjects } from "../../hooks/usePortfolioData";
import { useStarredProjects } from "../../hooks/useStarredProjects";
import { formatRelativeTime } from "../../utils/formatRelativeTime";
import FeaturedProjectCard from "./components/FeaturedProjectCard";
import ProjectCardSkeleton from "./components/ProjectCardSkeleton";
import ProjectCompactRow from "./components/ProjectCompactRow";
import ProjectCompactSkeleton from "./components/ProjectCompactSkeleton";
import ProjectDetailDrawer from "./components/ProjectDetailDrawer";
import ProjectsCardGrid from "./components/ProjectsCardGrid";
import ProjectsCollections from "./components/ProjectsCollections";
import ProjectsEmptyState from "./components/ProjectsEmptyState";
import ProjectsErrorAlert from "./components/ProjectsErrorAlert";
import ProjectsSummary from "./components/ProjectsSummary";
import ProjectsTable from "./components/ProjectsTable";
import ProjectsTableSkeleton from "./components/ProjectsTableSkeleton";
import ProjectsToolbar from "./components/ProjectsToolbar";
import ShowMoreFooter from "./components/ShowMoreFooter";
import { buildUnifiedProjects } from "./functions/buildUnifiedProjects";
import { countBy } from "./functions/countBy";
import { filterProjects } from "./functions/filterProjects";
import { hasActiveFilters } from "./functions/hasActiveFilters";
import { projectSlug } from "./functions/projectSlug";
import { sortProjects } from "./functions/sortProjects";
import { splitSearchTerms } from "./functions/splitSearchTerms";
import { useProjectsViewState } from "./hooks/useProjectsViewState";
import { useWindowedCount } from "./hooks/useWindowedCount";
import type { ProjectSortKey } from "./types/ProjectFilters";
import type { UnifiedProject } from "./types/UnifiedProject";

/** Number of placeholder cards shown while data loads. */
const SKELETON_COUNT = 6;
/** Cards (or compact rows) rendered per page of the windowed list. */
const PAGE_SIZE = 24;

/**
 * Projects page: merges portfolio, GitHub, npm and Devpost data into one list shown as cards,
 * compact rows or a table, with search, filters and sort kept in the URL. Browsing the cards
 * with no filter applied adds a spotlight row of featured projects and tucks curated lists into
 * a collapsed Collections group; the card and compact lists load in pages of 24.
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
  const {
    packages: npmPackages,
    loading: npmLoading,
    error: npmError,
  } = useNpmPackages();
  const npmStatus: NpmStatus = npmLoading
    ? "loading"
    : npmError && npmPackages.length === 0
      ? "failed"
      : "ok";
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
    () =>
      [
        ...new Set(unifiedProjects.map((p) => p.status).filter(Boolean)),
      ] as string[],
    [unifiedProjects]
  );
  const categories = useMemo(
    () =>
      [
        ...new Set(unifiedProjects.map((p) => p.category).filter(Boolean)),
      ].sort() as string[],
    [unifiedProjects]
  );
  const languages = useMemo(
    () =>
      Object.entries(countBy(unifiedProjects, "language"))
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .map(([language]) => language),
    [unifiedProjects]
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
  const languageCounts = useMemo(
    () =>
      countBy(
        filterProjects(
          unifiedProjects,
          { ...filters, languageFilter: "all" },
          isStarred
        ),
        "language"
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

  /** Effective featured flag, including the development-only local overrides. */
  const isFeatured = (project: UnifiedProject) =>
    isStarred(project.id, project.featured);

  // Browsing = cards with nothing filtered: the only time the spotlight and Collections apply.
  const browsing = !hasActiveFilters(filters) && view.viewMode === "cards";
  const spotlight = browsing ? filteredProjects.filter(isFeatured) : [];
  const afterSpotlight = browsing
    ? filteredProjects.filter((project) => !isFeatured(project))
    : filteredProjects;
  const collections = browsing
    ? afterSpotlight.filter((project) => project.category === "lists")
    : [];
  const mainProjects = browsing
    ? afterSpotlight.filter((project) => project.category !== "lists")
    : afterSpotlight;

  const windowKey = useMemo(
    () => `${view.viewMode}|${JSON.stringify(filters)}`,
    [view.viewMode, filters]
  );
  const { count: visibleCount, showMore } = useWindowedCount(
    windowKey,
    PAGE_SIZE
  );
  const visibleMain = mainProjects.slice(0, visibleCount);
  const renderedCount =
    view.viewMode === "table"
      ? filteredProjects.length
      : spotlight.length + visibleMain.length + collections.length;

  const highlightTerms = splitSearchTerms(filters.searchQuery);
  const selectedProject = view.selectedSlug
    ? unifiedProjects.find((p) => projectSlug(p) === view.selectedSlug)
    : undefined;
  const selectedIndex = selectedProject
    ? filteredProjects.findIndex((p) => p.id === selectedProject.id)
    : -1;

  /** Opens the detail drawer for a project. */
  const openDetails = (project: UnifiedProject) =>
    view.setSelectedSlug(projectSlug(project));

  const gridProps = {
    isFeatured,
    canToggleFeatured: canModifyStars(),
    onToggleFeatured: (project: UnifiedProject) =>
      toggleStar(project.id, project.featured),
    highlightTerms,
    activeTags: filters.tags,
    onToggleTag: view.toggleTag,
    onOpenDetails: openDetails,
  };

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

  /** Skeleton matching the current view. */
  const renderSkeleton = () => {
    if (view.viewMode === "table") return <ProjectsTableSkeleton />;
    if (view.viewMode === "compact") return <ProjectCompactSkeleton />;
    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
          },
          gap: 3,
        }}
      >
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <ProjectCardSkeleton key={index} />
        ))}
      </Box>
    );
  };

  /** The list for the current view. */
  const renderList = () => {
    if (view.viewMode === "table") {
      return (
        <ProjectsTable
          projects={filteredProjects}
          sortBy={filters.sortBy}
          sortOrder={filters.sortOrder}
          onHeaderSort={handleHeaderSort}
          isFeatured={isFeatured}
          canToggleFeatured={canModifyStars()}
          onToggleFeatured={(project) =>
            toggleStar(project.id, project.featured)
          }
        />
      );
    }
    if (view.viewMode === "compact") {
      return (
        <>
          <Box
            component="ul"
            aria-label="Projects"
            sx={{
              listStyle: "none",
              m: 0,
              p: 0,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              overflow: "hidden",
            }}
          >
            {visibleMain.map((project) => (
              <ProjectCompactRow
                key={project.id}
                project={project}
                highlightTerms={highlightTerms}
                onOpenDetails={() => openDetails(project)}
              />
            ))}
          </Box>
          <ShowMoreFooter
            remaining={mainProjects.length - visibleMain.length}
            onShowMore={showMore}
          />
        </>
      );
    }
    return (
      <>
        {spotlight.length > 0 && (
          <Box
            component="section"
            aria-labelledby="projects-featured-heading"
            sx={{ mb: 4 }}
          >
            <Typography
              id="projects-featured-heading"
              variant="h5"
              component="h2"
              sx={{ mb: 1.5 }}
            >
              Featured
            </Typography>
            <Box
              sx={{
                display: { xs: "flex", md: "grid" },
                gridTemplateColumns: { md: "repeat(3, minmax(0, 1fr))" },
                gap: 2,
                overflowX: { xs: "auto", md: "visible" },
                scrollSnapType: { xs: "x mandatory", md: "none" },
                pb: { xs: 1, md: 0 },
              }}
            >
              {spotlight.map((project) => (
                <Box
                  key={project.id}
                  sx={{
                    flex: { xs: "0 0 85%", md: "initial" },
                    minWidth: 0,
                    scrollSnapAlign: "start",
                  }}
                >
                  <FeaturedProjectCard
                    project={project}
                    activeTags={filters.tags}
                    onToggleTag={view.toggleTag}
                    onOpenDetails={() => openDetails(project)}
                  />
                </Box>
              ))}
            </Box>
            <Typography variant="h5" component="h2" sx={{ mt: 4 }}>
              All projects
            </Typography>
          </Box>
        )}
        <ProjectsCardGrid {...gridProps} projects={visibleMain} />
        <ShowMoreFooter
          remaining={mainProjects.length - visibleMain.length}
          onShowMore={showMore}
        />
        <ProjectsCollections {...gridProps} projects={collections} />
      </>
    );
  };

  return (
    <>
      {/* src/index.css sets overflow-x: hidden on body, which makes body a scroll container, and a
          sticky element then sticks to that (never scrolling) box instead of the viewport. clip
          hides horizontal overflow the same way without creating a scroll container, so the
          sticky toolbar works. Scoped here so other pages keep the global rule. */}
      <GlobalStyles styles={{ body: { overflowX: "clip" } }} />
      <SEO
        title={
          selectedProject
            ? `${selectedProject.title} | Projects | Victor Williams`
            : "Projects | Victor Williams"
        }
        description={
          selectedProject?.description ||
          "Explore Victor Williams' portfolio of web development projects built with React, TypeScript, and modern technologies."
        }
        keywords="Victor Williams Projects, React Projects, TypeScript, Web Development Portfolio, Open Source"
        url="https://vaporjawn.dev/projects"
      />

      <Container
        maxWidth="xl"
        sx={{ pt: { xs: 2, sm: 3 }, pb: 4, px: { xs: 2, sm: 3, md: 4 } }}
      >
        <Fade in timeout={1000}>
          <Box>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                columnGap: 2,
                rowGap: 0.5,
                mb: 2,
              }}
            >
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "2rem", md: "2.25rem" },
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                My Projects
              </Typography>
              <Typography variant="body1" sx={{ color: "text.secondary" }}>
                A collection of projects showcasing my journey in software
                development
              </Typography>
            </Box>

            <ProjectsSummary
              projects={unifiedProjects}
              activeLanguage={filters.languageFilter}
              onSelectLanguage={view.setLanguageFilter}
              npmStatus={npmStatus}
            />

            <ProjectsToolbar
              view={view}
              languages={languages}
              statuses={statuses}
              categories={categories}
              languageCounts={languageCounts}
              statusCounts={statusCounts}
              categoryCounts={categoryCounts}
              npmCount={npmCount}
              npmStatus={npmStatus}
              featuredCount={featuredCount}
              devpostCount={devpostCount}
              resultCount={filteredProjects.length}
              renderedCount={renderedCount}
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

            {showSkeleton ? renderSkeleton() : renderList()}

            {showEmptyState && (
              <ProjectsEmptyState onClearFilters={view.clearAllFilters} />
            )}
          </Box>
        </Fade>
      </Container>

      <ProjectDetailDrawer
        project={selectedProject}
        previous={
          selectedIndex > 0 ? filteredProjects[selectedIndex - 1] : undefined
        }
        next={
          selectedIndex >= 0 && selectedIndex < filteredProjects.length - 1
            ? filteredProjects[selectedIndex + 1]
            : undefined
        }
        onClose={() => view.setSelectedSlug(undefined)}
        onSelect={(project) => view.setSelectedSlug(projectSlug(project), true)}
      />
    </>
  );
};

export default ProjectsPage;
