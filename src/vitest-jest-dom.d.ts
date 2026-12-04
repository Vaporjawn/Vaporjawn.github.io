/**
 * Type augmentation so jest-dom matchers (`toBeInTheDocument`, `toHaveStyle`, ...)
 * type-check on Vitest's `expect`. `@testing-library/jest-dom` only ships Jest
 * typings by default; the runtime side is registered in `setupTests.ts`.
 */
import type { TestingLibraryMatchers } from "@testing-library/jest-dom/matchers";

declare module "vitest" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-empty-object-type
  interface Assertion<T = any> extends TestingLibraryMatchers<any, T> {}
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-empty-object-type
  interface AsymmetricMatchersContaining extends TestingLibraryMatchers<any, any> {}
}
