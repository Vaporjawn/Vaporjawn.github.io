import type { SecureStorageOptions } from "./SecureStorageOptions";
import type { CacheEnvelope } from "./CacheEnvelope";
import { cleanupOldestItems } from "./cleanupOldestItems";

/**
 * Securely store data in localStorage with versioning and error handling
 */
export const setSecureItem = <T>(
  key: string,
  data: T,
  options: SecureStorageOptions = {}
): boolean => {
  const { version = 1, enableChecksum = false } = options;

  try {
    const envelope: CacheEnvelope<T> = {
      version,
      timestamp: Date.now(),
      data,
    };

    // Future enhancement: Add checksum for integrity validation
    if (enableChecksum) {
      // envelope.checksum = generateChecksum(JSON.stringify(data));
    }

    localStorage.setItem(key, JSON.stringify(envelope));
    return true;
  } catch (error) {
    // Handle quota exceeded gracefully
    if (error instanceof Error && error.name === "QuotaExceededError") {
      console.warn(`[SecureStorage] Quota exceeded for key: ${key}. Attempting cleanup...`);

      // Attempt to free space by removing oldest items
      try {
        cleanupOldestItems(1);
        // Retry after cleanup
        localStorage.setItem(key, JSON.stringify({
          version,
          timestamp: Date.now(),
          data,
        }));
        return true;
      } catch {
        console.error(`[SecureStorage] Failed to store data after cleanup: ${key}`);
        return false;
      }
    }

    console.error(`[SecureStorage] Failed to store data: ${key}`, error);
    return false;
  }
};
