import { type FirebaseApp } from "firebase/app";
import { firebaseAppRef } from "./firebaseAppRef";

/**
 * Get the initialized Firebase app instance
 * @returns Firebase app instance
 * @throws {Error} If app is not initialized
 */
export const getFirebaseApp = (): FirebaseApp => {
  if (!firebaseAppRef.current) {
    throw new Error("Firebase app not initialized. Call initializeFirebaseApp() first.");
  }
  return firebaseAppRef.current;
};
