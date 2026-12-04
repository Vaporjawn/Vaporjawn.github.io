import type { BlogPostFormData, FirestoreBlogPost } from "../../types/blog";
import { getFirestoreDB } from "../../backend/firebase";
import { calculateReadTime } from "../../utils/readTimeEstimate";
import { Timestamp, doc, updateDoc } from "firebase/firestore";
import { isSlugUnique } from "./isSlugUnique";
import { getBlogPostById } from "./getBlogPostById";
import { COLLECTION_NAME } from "./COLLECTION_NAME";

/**
 * Update an existing blog post
 * @param id - Blog post ID
 * @param formData - Updated blog post form data
 * @param featuredImageUrl - Optional updated featured image URL
 */
export const updateBlogPost = async (
  id: string,
  formData: BlogPostFormData,
  featuredImageUrl?: string
): Promise<void> => {
  const db = getFirestoreDB();

  // Check if slug is unique (excluding current post)
  const isUnique = await isSlugUnique(formData.slug, id);
  if (!isUnique) {
    throw new Error(`Slug "${formData.slug}" is already taken`);
  }

  const readTime = calculateReadTime(formData.content);
  const now = Timestamp.now();

  // Get existing post to check if it was previously unpublished
  const existingPost = await getBlogPostById(id);
  const wasUnpublished = existingPost && !existingPost.published;
  const isNowPublished = formData.published;

  const updates: Partial<FirestoreBlogPost> = {
    title: formData.title,
    slug: formData.slug,
    description: formData.description,
    content: formData.content,
    excerpt: formData.excerpt || formData.content.substring(0, 200) + "...",
    author: formData.author,
    tags: formData.tags,
    published: formData.published,
    readTime,
    updatedAt: now,
  };

  // Update featured image if provided
  if (featuredImageUrl !== undefined) {
    updates.featuredImage = featuredImageUrl;
  }

  // Set publishedAt timestamp if publishing for the first time
  if (wasUnpublished && isNowPublished) {
    updates.publishedAt = now;
  }

  const docRef = doc(db, COLLECTION_NAME, id);
  await updateDoc(docRef, updates);
};
