import { hashPassword } from "./hashPassword";

/**
 * Verify a password against a stored hash
 *
 * @param password - Plain text password to verify
 * @param storedHash - Hex string hash to compare against
 * @returns True if password matches hash, false otherwise
 *
 * @example
 * const isValid = await verifyPassword('myPassword', storedHash);
 * if (isValid) {
 *   console.log('Password correct!');
 * }
 */
export const verifyPassword = async (
  password: string,
  storedHash: string
): Promise<boolean> => {
  const inputHash = await hashPassword(password);
  return inputHash === storedHash;
};
