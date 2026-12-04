import { type Analytics } from "firebase/analytics";

/**
 * Mutable holder for the analyticsInstance module state. ES module bindings cannot be reassigned from another
 * file, so the value lives on `.current` and every reader and writer goes through this object.
 */
export const analyticsInstanceRef: { current: Analytics | null } = { current: null };
