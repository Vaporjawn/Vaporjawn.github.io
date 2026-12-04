import { TAG_ALIASES } from "./tagAliases";

/**
 * The one spelling a label is looked up under: trimmed, lower case, spaces and underscores as
 * hyphens, with alternative spellings (`js`, `nodejs`, `C-Sharp`) mapped to their main label.
 *
 * @param label The label as written on a chip.
 */
export const normalizeTagLabel = (label: string): string => {
  const key = label
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-");
  return TAG_ALIASES[key] ?? key;
};
