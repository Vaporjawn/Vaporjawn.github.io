/**
 * Clear all cache items (useful for logout or data reset)
 */
export const clearAllCache = (): void => {
  try {
    const keysToRemove: string[] = [];

    // Collect all cache keys
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;

      // Only remove items that look like cache (have envelope structure)
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.version !== undefined && parsed.timestamp !== undefined) {
            keysToRemove.push(key);
          }
        }
      } catch {
        // Skip non-JSON items
        continue;
      }
    }

    // Remove identified cache items
    keysToRemove.forEach(key => {
      localStorage.removeItem(key);
    });

    console.debug(`[SecureStorage] Cleared ${keysToRemove.length} cache items`);
  } catch (error) {
    console.error("[SecureStorage] Failed to clear cache", error);
  }
};
