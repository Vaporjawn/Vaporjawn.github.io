/**
 * Delete all images for a blog post
 * @param postId - Blog post ID
 */
export const deletePostImages = async (postId: string): Promise<void> => {
  // Note: Firebase Storage doesn't support deleting entire folders directly
  // In production, you'd want to list all files and delete them individually
  // or use Cloud Functions to handle this
  console.log("[ImageUpload] Deleting images for post:", postId);
  // Implementation would require listing all files in the folder first
};
