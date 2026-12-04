import { createHash } from "crypto";

/**
 * Generate SHA-256 hash from password
 * @param {string} password - The password to hash
 * @returns {string} Hex-encoded SHA-256 hash
 */
export const generateHash = (password) => {
  return createHash('sha256').update(password).digest('hex');
};
