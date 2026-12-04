import type { FirebaseServices } from "./types";

/**
 * Mutable holder for the services module state. ES module bindings cannot be reassigned from another
 * file, so the value lives on `.current` and every reader and writer goes through this object.
 */
export const servicesRef: { current: FirebaseServices | null } = { current: null };
