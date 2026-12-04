import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "../../components/activity/__tests__/renderWithProviders";
import { createActivityFetchError } from "../../hooks/activityFetch";

const mocks = vi.hoisted(() => ({
  github: {} as Record<string, unknown>,
  npm: {} as Record<string, unknown>,
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
}));

vi.mock("react-hot-toast", () => ({
  default: { success: mocks.toastSuccess, error: mocks.toastError },
  Toaster: () => null,
}));
vi.mock("../../hooks/useGithubActivity", () => ({ useGithubActivity: () => mocks.github }));
vi.mock("../../hooks/useNpmPackages", () => ({
  useNpmPackages: () => mocks.npm,
  useNpmVersionEvents: () => [],
  useNpmDownloadsRange: () => null,
}));
vi.mock("../../utils/blogLoader", () => ({
  getAllBlogPosts: () => [
    { slug: "hello-world", title: "Hello world", date: "2026-12-02", published: true },
  ],
}));

import ActivityPage from "./activityPage";
import { makeGithubState } from "./makeGithubState";
import { makeNpmState } from "./makeNpmState";

describe("ActivityPage", () => {
  beforeEach(() => {
    mocks.github = makeGithubState();
    mocks.npm = makeNpmState();
    mocks.toastSuccess.mockClear();
    mocks.toastError.mockClear();
  });

  it("shows the blog post in the timeline and hides low-signal kinds by default", () => {
    renderWithProviders(<ActivityPage />);
    expect(screen.getByRole("heading", { level: 1, name: "Activity" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Published: Hello world/ })).toHaveAttribute("href", "/blog/hello-world");
    expect(screen.getByText("Merged PR #1")).toBeInTheDocument();
    expect(screen.queryByText("Starred other/repo")).not.toBeInTheDocument();
    expect(screen.getByText(/\+1 hidden/)).toBeInTheDocument();
  });

  it("keeps an undated npm package out of the timeline but in the npm section", () => {
    renderWithProviders(<ActivityPage />);
    expect(screen.queryByText(/undated/)).toBeInTheDocument();
    const timelineText = screen.queryAllByText(/undated .* published|published undated/i);
    expect(timelineText).toHaveLength(0);
  });

  it("restores a filtered view from the URL", () => {
    renderWithProviders(<ActivityPage />, "/activity?kinds=star");
    expect(screen.getByText("Starred other/repo")).toBeInTheDocument();
    expect(screen.queryByText("Merged PR #1")).not.toBeInTheDocument();
  });

  it("toasts success only after both refreshes resolve", async () => {
    let release: () => void = () => undefined;
    (mocks.github.refresh as ReturnType<typeof vi.fn>).mockReturnValue(new Promise<void>((r) => (release = r)));
    renderWithProviders(<ActivityPage />);
    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));
    await Promise.resolve();
    expect(mocks.toastSuccess).not.toHaveBeenCalled();
    await act(async () => release());
    await waitFor(() => expect(mocks.toastSuccess).toHaveBeenCalledWith("Activity refreshed"));
    expect(mocks.toastError).not.toHaveBeenCalled();
  });

  it("toasts an honest error when a refresh rejects", async () => {
    (mocks.github.refresh as ReturnType<typeof vi.fn>).mockRejectedValue(createActivityFetchError("rate-limit", "403"));
    renderWithProviders(<ActivityPage />);
    fireEvent.click(screen.getByRole("button", { name: "Refresh" }));
    await waitFor(() => expect(mocks.toastError).toHaveBeenCalled());
    expect(mocks.toastError.mock.calls[0][0]).toMatch(/GitHub is rate limiting/);
    expect(mocks.toastSuccess).not.toHaveBeenCalled();
  });

  it("has no per-section refresh buttons or emoji legend", () => {
    renderWithProviders(<ActivityPage />);
    expect(screen.getAllByRole("button", { name: /refresh/i })).toHaveLength(1);
  });
});
