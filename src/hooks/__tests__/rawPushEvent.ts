/**
 * Builds a raw GitHub PushEvent (no commits, as the live API now sends it).
 *
 * @param id - Event id
 * @param createdAt - ISO time
 * @returns Raw event object
 */
export const rawPushEvent = (id: string, createdAt: string) => ({
  id,
  type: "PushEvent",
  created_at: createdAt,
  repo: { name: "Vaporjawn/site", url: "u" },
  payload: { ref: "refs/heads/main", before: "aaa", head: "bbb" },
});
