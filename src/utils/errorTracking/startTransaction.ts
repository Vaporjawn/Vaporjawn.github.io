import * as Sentry from "@sentry/react";

/**
 * Starts a Sentry performance span.
 *
 * @param name - Name of the operation
 * @param op - Operation type, for example `navigation`
 * @returns The started span
 */
export const startTransaction = (name: string, op: string) => {
  return Sentry.startSpan({ name, op }, (span) => span);
};
