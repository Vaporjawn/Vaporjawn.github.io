/** Brand or convention colours for technologies, keyed by normalised label. */
const TECH_COLORS: Record<string, string> = {
  typescript: "#3178c6",
  javascript: "#f0db4f",
  python: "#3776ab",
  java: "#e76f00",
  rust: "#ce422b",
  swift: "#f05138",
  "c#": "#68217a",
  "c++": "#f34b7d",
  c: "#a8b9cc",
  go: "#00add8",
  shell: "#4eaa25",
  powershell: "#5391fe",
  lua: "#2c2d72",
  glsl: "#5686a5",
  html: "#e34c26",
  css: "#2965f1",
  sass: "#cc6699",
  json: "#9e9e9e",
  sql: "#336791",
  mysql: "#00758f",
  gherkin: "#2fb26b",
  makefile: "#6d8086",
  react: "#61dafb",
  vite: "#9d7bff",
  vitest: "#6e9f18",
  jest: "#c21325",
  playwright: "#2ead33",
  eslint: "#4b32c3",
  tsdoc: "#0f9d9a",
  jquery: "#0769ad",
  "material-ui": "#007fff",
  electron: "#47848f",
  "node.js": "#5fa04e",
  bevy: "#232326",
  avalonia: "#8b44ac",
  dotnet: "#512bd4",
  "chess.js": "#b58863",
  "stockfish.js": "#7fa650",
  "chrome-extensions": "#4285f4",
  "manifest-v3": "#0f9d58",
  betterdiscord: "#3e82e5",
  ffmpeg: "#007808",
  npm: "#cb3837",
  git: "#f05032",
  github: "#8957e5",
  security: "#d32f2f",
  "static-site": "#14b8a6",
  "full-stack": "#6366f1",
};

/** Alternative spellings that share another label's colour. */
const ALIASES: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  csharp: "c#",
  "c-sharp": "c#",
  node: "node.js",
  nodejs: "node.js",
  "rust-lang": "rust",
  html5: "html",
  "html-css": "css",
  electronjs: "electron",
  "electron-app": "electron",
  "electron-application": "electron",
  mui: "material-ui",
  "chrome-extension": "chrome-extensions",
  "browser-extension": "chrome-extensions",
  "web-extension": "chrome-extensions",
  extension: "chrome-extensions",
  p5js: "p5",
  discord: "betterdiscord",
  "discord-js": "betterdiscord",
  "discord-bot": "betterdiscord",
  discordbot: "betterdiscord",
};

/** Topic colours: the first pattern that matches a label wins, so order matters. */
const TOPIC_COLORS: ReadonlyArray<readonly [RegExp, string]> = [
  [/chess/, "#a67c52"],
  [/youtube/, "#ff0000"],
  [/twitch/, "#9146ff"],
  [/discord/, "#5865f2"],
  [
    /spotify|lastfm|scrobbl|listenbrainz|mp3|music|audio|sound|playlist/,
    "#1db954",
  ],
  [
    /esperanto|toki|klingon|conlang|linguist|grammar|translat|language|morpholog|tokenizer|nlp|dyslex/,
    "#16a085",
  ],
  [/encrypt|crypto|secret|security|aes|audit|fraud/, "#d32f2f"],
  [/genealog|gedcom|family|wikitree|familysearch/, "#a1887f"],
  [/universit|college|temple|school|education|cis$|drexel|learning/, "#9d2235"],
  [
    /game|arcade|snake|snek|pong|flappy|checkers|tic-?tac|maze|sudoku|puzzle|strategy|esports|melee|smash|catch|slot/,
    "#ec407a",
  ],
  [/calculator|math|number|prime|equation|rgb|color/, "#f57c00"],
  [/algorithm|sort|solver|brute|queens|traveling|n-body|problem/, "#8e24aa"],
  [
    /visual|canvas|p5|simulat|physics|orbital|space|black-?hole|gravity|demoscene/,
    "#7e57c2",
  ],
  [
    /machine|learning|\bai\b|sentiment|classification|ocr|data-science|handwriting/,
    "#00bfa5",
  ],
  [/test|playwright|jest|cucumber/, "#43a047"],
  [
    /cli|command|terminal|script|regex|regular-expression|pattern|utility|tool/,
    "#78909c",
  ],
  [/api|rest|server|backend|routes|websocket|database|geocod/, "#0288d1"],
  [
    /frontend|front-end|website|webapp|web-app|webpage|web$|static|portfolio|interactive|ui$/,
    "#26a69a",
  ],
  [/desktop|macos|windows|linux|cross-platform|gui|app$/, "#546e7a"],
  [/open-?source|hacktoberfest|awesome|template|example|demo/, "#ffa000"],
  [/theme|style|dark|cyberpunk|blue|red|white|black/, "#ab47bc"],
  [/video|media|download|screen|record|capture|dvd/, "#ef5350"],
  [/weather|temperature|energy/, "#29b6f6"],
  [/travel|bus|transport|map/, "#00acc1"],
  [/food|snapple|trivia|facts|quote|dictionar/, "#ff8f00"],
  [/blockchain|bitcoin|crypto/, "#f7931a"],
];

/**
 * Colour for a tag chip. Known technologies use their brand colour, topics use a colour that names
 * what they are about (games, music, security, ...), and any other label gets a hue derived from
 * its own text so every distinct label still has its own stable colour.
 *
 * @param label The chip label (a technology, language or GitHub topic).
 * @returns A CSS colour usable in `color-mix`.
 */
export const getTagColor = (label: string): string => {
  const key = label
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-");
  const canonical = ALIASES[key] ?? key;
  const brand = TECH_COLORS[canonical];
  if (brand) return brand;
  const topic = TOPIC_COLORS.find(([pattern]) => pattern.test(canonical));
  if (topic) return topic[1];
  let hash = 0;
  for (const char of canonical) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return `hsl(${hash % 360} 62% 50%)`;
};
