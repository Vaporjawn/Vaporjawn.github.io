/**
 * Families of related labels, tried in order; the first pattern that matches a label supplies the
 * colour its siblings are shaded from. Brand families come first so "twitch-bot" is still twitch
 * purple, then topics by what they are about (games, music, security, ...).
 */
export const TAG_FAMILIES: ReadonlyArray<readonly [RegExp, string]> = [
  [/betterdiscord/, "#3e82e5"],
  [/discord/, "#5865f2"],
  [/twitch/, "#9146ff"],
  [/youtube/, "#ff0000"],
  [/steam/, "#66c0f4"],
  [/riot|valorant/, "#d32936"],
  [/dota/, "#a72614"],
  [/chess/, "#a67c52"],
  [/c-?sharp|^csh|cshtml|^cshap/, "#68217a"],
  [/electron/, "#47848f"],
  [/eslint/, "#4b32c3"],
  [/mysql/, "#00758f"],
  [/lastfm|scrobbl/, "#d51007"],
  [/listenbrainz/, "#eb743b"],
  [/spotify/, "#1db954"],
  [/esperanto/, "#009900"],
  [/toki|sitelen|nasin/, "#f2c200"],
  [/klingon|tlhingan/, "#b71c1c"],
  [/wikitree/, "#4f8f3a"],
  [/familysearch/, "#8cb83c"],
  [/gedcom/, "#8d6e63"],
  [/javascript|^js-/, "#f0db4f"],
  [/python|^pythong/, "#3776ab"],
  [/^p5|processing/, "#ed225d"],
  [/typescript/, "#3178c6"],
  [/^react/, "#61dafb"],
  [/^vite/, "#9d7bff"],
  [/chrome/, "#4285f4"],
  [/mp3|music|audio|sound|playlist/, "#1db954"],
  [
    /conlang|linguist|grammar|translat|language|morpholog|tokenizer|nlp|dyslex/,
    "#16a085",
  ],
  [
    /encrypt|crypto|secret|security|aes|audit|fraud|fake|review-detection/,
    "#d32f2f",
  ],
  [/genealog|family/, "#a1887f"],
  [
    /universit|college|temple|school|education|^cis$|drexel|learning/,
    "#9d2235",
  ],
  [
    /game|arcade|snake|snek|pong|flappy|checkers|tic-?tac|maze|sudoku|puzzle|strategy|esports|melee|smash|catch|slot|guess/,
    "#ec407a",
  ],
  [/calculator|math|number|prime|equation|rgb|color/, "#f57c00"],
  [
    /algorithm|sort|solver|brute|queens|traveling|n-body|problem|solution/,
    "#8e24aa",
  ],
  [
    /visual|canvas|simulat|physics|orbital|space|black-?hole|gravity|demoscene/,
    "#7e57c2",
  ],
  [
    /machine|\bai\b|sentiment|classification|ocr|data-science|handwriting/,
    "#00bfa5",
  ],
  [/test|cucumber/, "#43a047"],
  [
    /cli|command|terminal|script|regex|regular-expression|pattern|utility|tool/,
    "#78909c",
  ],
  [/api|rest|server|backend|routes|websocket|database|geocod/, "#0288d1"],
  [
    /frontend|front-end|website|webapp|web-app|webpage|web$|static|portfolio|interactive|ui$/,
    "#26a69a",
  ],
  [/desktop|cross-platform|gui|app$|linux|windows|macos/, "#546e7a"],
  [/open-?source|hacktoberfest|awesome|template|example|demo/, "#ffa000"],
  [/theme|style|dark|cyberpunk|blue|red|white|black/, "#ab47bc"],
  [/video|media|download|screen|record|capture|dvd/, "#ef5350"],
  [/weather|temperature|energy/, "#29b6f6"],
  [/travel|bus|transport|map/, "#00acc1"],
  [/food|snapple|trivia|facts|quote|dictionar/, "#ff8f00"],
  [/blockchain|bitcoin/, "#f7931a"],
];
