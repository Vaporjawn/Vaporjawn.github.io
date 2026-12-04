import { iconConfigs } from "./iconConfigs";

/**
 * Gets all supported social platform keys
 *
 * @returns Array of supported platform keys
 */
export const getSupportedPlatforms = (): string[] => {
  return Object.keys(iconConfigs);
};
