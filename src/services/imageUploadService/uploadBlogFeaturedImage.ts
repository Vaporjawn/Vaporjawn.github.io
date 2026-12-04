import { getFirebaseStorage } from "../../backend/firebase";
import { ref, type UploadTask, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import type { UploadProgressCallback } from "./UploadProgressCallback";
import { validateImageFile } from "./validateImageFile";
import { generateUniqueFilename } from "./generateUniqueFilename";

/**
 * Upload blog featured image to Firebase Storage
 * @param file - Image file to upload
 * @param postId - Blog post ID for organizing images
 * @param onProgress - Optional progress callback
 * @returns Download URL of uploaded image
 */
export const uploadBlogFeaturedImage = async (
  file: File,
  postId: string,
  onProgress?: UploadProgressCallback
): Promise<string> => {
  validateImageFile(file);

  const storage = getFirebaseStorage();
  const filename = generateUniqueFilename(file.name);
  const storagePath = `blog-images/${postId}/featured-${filename}`;
  const storageRef = ref(storage, storagePath);

  return new Promise((resolve, reject) => {
    const uploadTask: UploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        onProgress?.(progress);
      },
      (error) => {
        console.error("[ImageUpload] Upload failed:", error);
        reject(new Error(`Upload failed: ${error.message}`));
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
};
