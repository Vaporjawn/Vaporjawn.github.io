import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

/**
 * Builds a React wrapper that supplies a fresh QueryClient (no retries, no cache sharing) for hook tests.
 *
 * @returns A wrapper component for renderHook
 */
export const createQueryWrapper = () => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );
};
