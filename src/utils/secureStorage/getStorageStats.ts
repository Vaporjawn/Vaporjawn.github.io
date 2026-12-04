/**
 * Get storage usage statistics
 */
export const getStorageStats = (): {
  used: number;
  available: number;
  percentage: number;
} => {
  try {
    let used = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        const value = localStorage.getItem(key);
        used += key.length + (value?.length || 0);
      }
    }

    // Typical localStorage limit is 5-10MB (5MB = 5242880 bytes)
    const available = 5242880; // 5MB in bytes
    const percentage = (used / available) * 100;

    return {
      used,
      available,
      percentage: Math.round(percentage * 100) / 100,
    };
  } catch {
    return {
      used: 0,
      available: 0,
      percentage: 0,
    };
  }
};
