import type { ActivitySnapshot } from "./ActivitySnapshot";
import type { GithubActivityItem } from "./GithubActivityItem";
import type { GithubActivityKind } from "./GithubActivityKind";

const KINDS: GithubActivityKind[] = [
  "push",
  "pr-open",
  "pr-merge",
  "pr-close",
  "release",
  "fork",
  "star",
  "issue-open",
  "issue-close",
  "issue-comment",
  "other",
];

/** Longest message or URL kept from the file, so a bad snapshot cannot flood the page. */
const MAX_TEXT = 300;

/**
 * Validates parsed snapshot JSON. The file is treated as untrusted input: entries with a missing id, message or parseable date are dropped, unknown kinds become "other", text is length-capped and contributions with a bad date or a negative or non-integer count are dropped.
 *
 * @param value - Result of JSON.parse
 * @returns A clean snapshot, or null when the document is not a version 1 snapshot
 */
export const parseActivitySnapshot = (value: unknown): ActivitySnapshot | null => {
  if (!value || typeof value !== "object") return null;
  const raw = value as Record<string, unknown>;
  if (raw.version !== 1 || typeof raw.generatedAt !== "string") return null;
  if (Number.isNaN(new Date(raw.generatedAt).getTime())) return null;
  if (!Array.isArray(raw.events) || !Array.isArray(raw.contributions)) return null;

  const events = raw.events.flatMap((item): GithubActivityItem[] => {
    if (!item || typeof item !== "object") return [];
    const e = item as Record<string, unknown>;
    if (typeof e.id !== "string" || typeof e.message !== "string" || typeof e.createdAt !== "string") return [];
    if (Number.isNaN(new Date(e.createdAt).getTime())) return [];
    const url = typeof e.url === "string" && /^https:\/\//.test(e.url) ? e.url.slice(0, MAX_TEXT) : undefined;
    return [
      {
        id: e.id.slice(0, MAX_TEXT),
        kind: KINDS.includes(e.kind as GithubActivityKind) ? (e.kind as GithubActivityKind) : "other",
        repo: typeof e.repo === "string" ? e.repo.slice(0, MAX_TEXT) : "unknown",
        message: e.message.slice(0, MAX_TEXT),
        createdAt: e.createdAt,
        url,
      },
    ];
  });

  const contributions = raw.contributions.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const c = item as Record<string, unknown>;
    if (typeof c.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(c.date)) return [];
    if (typeof c.count !== "number" || !Number.isInteger(c.count) || c.count < 0) return [];
    return [{ date: c.date, count: c.count }];
  });

  return { version: 1, generatedAt: raw.generatedAt, events, contributions };
};
