import { type Firestore } from "firebase/firestore";
import { firestoreInstanceRef } from "./firestoreInstanceRef";

/**
 * Get the initialized Firestore instance
 * @returns Firestore instance
 * @throws {Error} If Firestore is not initialized
 */
export const getFirestoreDB = (): Firestore => {
  if (!firestoreInstanceRef.current) {
    throw new Error("Firestore not initialized. Call initializeFirestoreDB() first.");
  }
  return firestoreInstanceRef.current;
};
