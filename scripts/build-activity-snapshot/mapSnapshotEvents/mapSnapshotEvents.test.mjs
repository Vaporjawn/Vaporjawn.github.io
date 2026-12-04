import { describe, expect, it } from 'vitest';
import { mapSnapshotEvents } from './mapSnapshotEvents.mjs';
import { mapContributionDays } from '../mapContributionDays/mapContributionDays.mjs';

const user = {
  contributionsCollection: {
    commitContributionsByRepository: [
      {
        repository: {
          nameWithOwner: 'Vaporjawn/site',
          defaultBranchRef: {
            target: {
              history: {
                nodes: [
                  { oid: 'a1', messageHeadline: 'Fix header', committedDate: '2026-12-03T10:00:00Z', url: 'u1', author: { user: { login: 'Vaporjawn' } } },
                  { oid: 'a2', messageHeadline: 'Someone else', committedDate: '2026-12-03T11:00:00Z', url: 'u2', author: { user: { login: 'other' } } },
                  { oid: 'a3', messageHeadline: 'Too old', committedDate: '2026-01-01T00:00:00Z', url: 'u3', author: { user: { login: 'vaporjawn' } } },
                ],
              },
            },
          },
        },
      },
    ],
  },
  pullRequests: {
    nodes: [
      { number: 1, title: 'Merged one', url: 'p1', state: 'MERGED', createdAt: '2026-12-01T00:00:00Z', mergedAt: '2026-12-02T00:00:00Z', closedAt: '2026-12-02T00:00:00Z', repository: { nameWithOwner: 'Vaporjawn/site' } },
      { number: 2, title: 'Dropped', url: 'p2', state: 'CLOSED', createdAt: '2026-12-01T01:00:00Z', mergedAt: null, closedAt: '2026-12-02T01:00:00Z', repository: { nameWithOwner: 'Vaporjawn/site' } },
    ],
  },
  issues: {
    nodes: [{ number: 5, title: 'Bug', url: 'i5', state: 'CLOSED', createdAt: '2026-11-30T00:00:00Z', closedAt: '2026-12-01T12:00:00Z', repository: { nameWithOwner: 'Vaporjawn/site' } }],
  },
  repositories: {
    nodes: [{ nameWithOwner: 'Vaporjawn/site', releases: { nodes: [{ tagName: 'v1.0.0', publishedAt: '2026-12-02T12:00:00Z', url: 'r1' }, { tagName: 'draft', publishedAt: null, url: 'r2' }] } }],
  },
};

describe('mapSnapshotEvents', () => {
  const events = mapSnapshotEvents(user, 'Vaporjawn', '2026-11-01T00:00:00Z');
  const byId = Object.fromEntries(events.map((e) => [e.id, e]));

  it('keeps only the user\'s own commits inside the window', () => {
    expect(byId['commit:a1']).toMatchObject({ kind: 'push', message: 'Fix header' });
    expect(byId['commit:a2']).toBeUndefined();
    expect(byId['commit:a3']).toBeUndefined();
  });

  it('separates merged, closed and opened pull requests', () => {
    expect(byId['pr-merge:Vaporjawn/site#1'].kind).toBe('pr-merge');
    expect(byId['pr-open:Vaporjawn/site#1'].kind).toBe('pr-open');
    expect(byId['pr-close:Vaporjawn/site#2'].kind).toBe('pr-close');
    expect(byId['pr-merge:Vaporjawn/site#2']).toBeUndefined();
  });

  it('maps issues and skips unpublished releases', () => {
    expect(byId['issue-open:Vaporjawn/site#5'].kind).toBe('issue-open');
    expect(byId['issue-close:Vaporjawn/site#5'].kind).toBe('issue-close');
    expect(byId['release:Vaporjawn/site@v1.0.0'].kind).toBe('release');
    expect(byId['release:Vaporjawn/site@draft']).toBeUndefined();
  });

  it('sorts newest first and survives an empty response', () => {
    const times = events.map((e) => Date.parse(e.createdAt));
    expect([...times].sort((a, b) => b - a)).toEqual(times);
    expect(mapSnapshotEvents(undefined, 'x', '2026-01-01T00:00:00Z')).toEqual([]);
  });
});

describe('mapContributionDays', () => {
  it('flattens weeks into sorted { date, count } entries', () => {
    const days = mapContributionDays({
      weeks: [
        { contributionDays: [{ date: '2026-12-03', contributionCount: 2 }, { date: '2026-12-02', contributionCount: 0 }] },
        { contributionDays: [{ date: '2026-12-04', contributionCount: 5 }] },
      ],
    });
    expect(days).toEqual([
      { date: '2026-12-02', count: 0 },
      { date: '2026-12-03', count: 2 },
      { date: '2026-12-04', count: 5 },
    ]);
    expect(mapContributionDays(undefined)).toEqual([]);
  });
});
