import { type FirebaseApp, initializeApp } from "firebase/app";
import { getFirebaseConfig } from "../config";
import { firebaseAppRef } from "./firebaseAppRef";

/**
 * Initialize Firebase app instance
 * @returns Initialized Firebase app
 */
export const initializeFirebaseApp = (): FirebaseApp => {
  if (firebaseAppRef.current) {
    return firebaseAppRef.current;
  }

  try {
    const config = getFirebaseConfig();
    firebaseAppRef.current = initializeApp(config);
    console.log("[Firebase] App initialized successfully");
    return firebaseAppRef.current;
  } catch (error) {
    console.error("[Firebase] Failed to initialize app:", error);
    throw error;
  }
};
