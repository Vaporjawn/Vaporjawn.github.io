import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const CHECKED_FOLDERS = ['src', 'e2e', 'scripts'];
const CHECKED_FILE = /\.(ts|tsx|mjs)$/;
// Other tools' files live in this repo too; they are not part of this project's structure.
const EXCLUDED = /backfill/i;

/**
 * Lists the source files the structure rules apply to: tracked and not-yet-tracked (but not ignored)
 * TypeScript and JavaScript modules under `src`, `e2e` and `scripts`. Files that git still lists but
 * that no longer exist on disk (a move or delete that has not been committed) are skipped, so the
 * check works on a tree in the middle of a refactor.
 */
export const listSourceFiles = (projectRoot) => {
  const output = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '--', ...CHECKED_FOLDERS], {
    cwd: projectRoot,
    encoding: 'utf8',
  });
  return output
    .split('\n')
    .map((line) => line.trim())
    .filter((file) => file && CHECKED_FILE.test(file) && !EXCLUDED.test(file) && existsSync(path.join(projectRoot, file)));
};
