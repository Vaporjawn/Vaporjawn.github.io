import { getTagColor } from "../../../../utils/tagColor";
import type { ProfileStats } from "../../../../hooks/useProfileStats";
import type { LanguageSlice } from "./LanguageSlice";

/** Languages below this share of all lines are folded into one "Other" slice. */
const MIN_SHARE_PERCENT = 0.5;

const NEUTRAL_COLOR = "#858585";

/**
 * Pie slices for the language chart, sized by lines of code like the profile README's chart. Every
 * language with at least half a percent of the lines gets its own slice, in the colour that language has everywhere else on the site;
 * the long tail is summed into "Other" so slivers do not clutter the legend.
 *
 * @param profile The published profile numbers.
 */
export const profileToLanguageSlices = (
  profile: ProfileStats
): LanguageSlice[] => {
  const slices: LanguageSlice[] = [];
  let otherLines = 0;
  for (const language of profile.languages) {
    if (language.percent >= MIN_SHARE_PERCENT) {
      slices.push({
        name: language.name,
        value: language.lines,
        color: getTagColor(language.name),
      });
    } else {
      otherLines += language.lines;
    }
  }
  if (otherLines > 0) {
    slices.push({ name: "Other", value: otherLines, color: NEUTRAL_COLOR });
  }
  return slices;
};
