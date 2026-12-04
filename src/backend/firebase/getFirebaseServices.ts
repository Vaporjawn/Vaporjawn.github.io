import type { FirebaseServices } from "./types";
import { servicesRef } from "./servicesRef";

/**
 * Get initialized Firebase services
 * @returns Firebase services container
 * @throws {Error} If services are not initialized
 */
export const getFirebaseServices = (): FirebaseServices => {
  if (!servicesRef.current) {
    throw new Error("Firebase services not initialized. Call initializeFirebase() first.");
  }
  return servicesRef.current;
};
