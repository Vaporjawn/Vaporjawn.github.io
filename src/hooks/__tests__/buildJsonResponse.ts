/**
 * Builds a resolved fetch `Response` stand-in carrying a JSON body.
 *
 * @param body - The JSON payload
 * @param ok - Value of `response.ok`
 * @param status - HTTP status code
 */
export const buildJsonResponse = (body: unknown, ok = true, status = 200) =>
  Promise.resolve({ ok, status, json: () => Promise.resolve(body) } as Response);
