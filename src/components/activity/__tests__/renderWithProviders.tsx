import React from "react";
import { render } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";

/**
 * Renders UI inside the providers the activity components need: a router, a fresh QueryClient (no retries) and react-helmet-async.
 *
 * @param ui - Element to render
 * @param route - Initial router entry (default "/activity")
 * @returns Testing Library's render result
 */
export const renderWithProviders = (ui: React.ReactElement, route = "/activity") => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <HelmetProvider>
      <QueryClientProvider client={client}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
};
