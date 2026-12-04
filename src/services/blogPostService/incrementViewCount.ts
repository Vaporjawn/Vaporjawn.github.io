import { getFirestoreDB } from "../../backend/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { COLLECTION_NAME } from "./COLLECTION_NAME";
import { getBlogPostById } from "./getBlogPostById";

/**
 * Increment view count for a blog post
 * @param id - Blog post ID
 */
export const incrementViewCount = async (id: string): Promise<void> => {
  const db = getFirestoreDB();
  const docRef = doc(db, COLLECTION_NAME, id);
  const post = await getBlogPostById(id);

  if (post) {
    await updateDoc(docRef, {
      views: (post.views || 0) + 1,
    });
  }
};
