/** GitHub's own colours for the languages that appear in this portfolio. */
const LANGUAGE_COLORS: Record<string, string> = {
  typescript: "#3178c6",
  javascript: "#f1e05a",
  python: "#3572a5",
  rust: "#dea584",
  swift: "#f05138",
  "c#": "#178600",
  kotlin: "#a97bff",
  java: "#b07219",
  html: "#e34c26",
  css: "#663399",
  scss: "#c6538c",
  shell: "#89e051",
  go: "#00add8",
  c: "#555555",
  "c++": "#f34b7d",
  vue: "#41b883",
  svelte: "#ff3e00",
  lua: "#000080",
  php: "#4f5d95",
  ruby: "#701516",
  dart: "#00b4ab",
  "jupyter notebook": "#da5b0b",
};

/**
 * Colour for a language dot or card accent stripe, or undefined for a language that is not mapped.
 * The colour is decorative: the language name is always printed beside it.
 *
 * @param language Language name as GitHub reports it.
 */
export const getLanguageColor = (language?: string): string | undefined =>
  language ? LANGUAGE_COLORS[language.toLowerCase()] : undefined;
