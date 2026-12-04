import { type FirebaseStorage } from "firebase/storage";

/**
 * Mutable holder for the storageInstance module state. ES module bindings cannot be reassigned from another
 * file, so the value lives on `.current` and every reader and writer goes through this object.
 */
export const storageInstanceRef: { current: FirebaseStorage | null } = { current: null };
