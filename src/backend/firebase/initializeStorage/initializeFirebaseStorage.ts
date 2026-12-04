import type { FirebaseApp } from "firebase/app";
import { type FirebaseStorage, getStorage } from "firebase/storage";
import { storageInstanceRef } from "./storageInstanceRef";

/**
 * Initialize Firebase Storage
 * @param app - Firebase app instance
 * @returns Firebase Storage instance
 */
export const initializeFirebaseStorage = (app: FirebaseApp): FirebaseStorage => {
  if (storageInstanceRef.current) {
    return storageInstanceRef.current;
  }

  try {
    storageInstanceRef.current = getStorage(app);
    console.log("[Storage] Initialized successfully");
    return storageInstanceRef.current;
  } catch (error) {
    console.error("[Storage] Failed to initialize:", error);
    throw error;
  }
};
