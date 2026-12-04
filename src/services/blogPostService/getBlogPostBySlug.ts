import type { FirestoreBlogPost } from "../../types/blog";
import { getFirestoreDB } from "../../backend/firebase";
import { query, collection, where, limit, getDocs } from "firebase/firestore";
import { COLLECTION_NAME } from "./COLLECTION_NAME";

/**
 * Get a blog post by slug
 * @param slug - Blog post slug
 * @returns Blog post or null if not found
 */
export const getBlogPostBySlug = async (slug: string): Promise<FirestoreBlogPost | null> => {
  const db = getFirestoreDB();
  const q = query(
    collection(db, COLLECTION_NAME),
    where("slug", "==", slug),
    limit(1)
  );
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return null;
  }

  const [doc] = snapshot.docs;
  return {
    id: doc.id,
    ...doc.data(),
  } as FirestoreBlogPost;
};
