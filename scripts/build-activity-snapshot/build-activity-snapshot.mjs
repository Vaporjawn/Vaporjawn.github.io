#!/usr/bin/env node
// Writes public/data/activity.json from the GitHub GraphQL API so the Activity page can read 90 days of
// real activity (commit messages, merged PRs, releases) and the contribution calendar without calling
// the API from every visitor's browser. It needs GITHUB_TOKEN; without one (a plain local build) it
// logs a line and exits cleanly. A failure also exits cleanly after a warning, because the page falls
// back to the live events API when the file is missing. The output is not committed (see .gitignore).
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSnapshot } from './buildSnapshot/buildSnapshot.mjs';

const token = process.env.GITHUB_TOKEN;
const login = process.env.GITHUB_LOGIN || 'Vaporjawn';

if (!token) {
  console.log('[activity-snapshot] GITHUB_TOKEN is not set; skipping (the page will use the live API).');
} else {
  try {
    const snapshot = await buildSnapshot({ token, login });
    const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/data');
    mkdirSync(outDir, { recursive: true });
    writeFileSync(path.join(outDir, 'activity.json'), `${JSON.stringify(snapshot)}\n`);
    console.log(`[activity-snapshot] wrote ${snapshot.events.length} events and ${snapshot.contributions.length} contribution days.`);
  } catch (error) {
    console.warn(`[activity-snapshot] skipped: ${error instanceof Error ? error.message : error}`);
  }
}
