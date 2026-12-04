/**
 * Firebase services initialization and exports
 * @module backend/firebase
 */
export { initializeFirebase } from "./initializeFirebase";
export { getFirebaseServices } from "./getFirebaseServices";
export { isFirebaseInitialized } from "./isFirebaseInitialized";
// Export types
export type { FirebaseConfig, FirebaseServices, FirebaseInitOptions } from "./types";
// Export individual initialization functions
export { initializeFirebaseApp, getFirebaseApp } from "./initializeApp";
export { initializeFirebaseAnalytics, getFirebaseAnalytics } from "./initializeAnalytics";
export { initializeFirestoreDB, getFirestoreDB } from "./initializeFirestore";
export { initializeFirebaseStorage, getFirebaseStorage } from "./initializeStorage";
export { getFirebaseConfig } from "./config";
