/** Longest message kept per event. */
const MAX_MESSAGE = 200;

/**
 * Turns the GraphQL result into the timeline events the page reads: one `push` event per commit by the user (message = commit headline), pull requests opened, merged and closed, issues opened and closed, and releases. Anything older than `since` is dropped and the list is sorted newest first.
 *
 * @param {any} user - The `user` object of the GraphQL response
 * @param {string} login - The user's login, used to keep only their own commits
 * @param {string} since - ISO time; older events are dropped
 * @returns {Array<{ id: string, kind: string, repo: string, message: string, createdAt: string, url?: string }>} Events, newest first
 */
export const mapSnapshotEvents = (user, login, since) => {
  const events = [];
  /** Clips text to the longest message kept. */
  const clip = (text) => String(text ?? '').slice(0, MAX_MESSAGE);

  for (const entry of user?.contributionsCollection?.commitContributionsByRepository ?? []) {
    const repo = entry.repository?.nameWithOwner;
    for (const commit of entry.repository?.defaultBranchRef?.target?.history?.nodes ?? []) {
      const author = commit.author?.user?.login;
      if (author && author.toLowerCase() !== login.toLowerCase()) continue;
      events.push({ id: `commit:${commit.oid}`, kind: 'push', repo, message: clip(commit.messageHeadline), createdAt: commit.committedDate, url: commit.url });
    }
  }

  for (const pr of user?.pullRequests?.nodes ?? []) {
    const repo = pr.repository?.nameWithOwner;
    const base = { repo, url: pr.url };
    events.push({ ...base, id: `pr-open:${repo}#${pr.number}`, kind: 'pr-open', message: clip(`Opened PR #${pr.number}: ${pr.title}`), createdAt: pr.createdAt });
    if (pr.mergedAt) {
      events.push({ ...base, id: `pr-merge:${repo}#${pr.number}`, kind: 'pr-merge', message: clip(`Merged PR #${pr.number}: ${pr.title}`), createdAt: pr.mergedAt });
    } else if (pr.state === 'CLOSED' && pr.closedAt) {
      events.push({ ...base, id: `pr-close:${repo}#${pr.number}`, kind: 'pr-close', message: clip(`Closed PR #${pr.number}: ${pr.title}`), createdAt: pr.closedAt });
    }
  }

  for (const issue of user?.issues?.nodes ?? []) {
    const repo = issue.repository?.nameWithOwner;
    const base = { repo, url: issue.url };
    events.push({ ...base, id: `issue-open:${repo}#${issue.number}`, kind: 'issue-open', message: clip(`Opened issue #${issue.number}: ${issue.title}`), createdAt: issue.createdAt });
    if (issue.state === 'CLOSED' && issue.closedAt) {
      events.push({ ...base, id: `issue-close:${repo}#${issue.number}`, kind: 'issue-close', message: clip(`Closed issue #${issue.number}: ${issue.title}`), createdAt: issue.closedAt });
    }
  }

  for (const repository of user?.repositories?.nodes ?? []) {
    for (const release of repository.releases?.nodes ?? []) {
      if (!release.publishedAt) continue;
      events.push({ id: `release:${repository.nameWithOwner}@${release.tagName}`, kind: 'release', repo: repository.nameWithOwner, message: clip(`Published release ${release.tagName}`), createdAt: release.publishedAt, url: release.url });
    }
  }

  const cutoff = new Date(since).getTime();
  const seen = new Set();
  return events
    .filter((event) => new Date(event.createdAt).getTime() >= cutoff && !seen.has(event.id) && seen.add(event.id))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};
