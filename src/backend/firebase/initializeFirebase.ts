import type { FirebaseInitOptions, FirebaseServices } from "./types";
import { initializeFirebaseApp } from "./initializeApp";
import { initializeFirebaseAnalytics } from "./initializeAnalytics";
import { initializeFirestoreDB } from "./initializeFirestore";
import { initializeFirebaseStorage } from "./initializeStorage";
import { servicesInitializedRef } from "./servicesInitializedRef";
import { servicesRef } from "./servicesRef";

/**
 * Initialize all Firebase services
 * @param options - Initialization options
 * @returns Firebase services container
 */
export const initializeFirebase = (options: FirebaseInitOptions = {}): FirebaseServices => {
  if (servicesInitializedRef.current && servicesRef.current) {
    return servicesRef.current;
  }

  const { enableAnalytics = true, enableOfflinePersistence = true } = options;

  try {
    const app = initializeFirebaseApp();
    const analytics = enableAnalytics ? initializeFirebaseAnalytics(app) : null;
    const firestore = initializeFirestoreDB(app, enableOfflinePersistence);
    const storage = initializeFirebaseStorage(app);

    servicesRef.current = {
      app,
      analytics,
      firestore,
      storage,
    };

    servicesInitializedRef.current = true;
    console.log("[Firebase] All services initialized successfully");

    return servicesRef.current;
  } catch (error) {
    console.error("[Firebase] Failed to initialize services:", error);
    throw error;
  }
};
