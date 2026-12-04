import type { FirebaseApp } from "firebase/app";
import { type Firestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager, getFirestore } from "firebase/firestore";
import { firestoreInstanceRef } from "./firestoreInstanceRef";

/**
 * Initialize Firestore with offline persistence
 * @param app - Firebase app instance
 * @param enablePersistence - Enable offline persistence (default: true)
 * @returns Firestore instance
 */
export const initializeFirestoreDB = (
  app: FirebaseApp,
  enablePersistence = true
): Firestore => {
  if (firestoreInstanceRef.current) {
    return firestoreInstanceRef.current;
  }

  try {
    if (enablePersistence) {
      // Initialize with offline persistence for better UX
      firestoreInstanceRef.current = initializeFirestore(app, {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      });
      console.log("[Firestore] Initialized with offline persistence");
    } else {
      firestoreInstanceRef.current = getFirestore(app);
      console.log("[Firestore] Initialized without persistence");
    }

    return firestoreInstanceRef.current;
  } catch (error) {
    console.error("[Firestore] Failed to initialize:", error);
    throw error;
  }
};
