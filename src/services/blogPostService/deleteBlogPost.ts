import { getFirestoreDB } from "../../backend/firebase";
import { doc, deleteDoc } from "firebase/firestore";
import { COLLECTION_NAME } from "./COLLECTION_NAME";

/**
 * Delete a blog post
 * @param id - Blog post ID
 */
export const deleteBlogPost = async (id: string): Promise<void> => {
  const db = getFirestoreDB();
  const docRef = doc(db, COLLECTION_NAME, id);
  await deleteDoc(docRef);
};
