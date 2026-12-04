import { type FirebaseStorage } from "firebase/storage";
import { storageInstanceRef } from "./storageInstanceRef";

/**
 * Get the initialized Firebase Storage instance
 * @returns Firebase Storage instance
 * @throws {Error} If Storage is not initialized
 */
export const getFirebaseStorage = (): FirebaseStorage => {
  if (!storageInstanceRef.current) {
    throw new Error("Firebase Storage not initialized. Call initializeFirebaseStorage() first.");
  }
  return storageInstanceRef.current;
};
