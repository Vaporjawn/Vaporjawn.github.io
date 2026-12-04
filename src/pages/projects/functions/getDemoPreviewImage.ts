import previews from "../../../data/projectPreviews.json";

const PREVIEWS: Record<string, string> = previews;

/**
 * Returns the path of a real screenshot of a project's live demo, looked up by lower-cased
 * repository name, or `undefined` when no screenshot has been captured for it.
 */
export const getDemoPreviewImage = (name: string): string | undefined =>
  Object.prototype.hasOwnProperty.call(PREVIEWS, name.toLowerCase())
    ? PREVIEWS[name.toLowerCase()]
    : undefined;
