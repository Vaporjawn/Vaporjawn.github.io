import * as Sentry from "@sentry/react";

/**
 * Attaches user details to every later Sentry report.
 *
 * @param user - Identifier and optional email and username
 */
export const setUserContext = (user: { id: string; email?: string; username?: string }): void => {
  Sentry.setUser(user);
};
