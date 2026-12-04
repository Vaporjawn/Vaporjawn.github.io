import type { SecureStorageOptions } from "./SecureStorageOptions";
import type { CacheEnvelope } from "./CacheEnvelope";

/**
 * Securely retrieve data from localStorage with versioning and validation
 */
export const getSecureItem = <T>(
  key: string,
  options: SecureStorageOptions = {}
): T | null => {
  const { version = 1, ttlMs } = options;

  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const envelope: CacheEnvelope<T> = JSON.parse(raw);

    // Version validation - prevent using incompatible cache
    if (envelope.version !== version) {
      console.warn(`[SecureStorage] Version mismatch for key: ${key}. Expected ${version}, got ${envelope.version}`);
      localStorage.removeItem(key); // Clear invalid cache
      return null;
    }

    // TTL validation - expire old data
    if (ttlMs !== undefined) {
      const age = Date.now() - envelope.timestamp;
      if (age >= ttlMs) {
        console.debug(`[SecureStorage] Expired cache for key: ${key} (age: ${age}ms, TTL: ${ttlMs}ms)`);
        localStorage.removeItem(key);
        return null;
      }
    }

    // Future enhancement: Validate checksum for integrity
    if (envelope.checksum) {
      // const computed = generateChecksum(JSON.stringify(envelope.data));
      // if (computed !== envelope.checksum) {
      //   console.error(`[SecureStorage] Checksum validation failed for key: ${key}`);
      //   localStorage.removeItem(key); // Clear corrupted cache
      //   return null;
      // }
    }

    return envelope.data;
  } catch (error) {
    // Handle corrupted data gracefully
    console.error(`[SecureStorage] Failed to retrieve data: ${key}`, error);

    // Clear corrupted cache
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore cleanup errors
    }

    return null;
  }
};
