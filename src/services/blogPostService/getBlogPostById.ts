import type { FirestoreBlogPost } from "../../types/blog";
import { getFirestoreDB } from "../../backend/firebase";
import { doc, getDoc } from "firebase/firestore";
import { COLLECTION_NAME } from "./COLLECTION_NAME";

/**
 * Get a single blog post by ID
 * @param id - Blog post ID
 * @returns Blog post or null if not found
 */
export const getBlogPostById = async (id: string): Promise<FirestoreBlogPost | null> => {
  const db = getFirestoreDB();
  const docRef = doc(db, COLLECTION_NAME, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return {
    id: docSnap.id,
    ...docSnap.data(),
  } as FirestoreBlogPost;
};
