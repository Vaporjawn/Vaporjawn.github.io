import { SESSION_KEY } from "./SESSION_KEY";
import type { SessionData } from "./SessionData";

/**
 * Read the stored session synchronously.
 *
 * @returns Seconds remaining when a valid session exists, otherwise null
 */
export const readSession = (): number | null => {
  try {
    const sessionData = sessionStorage.getItem(SESSION_KEY);
    if (!sessionData) return null;

    const session: SessionData = JSON.parse(sessionData);
    const now = Date.now();

    if (session.authenticated && session.expiresAt > now) {
      return Math.floor((session.expiresAt - now) / 1000);
    }
    // Session expired
    sessionStorage.removeItem(SESSION_KEY);
    return null;
  } catch (error) {
    console.error("[AdminAuth] Failed to restore session:", error);
    return null;
  }
};
