import type { GithubActivityItem } from "../../../hooks/useGithubActivity";
import type { NpmPackageNormalized } from "../../../hooks/useNpmPackages";
import type { ActivityEvent } from "../types";

interface MergeInput {
  /** Normalized GitHub events (live or from the snapshot) */
  github: GithubActivityItem[];
  /** npm packages; each contributes its latest publish when it has a date */
  packages: NpmPackageNormalized[];
  /** One event per published version, from the registry */
  versionEvents: ActivityEvent[];
  /** Blog post events */
  blogEvents: ActivityEvent[];
}

/**
 * Merges every source into one list, newest first. A package with no publish date cannot be placed on a timeline, so it contributes nothing (the npm list still shows it). Registry version events replace the package's latest-publish event when they describe the same version.
 *
 * @param input - Events per source
 * @returns The unified, date-sorted events
 */
export const mergeActivityEvents = ({
  github,
  packages,
  versionEvents,
  blogEvents,
}: MergeInput): ActivityEvent[] => {
  const byId = new Map<string, ActivityEvent>();
  for (const item of github) byId.set(item.id, { ...item, source: "GitHub" });
  for (const pkg of packages) {
    if (!pkg.publishedAt) continue;
    const id = `npm:${pkg.name}@${pkg.version}`;
    byId.set(id, {
      id,
      createdAt: pkg.publishedAt,
      message: `${pkg.name} v${pkg.version} published`,
      kind: "npm-publish",
      source: "npm",
      repo: pkg.name,
      url: pkg.npmUrl,
    });
  }
  for (const event of versionEvents) byId.set(event.id, event);
  for (const event of blogEvents) byId.set(event.id, event);
  return [...byId.values()]
    .filter((e) => !Number.isNaN(new Date(e.createdAt).getTime()))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};
