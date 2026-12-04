/**
 * Convert camelCase field name to SCREAMING_SNAKE_CASE environment variable name
 * @param field - camelCase field name (e.g., "apiKey", "authDomain")
 * @returns SCREAMING_SNAKE_CASE environment variable suffix (e.g., "API_KEY", "AUTH_DOMAIN")
 * @example
 * fieldToEnvVar('apiKey') // Returns 'API_KEY'
 * fieldToEnvVar('authDomain') // Returns 'AUTH_DOMAIN'
 */
export const fieldToEnvVar = (field: string): string => {
  return field
    .replace(/([A-Z])/g, "_$1") // Insert underscore before capital letters
    .toUpperCase(); // Convert to uppercase
};
