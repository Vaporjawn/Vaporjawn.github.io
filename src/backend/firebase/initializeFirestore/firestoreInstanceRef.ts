import { type Firestore } from "firebase/firestore";

/**
 * Mutable holder for the firestoreInstance module state. ES module bindings cannot be reassigned from another
 * file, so the value lives on `.current` and every reader and writer goes through this object.
 */
export const firestoreInstanceRef: { current: Firestore | null } = { current: null };
