/**
 * Builds a fetch response stand-in carrying a JSON body.
 *
 * @param body - Value returned by `json()` and `text()`
 * @param status - HTTP status (default 200; `ok` follows it)
 * @param headers - Response headers, lower-case keys
 * @returns A promise of the response stand-in
 */
export const jsonResponse = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
    headers: { get: (key: string) => headers[key.toLowerCase()] ?? null },
  });
