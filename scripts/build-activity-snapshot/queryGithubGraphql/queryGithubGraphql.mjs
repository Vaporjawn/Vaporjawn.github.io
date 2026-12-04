/**
 * Runs one GraphQL query against the GitHub API and returns its data. Throws when the request fails or GraphQL reports errors.
 *
 * @param {{ token: string, query: string, variables: Record<string, unknown> }} options - Token, document and variables
 * @returns {Promise<any>} The `data` object of the response
 */
export const queryGithubGraphql = async ({ token, query, variables }) => {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'vaporjawn-activity-snapshot' },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) throw new Error(`GitHub GraphQL request failed (${response.status})`);
  const body = await response.json();
  if (body.errors?.length) throw new Error(`GitHub GraphQL errors: ${body.errors.map((e) => e.message).join('; ')}`);
  return body.data;
};
