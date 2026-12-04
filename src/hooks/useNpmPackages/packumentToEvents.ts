import type { ActivityEvent } from "../../components/activity/types";

/** Most versions turned into events per package. */
const MAX_VERSIONS = 10;

/**
 * Turns a package's registry "time" map into one publish event per version, newest first and capped at the ten newest. The "created" and "modified" entries are not versions and are skipped, as are entries with an unparseable date.
 *
 * @param name - Package name
 * @param time - The packument's time map
 * @returns Publish events
 */
export const packumentToEvents = (name: string, time: Record<string, string>): ActivityEvent[] =>
  Object.entries(time)
    .filter(([version, stamp]) => version !== "created" && version !== "modified" && !Number.isNaN(new Date(stamp).getTime()))
    .map(([version, stamp]): ActivityEvent => ({
      id: `npm:${name}@${version}`,
      createdAt: new Date(stamp).toISOString(),
      message: `${name} v${version} published`,
      kind: "npm-publish",
      source: "npm",
      repo: name,
      url: `https://www.npmjs.com/package/${name}/v/${version}`,
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, MAX_VERSIONS);
