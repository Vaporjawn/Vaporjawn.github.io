// The one GraphQL document the snapshot runs. Everything is public data about one user, so the
// workflow's own GITHUB_TOKEN is enough.
export const ACTIVITY_QUERY = `
query ActivitySnapshot($login: String!, $since: GitTimestamp!, $from: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from) {
      contributionCalendar {
        weeks { contributionDays { date contributionCount } }
      }
      commitContributionsByRepository(maxRepositories: 25) {
        repository {
          nameWithOwner
          defaultBranchRef {
            target {
              ... on Commit {
                history(first: 25, since: $since) {
                  nodes { oid messageHeadline committedDate url author { user { login } } }
                }
              }
            }
          }
        }
      }
    }
    pullRequests(first: 50, orderBy: { field: CREATED_AT, direction: DESC }) {
      nodes { number title createdAt mergedAt closedAt state url repository { nameWithOwner } }
    }
    issues(first: 50, orderBy: { field: CREATED_AT, direction: DESC }) {
      nodes { number title createdAt closedAt state url repository { nameWithOwner } }
    }
    repositories(first: 30, orderBy: { field: PUSHED_AT, direction: DESC }, ownerAffiliations: OWNER, isFork: false) {
      nodes {
        nameWithOwner
        releases(first: 3, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes { tagName url publishedAt }
        }
      }
    }
  }
}`;
