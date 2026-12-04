import { useUrlReachable } from "../../../hooks/useUrlReachable";
import { getPrimaryUrl } from "../functions/getPrimaryUrl";
import type { UnifiedProject } from "../types/UnifiedProject";
import { useOnceVisible } from "./useOnceVisible";

/** What a card, spotlight card or compact row needs to render a project's links. */
export interface ProjectLinks {
  /** Attach to the element that scrolls into view. */
  ref: React.RefObject<HTMLDivElement | null>;
  /** URL for the title link: live site when believed reachable, else GitHub, npm or Devpost. */
  primaryUrl?: string;
  /** Live site or homepage, only while it is believed to work. */
  siteUrl?: string;
  /** "Demo" for a live URL, "Site" for a plain homepage. */
  siteLabel: "Demo" | "Site";
}

/**
 * Resolves a project's links with one reachability check per project. The check waits until the
 * element has come near the viewport, so off-screen cards fire no network requests.
 *
 * @param project The project.
 */
export const useProjectLinks = (project: UnifiedProject): ProjectLinks => {
  const [ref, seen] = useOnceVisible();
  const site = project.liveUrl || project.homepage;
  const siteReachable = useUrlReachable(seen ? site : undefined);
  return {
    ref,
    primaryUrl: getPrimaryUrl(project, siteReachable),
    siteUrl: site && siteReachable ? site : undefined,
    siteLabel: project.liveUrl ? "Demo" : "Site",
  };
};
