import { ALL_KINDS, KIND_META } from "../kindMeta";
import type { ActivityKind } from "../types";

/**
 * Lists the kinds that are shown before the visitor picks any filter.
 *
 * @returns Default visible kinds in chip order
 */
export const getDefaultVisibleKinds = (): ActivityKind[] =>
  ALL_KINDS.filter((kind) => KIND_META[kind].defaultVisible);
