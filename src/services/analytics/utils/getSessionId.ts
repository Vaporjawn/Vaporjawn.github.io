import { generateSessionId } from "./generateSessionId";

/**
 * Get or create session ID from sessionStorage
 * @returns Session ID
 */
export const getSessionId = (): string => {
  const SESSION_KEY = "analytics_session_id";
  const SESSION_DURATION = 30 * 60 * 1000; // 30 minutes

  const sessionData = sessionStorage.getItem(SESSION_KEY);

  if (sessionData) {
    try {
      const { id, timestamp } = JSON.parse(sessionData);
      const age = Date.now() - timestamp;

      // Reuse session if less than 30 minutes old
      if (age < SESSION_DURATION) {
        return id;
      }
    } catch {
      // Invalid session data, create new one
    }
  }

  // Create new session
  const newSessionId = generateSessionId();
  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ id: newSessionId, timestamp: Date.now() })
  );

  return newSessionId;
};
