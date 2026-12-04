import { ACTIVITY_QUERY } from '../activityQuery.mjs';
import { mapContributionDays } from '../mapContributionDays/mapContributionDays.mjs';
import { mapSnapshotEvents } from '../mapSnapshotEvents/mapSnapshotEvents.mjs';
import { queryGithubGraphql } from '../queryGithubGraphql/queryGithubGraphql.mjs';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Builds the activity snapshot: 90 days of events plus the daily contribution counts of the last 364 days.
 *
 * @param {{ token: string, login: string, now?: Date }} options - GitHub token, user login and an injectable clock
 * @returns {Promise<{ version: 1, generatedAt: string, events: object[], contributions: object[] }>} The document written to public/data/activity.json
 */
export const buildSnapshot = async ({ token, login, now = new Date() }) => {
  const since = new Date(now.getTime() - 90 * DAY_MS).toISOString();
  const from = new Date(now.getTime() - 364 * DAY_MS).toISOString();
  const data = await queryGithubGraphql({ token, query: ACTIVITY_QUERY, variables: { login, since, from } });
  return {
    version: 1,
    generatedAt: now.toISOString(),
    events: mapSnapshotEvents(data.user, login, since),
    contributions: mapContributionDays(data.user?.contributionsCollection?.contributionCalendar),
  };
};
