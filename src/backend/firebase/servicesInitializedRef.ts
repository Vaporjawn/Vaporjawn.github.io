/**
 * Mutable holder for the servicesInitialized module state. ES module bindings cannot be reassigned from another
 * file, so the value lives on `.current` and every reader and writer goes through this object.
 */
export const servicesInitializedRef: { current: boolean } = { current: false };
