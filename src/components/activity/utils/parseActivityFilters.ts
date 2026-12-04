import { ALL_KINDS } from "../kindMeta";
import type { ActivityFilters, ActivityKind, ActivitySource } from "../types";

const SOURCES: ActivitySource[] = ["GitHub", "npm", "Blog"];

/**
 * Reads the activity filters out of the page's query string. Unknown kinds and sources are ignored, so a stale or hand-edited link still opens a sensible view.
 *
 * @param params - The page's URL search params
 * @returns Filters; kinds is null when the link names no usable kind
 */
export const parseActivityFilters = (params: URLSearchParams): ActivityFilters => {
  const kindsParam = params.get("kinds");
  const kinds = kindsParam
    ? (kindsParam.split(",").filter((k): k is ActivityKind => ALL_KINDS.includes(k as ActivityKind)))
    : [];
  const sourceParam = params.get("src") ?? "";
  const source = SOURCES.find((s) => s === sourceParam) ?? "all";
  return {
    kinds: kinds.length > 0 ? kinds : null,
    source,
    repo: params.get("repo") ?? "",
    query: params.get("q") ?? "",
  };
};
