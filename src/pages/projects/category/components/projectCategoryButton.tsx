import { IconDefinition } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTheme } from "@mui/material/styles";
import AddOrRemoveCategory from "../functions/addOrRemoveCategory";
import { ProjectCategory } from "../types/ProjectCategory";

/**
 * Pill button that toggles one project category filter, tinted with the theme's vaporwave colours
 * while selected.
 *
 * @param args - The category, its icon, and the shared selection state
 */
const ProjectCategoryButton = (args: {
  icon: IconDefinition;
  category: ProjectCategory;
  selectedCategory: ProjectCategory[];
  setSelectedCategory: React.Dispatch<React.SetStateAction<ProjectCategory[]>>;
}) => {
  const { category, selectedCategory, setSelectedCategory, icon } = args;
  const { blue, purple } = useTheme().palette.vaporwave;
  return (
    <button
      className="category-button"
      onClick={() => {
        AddOrRemoveCategory({
          category,
          selectedCategory,
          setSelectedCategory,
        });
      }}
      style={{
        backgroundColor: selectedCategory.includes(category)
          ? blue
          : "",
        borderColor: selectedCategory.includes(category) ? purple : "",
      }}
    >
      <FontAwesomeIcon icon={icon} /> {category}
    </button>
  );
};

export default ProjectCategoryButton;
