import { type FirebaseApp } from "firebase/app";

/**
 * Mutable holder for the firebaseApp module state. ES module bindings cannot be reassigned from another
 * file, so the value lives on `.current` and every reader and writer goes through this object.
 */
export const firebaseAppRef: { current: FirebaseApp | null } = { current: null };
