import { getFirebaseStorage } from "../../backend/firebase";
import { ref, deleteObject } from "firebase/storage";

/**
 * Delete image from Firebase Storage
 * @param imageUrl - Full download URL of the image
 */
export const deleteImage = async (imageUrl: string): Promise<void> => {
  try {
    const storage = getFirebaseStorage();

    // Extract path from URL
    const urlObj = new URL(imageUrl);
    const pathMatch = urlObj.pathname.match(/\/o\/(.+)\?/);

    if (!pathMatch) {
      throw new Error("Invalid image URL");
    }

    const path = decodeURIComponent(pathMatch[1]);
    const storageRef = ref(storage, path);

    await deleteObject(storageRef);
    console.log("[ImageUpload] Image deleted successfully:", path);
  } catch (error) {
    console.error("[ImageUpload] Failed to delete image:", error);
    throw error;
  }
};
