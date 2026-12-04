import type { Project } from "../../../contexts/PortfolioContext";
import type { DevpostProject } from "../../../hooks/useDevpostProjects";
import type { GithubRepo } from "../../../hooks/useGithubRepos";
import type { NpmPackageNormalized } from "../../../hooks/useNpmPackages";
import { normalizeSiteUrl } from "../../../utils/normalizeSiteUrl";
import { sanitizeDescription } from "../../../utils/sanitizeDescription";
import { FALLBACK_GITHUB_DESCRIPTION } from "../constants/fallbackDescription";
import type { UnifiedProject } from "../types/UnifiedProject";
import { canonicalRepo } from "./canonicalRepo";
import { deriveCategory } from "./deriveCategory";
import { getDemoPreviewImage } from "./getDemoPreviewImage";
import { getGithubPreviewImage } from "./getGithubPreviewImage";

/** Sources merged into the unified list. Any of them may be missing or still loading. */
export interface UnifiedProjectSources {
  projects?: Project[];
  githubRepos?: GithubRepo[];
  npmPackages?: NpmPackageNormalized[];
  devpostProjects?: DevpostProject[];
}

/**
 * Merges portfolio projects, GitHub repos, npm packages and Devpost projects
 * into one de-duplicated list. GitHub is the canonical identity when present;
 * the other sources attach to a GitHub entry by repository URL (or by title as
 * a fallback) and otherwise create their own entry.
 *
 * Descriptions are sanitized so a stray U+FFFD from a third party never reaches the UI.
 */
