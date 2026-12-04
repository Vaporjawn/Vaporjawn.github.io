/**
 * Tests for NpmSection component
 * @module components/activity/__tests__/NpmSection.test
 */

import type { ComponentProps } from "react";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NpmSection } from "../NpmSection";
import { renderWithProviders } from "./renderWithProviders";

describe("NpmSection", () => {
  const mockPackages = [
    {
      name: "@vaporjawn/test-package",
      version: "1.2.3",
      description: "A test package for unit tests",
      publishedAt: "2024-01-10T12:00:00Z",
      npmUrl: "https://www.npmjs.com/package/@vaporjawn/test-package",
      weeklyDownloads: 1250,
    },
    {
      name: "another-package",
      version: "2.0.0",
      description: "Another test package",
      publishedAt: "2024-01-08T10:00:00Z",
      npmUrl: "https://www.npmjs.com/package/another-package",
      weeklyDownloads: 500,
    },
  ];

  const profileUrl = "https://www.npmjs.com/~vaporjawn";
  const onRetry = vi.fn();

  beforeEach(() => {
    // The sparkline rows request a month of downloads; answer with a small series.
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ downloads: [{ downloads: 1 }, { downloads: 4 }, { downloads: 2 }] }) }))
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    onRetry.mockClear();
  });

  /** Renders the section with default props. */
  const renderSection = (props: Partial<ComponentProps<typeof NpmSection>> = {}) =>
    renderWithProviders(
      <NpmSection packages={mockPackages} loading={false} error={null} onRetry={onRetry} profileUrl={profileUrl} {...props} />
    );

  it("renders the heading, package rows and the profile button", () => {
    renderSection();
    expect(screen.getByRole("heading", { name: /npm Packages/i })).toBeInTheDocument();
    expect(screen.getByText("@vaporjawn/test-package @ 1.2.3")).toBeInTheDocument();
    expect(screen.getByText("another-package @ 2.0.0")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View All on npm/i })).toHaveAttribute("href", profileUrl);
  });

  it("shows weekly downloads and an open-package link per row", () => {
    renderSection();
    expect(screen.getByText(/1,250 downloads\/week/)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "open package" })).toHaveLength(2);
  });

  it("draws a downloads sparkline once the month of downloads arrives", async () => {
    renderSection();
    await waitFor(() => expect(screen.getAllByRole("img", { name: "7 downloads in the last 30 days" })).toHaveLength(2));
  });

  it("has no per-section refresh or profile icon buttons any more", () => {
    renderSection();
    expect(screen.queryByRole("button", { name: /refresh npm packages/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /open npm profile/i })).not.toBeInTheDocument();
  });

  it("shows skeleton rows while loading with no data, not over existing data", () => {
    const { unmount } = renderSection({ packages: [], loading: true });
    expect(screen.getByRole("status", { name: "Loading npm packages" })).toBeInTheDocument();
    unmount();
    renderSection({ loading: true });
    expect(screen.queryByRole("status", { name: "Loading npm packages" })).not.toBeInTheDocument();
    expect(screen.getByText("another-package @ 2.0.0")).toBeInTheDocument();
  });

  it("shows an error banner with Retry and keeps the packages visible", async () => {
    renderSection({ error: "npm request failed (500). Showing saved results from 3:00 PM." });
    expect(screen.getByText(/npm request failed \(500\)/)).toBeInTheDocument();
    expect(screen.getByText("another-package @ 2.0.0")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("shows an empty message when there are no packages", () => {
    renderSection({ packages: [] });
    expect(screen.getByText("No published packages.")).toBeInTheDocument();
  });
});
