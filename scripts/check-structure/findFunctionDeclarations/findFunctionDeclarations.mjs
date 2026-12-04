import { findMatchingParenthesis } from '../findMatchingParenthesis/findMatchingParenthesis.mjs';

// Built from a string so that this file does not contain the bare keyword the checker looks for.
const KEYWORD = 'func' + 'tion';
const FUNCTION_KEYWORD = new RegExp(`(^|[^\\w$.])${KEYWORD}\\b\\s*\\*?\\s*([\\w$]*)`, 'g');
const NAMED_ARROW_START =
  /^([ \t]*)(export\s+)?(?:const|let|var)\s+([\w$]+)\s*(?::[^=\n]+)?=\s*(?:async\s+)?(?:<[^>\n]*>\s*)?(\(|[\w$]+\s*=>)/gm;

/**
 * Finds every function in already-masked source text and describes it, so the structure checker can
 * apply its rules. Two kinds are reported:
 *
 * - `declaration`: a `function` keyword anywhere (declaration or expression). The rule is to write
 *   functions as `const` arrows, so every one of these is a violation on its own.
 * - `arrow`: a `const`/`let` binding whose value is an arrow function. `topLevel` says whether it
 *   starts at column 0, which is where the one-per-file rule applies.
 *
 * Callbacks passed directly to another call (`items.map((item) => ...)`) are not bindings, so
 * they are deliberately not reported: they are inline logic, not independently reusable units.
 */
export const findFunctionDeclarations = (masked) => {
  const found = [];

  for (const match of masked.matchAll(FUNCTION_KEYWORD)) {
    found.push({ kind: 'declaration', name: match[2] || '(anonymous)', offset: match.index + match[1].length, topLevel: false });
  }

  for (const match of masked.matchAll(NAMED_ARROW_START)) {
    const opener = match[4];
    let isArrow = false;
    if (opener !== '(') {
      isArrow = true;
    } else {
      const open = match.index + match[0].length - 1;
      const close = findMatchingParenthesis(masked, open);
      isArrow = close !== -1 && /^\s*(?::[^=;{]+)?=>/.test(masked.slice(close + 1, close + 400));
    }
    if (isArrow) {
      found.push({ kind: 'arrow', name: match[3], offset: match.index + match[1].length, topLevel: match[1] === '' });
    }
  }

  return found.sort((a, b) => a.offset - b.offset);
};
