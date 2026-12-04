import type { CacheEnvelope } from "./CacheEnvelope";

/**
 * Remove oldest cache items to free up space
 */
export const cleanupOldestItems = (count = 1): void => {
  try {
    const items: Array<{ key: string; timestamp: number }> = [];

    // Collect all cache items with timestamps
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;

      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;

        const envelope: CacheEnvelope<unknown> = JSON.parse(raw);
        if (envelope.timestamp) {
          items.push({ key, timestamp: envelope.timestamp });
        }
      } catch {
        // Skip invalid items
        continue;
      }
    }

    // Sort by timestamp (oldest first)
    items.sort((a, b) => a.timestamp - b.timestamp);

    // Remove oldest items
    for (let i = 0; i < Math.min(count, items.length); i++) {
      localStorage.removeItem(items[i].key);
      console.debug(`[SecureStorage] Removed oldest cache item: ${items[i].key}`);
    }
  } catch (error) {
    console.error("[SecureStorage] Failed to cleanup old items", error);
  }
};
