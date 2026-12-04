import { getTagColor } from "../../../utils/tagColor";

/**
 * Colour for a language dot or card accent stripe, or undefined when no language is given. It is
 * the same colour the language's chips and charts use elsewhere on the site, so a language looks
 * the same everywhere. The colour is decorative: the language name is always printed beside it.
 *
 * @param language Language name as GitHub reports it.
 */
export const getLanguageColor = (language?: string): string | undefined =>
  language ? getTagColor(language) : undefined;
