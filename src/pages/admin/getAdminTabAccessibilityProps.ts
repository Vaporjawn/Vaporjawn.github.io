/**
 * getAdminTabAccessibilityProps — accessibility attributes for MUI Tab / TabPanel pairs.
 * Defined here (not exported from TabPanel.tsx) so TabPanel.tsx satisfies the
 * react-refresh/only-export-components rule (component-only exports).
 */
export const getAdminTabAccessibilityProps = (index: number) => {
  return {
    id: `admin-tab-${index}`,
    "aria-controls": `admin-tabpanel-${index}`,
  };
};
