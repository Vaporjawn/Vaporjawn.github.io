/** MUI Chip color for a portfolio project status. */
export const getStatusColor = (
  status: string
): "success" | "warning" | "default" | "primary" => {
  switch (status) {
    case "completed":
      return "success";
    case "in-progress":
      return "warning";
    case "archived":
      return "default";
    default:
      return "primary";
  }
};