export const buildUnifiedProjects = ({
  projects,
  githubRepos,
  npmPackages,
  devpostProjects,
}: UnifiedProjectSources): UnifiedProject[] => {
  const map = new Map<string, UnifiedProject>();

  /** Moves lastActivityAt forward when the candidate timestamp is newer. */
  const bumpActivity = (entry: UnifiedProject, candidate?: string) => {
    if (!candidate) return;
    if (
      !entry.lastActivityAt ||
      new Date(candidate) > new Date(entry.lastActivityAt)
    ) {
      entry.lastActivityAt = candidate;
    }
  };

  /** Returns the entry for a key, creating it from the seed on first use. */
  const ensureEntry = (
    key: string,
    seed: Partial<UnifiedProject>
  ): UnifiedProject => {
    const existing = map.get(key);
    if (existing) return existing;
    const entry: UnifiedProject = {
      id: key,
      title: seed.title || "Untitled",
      description: seed.description || "",
      sources: [],
    };
    Object.assign(entry, seed);
    map.set(key, entry);
    return entry;
  };

  /** Finds an existing entry whose GitHub URL matches the repository URL. */
  const matchByRepoUrl = (repoUrl?: string): UnifiedProject | undefined => {
    const canon = canonicalRepo(repoUrl);
    if (!canon) return undefined;
    for (const entry of map.values()) {
      if (entry.github && canonicalRepo(entry.github.url) === canon)
        return entry;
    }
    return undefined;
  };

  /** Finds an existing entry by case-insensitive title. */
  const findByTitle = (title: string): UnifiedProject | undefined => {
    const lower = title.toLowerCase();
    return Array.from(map.values()).find(
      (e) => e.title.toLowerCase() === lower
    );
  };

  // 1. GitHub repos
  for (const repo of githubRepos ?? []) {
    const entry = ensureEntry(`gh_${repo.id}`, {
      title: repo.name,
      description:
        sanitizeDescription(repo.description) || FALLBACK_GITHUB_DESCRIPTION,
    });
    if (!entry.sources.includes("github")) entry.sources.push("github");
    entry.github = {
      url: repo.htmlUrl,
      stars: repo.stargazersCount,
      homepage: normalizeSiteUrl(repo.homepage),
      pushedAt: repo.pushedAt,
      updatedAt: repo.updatedAt,
    };
    entry.stars = repo.stargazersCount;
    entry.forks = repo.forksCount;
    entry.createdAt = repo.createdAt;
    entry.archived = repo.archived;
    entry.license = repo.licenseSpdx;
    entry.openIssues = repo.openIssuesCount;
    entry.language = repo.language ?? undefined;
    entry.topics = repo.topics;
    bumpActivity(entry, repo.pushedAt || repo.updatedAt);
  }

  // 2. Portfolio projects
  for (const project of projects ?? []) {
    let entry = project.githubUrl
      ? matchByRepoUrl(project.githubUrl)
      : undefined;
    const portfolioDescription = sanitizeDescription(project.description);
    entry =
      entry ??
      ensureEntry(`pf_${project.id}`, {
        title: project.title,
        description: portfolioDescription,
      });
    if (!entry.sources.includes("portfolio")) entry.sources.push("portfolio");
    if (
      !entry.description ||
      entry.description === FALLBACK_GITHUB_DESCRIPTION
    ) {
      entry.description = portfolioDescription;
    }
    entry.status = project.status;
    entry.category = project.category;
    entry.technologies = project.technologies;
    entry.featured = project.featured;
    if (project.longDescription)
      entry.longDescription = sanitizeDescription(project.longDescription);
    if (/^(https:\/\/|\/project-previews\/)/.test(project.image ?? ""))
      entry.image = project.image;
    if (project.liveUrl) entry.liveUrl = normalizeSiteUrl(project.liveUrl);
    if (project.githubUrl && (!entry.github || !entry.github.url)) {
      entry.github = { url: project.githubUrl };
      if (!entry.sources.includes("github-link"))
        entry.sources.push("github-link");
    }
  }

  // 3. npm packages
  for (const pkg of npmPackages ?? []) {
    let entry = matchByRepoUrl(pkg.repository) ?? findByTitle(pkg.name);
    entry =
      entry ??
      ensureEntry(`npm_${pkg.name}`, {
        title: pkg.name,
        description: sanitizeDescription(pkg.description) || pkg.name,
      });
    if (!entry.sources.includes("npm")) entry.sources.push("npm");
    entry.npm = {
      name: pkg.name,
      url: pkg.npmUrl,
      version: pkg.version,
      repository: pkg.repository,
      downloadsPerWeek: pkg.weeklyDownloads,
      publishedAt: pkg.publishedAt,
      homepage: pkg.homepage,
    };
    if (pkg.weeklyDownloads !== undefined)
      entry.downloadsPerWeek = pkg.weeklyDownloads;
    bumpActivity(entry, pkg.publishedAt);
    // entry.homepage is deliberately not set here: it is derived once below in
    // priority order so an npm homepage cannot outrank a real GitHub Pages site.
  }

  // 4. Devpost projects
  for (const devpost of devpostProjects ?? []) {
    let entry = findByTitle(devpost.title);
    const summary = sanitizeDescription(devpost.summary);
    entry =
      entry ??
      ensureEntry(`devpost_${devpost.id}`, {
        title: devpost.title,
        description: summary || "Devpost project",
      });
    if (!entry.sources.includes("devpost")) entry.sources.push("devpost");
    entry.devpost = {
      url: devpost.projectUrl,
      likes: devpost.likes,
      comments: devpost.comments,
      updatedAt: devpost.updatedAt,
    };
    if (devpost.likes !== undefined) entry.likes = devpost.likes;
    if (devpost.comments !== undefined) entry.comments = devpost.comments;
    bumpActivity(entry, devpost.updatedAt);
    if (entry.description === FALLBACK_GITHUB_DESCRIPTION && summary)
      entry.description = summary;
  }

  for (const entry of map.values()) {
    entry.image =
      entry.image ??
      getDemoPreviewImage(entry.title) ??
      getGithubPreviewImage(entry.github?.url);
    if (!entry.lastActivityAt) {
      entry.lastActivityAt =
        entry.github?.updatedAt ||
        entry.github?.pushedAt ||
        entry.npm?.publishedAt ||
        entry.devpost?.updatedAt ||
        undefined;
    }
    // Homepage: liveUrl, then GitHub homepage, then npm homepage. Never the repo URL
    // itself, which already has its own GitHub button.
    if (!entry.homepage) {
      entry.homepage =
        entry.liveUrl || entry.github?.homepage || entry.npm?.homepage;
    }
    // GitHub-only repos have no portfolio category; derive one so the filter works for all of them.
    if (!entry.category) entry.category = deriveCategory(entry);
  }

  return Array.from(map.values());
};
