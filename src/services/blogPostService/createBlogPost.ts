import type { BlogPostFormData, FirestoreBlogPost } from "../../types/blog";
import { getFirestoreDB } from "../../backend/firebase";
import { calculateReadTime } from "../../utils/readTimeEstimate";
import { Timestamp, addDoc, collection } from "firebase/firestore";
import { isSlugUnique } from "./isSlugUnique";
import { COLLECTION_NAME } from "./COLLECTION_NAME";

/**
 * Create a new blog post
 * @param formData - Blog post form data
 * @param authorId - Firebase Auth UID
 * @param featuredImageUrl - Optional featured image URL from Storage
 * @returns Created blog post ID
 */
export const createBlogPost = async (
  formData: BlogPostFormData,
  authorId: string,
  featuredImageUrl?: string
): Promise<string> => {
  const db = getFirestoreDB();

  // Ensure slug is unique
  const isUnique = await isSlugUnique(formData.slug);
  if (!isUnique) {
    throw new Error(`Slug "${formData.slug}" is already taken`);
  }

  const readTime = calculateReadTime(formData.content);
  const now = Timestamp.now();

  const blogPost: Omit<FirestoreBlogPost, "id"> = {
    title: formData.title,
    slug: formData.slug,
    description: formData.description,
    content: formData.content,
    excerpt: formData.excerpt || formData.content.substring(0, 200) + "...",
    author: formData.author,
    authorId,
    featuredImage: featuredImageUrl,
    tags: formData.tags,
    published: formData.published,
    readTime,
    createdAt: now,
    updatedAt: now,
    publishedAt: formData.published ? now : undefined,
    views: 0,
  };

  const docRef = await addDoc(collection(db, COLLECTION_NAME), blogPost);
  return docRef.id;
};
