/**
 * Counts items by a string field (status, category or language), skipping items without one.
 *
 * @param list Items to count.
 * @param field Which field to group by.
 */
export const countBy = (
  list: { status?: string; category?: string; language?: string }[],
  field: "status" | "category" | "language"
): Record<string, number> => {
  const counts: Record<string, number> = {};
  for (const item of list) {
    const value = item[field];
    if (value) counts[value] = (counts[value] ?? 0) + 1;
  }
  return counts;
};
