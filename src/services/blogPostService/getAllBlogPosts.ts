import type { FirestoreBlogPost } from "../../types/blog";
import { getFirestoreDB } from "../../backend/firebase";
import { type QueryConstraint, orderBy, where, query, collection, getDocs } from "firebase/firestore";
import { COLLECTION_NAME } from "./COLLECTION_NAME";

/**
 * Get all blog posts
 * @param published - Filter by published status (optional)
 * @returns Array of blog posts
 */
export const getAllBlogPosts = async (published?: boolean): Promise<FirestoreBlogPost[]> => {
  const db = getFirestoreDB();
  const constraints: QueryConstraint[] = [orderBy("createdAt", "desc")];

  if (published !== undefined) {
    constraints.unshift(where("published", "==", published));
  }

  const q = query(collection(db, COLLECTION_NAME), ...constraints);
  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  } as FirestoreBlogPost));
};
