import { iconConfigs } from "./iconConfigs";

/**
 * Checks if an icon exists for the given platform key
 *
 * @param key - Social platform key to check
 * @returns True if icon configuration exists
 */
export const hasIcon = (key: string): boolean => {
  return key in iconConfigs;
};
