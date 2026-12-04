/** HTTP-style status codes that have a dedicated error page. */
export type ErrorStatusCode = 401 | 403 | 404 | 500 | 503;

/** Copy shown on an error page for one status code. */
export interface ErrorContent {
  code: ErrorStatusCode;
  title: string;
  description: string;
}

/** Page copy for every supported error status code. */
export const ERROR_CONTENT: Record<ErrorStatusCode, ErrorContent> = {
  401: {
    code: 401,
    title: "Sign in required",
    description:
      "You need to sign in to view this page. If you think this is a mistake, try signing in again.",
  },
  403: {
    code: 403,
    title: "Access denied",
    description: "You do not have permission to view this page.",
  },
  404: {
    code: 404,
    title: "Page not found",
    description:
      "The page you are looking for does not exist or may have been moved.",
  },
  500: {
    code: 500,
    title: "Something went wrong",
    description:
      "An unexpected error occurred on our end. Please try again in a moment.",
  },
  503: {
    code: 503,
    title: "Temporarily unavailable",
    description:
      "This page is temporarily unavailable. Please check back shortly.",
  },
};

/**
 * Turns a URL segment such as "403" into a supported status code.
 *
 * @param value - The raw route parameter, if any.
 * @returns The matching status code, or 404 when the value is missing or unsupported.
 */
export const resolveErrorStatusCode = (
  value: string | undefined
): ErrorStatusCode => {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed in ERROR_CONTENT
    ? (parsed as ErrorStatusCode)
    : 404;
};
