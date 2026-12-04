/** Human-readable label for a portfolio project status. */
export const getStatusLabel = (status: string): string => {
  switch (status) {
    case "in-progress":
      return "In Progress";
    case "completed":
      return "Completed";
    case "archived":
      return "Archived";
    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
};
