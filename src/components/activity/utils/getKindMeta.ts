import { KIND_META } from "../kindMeta";
import type { ActivityKind, KindMeta } from "../types";

/**
 * Looks up display metadata for a kind, falling back to the catch-all entry for an unknown kind.
 *
 * @param kind - Event kind, possibly one this build does not know
 * @returns The metadata for the kind
 */
export const getKindMeta = (kind: ActivityKind | string): KindMeta =>
  KIND_META[kind as ActivityKind] ?? KIND_META.other;
