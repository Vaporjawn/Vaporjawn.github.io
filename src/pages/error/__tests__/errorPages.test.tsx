import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@mui/material";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { vi } from "vitest";
import createVaporwaveTheme from "../../../theme/theme";
import ErrorPage from "../errorPage";
import ErrorStatusPage from "../errorStatusPage";
import { resolveErrorStatusCode } from "../errorContent";
import ErrorBoundary from "../../../components/errorBoundary/errorBoundary";
import { isChunkLoadError } from "../../../utils/isChunkLoadError";

const theme = createVaporwaveTheme("dark");

const renderAt = (path: string) =>
  render(
    <HelmetProvider>
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/error/:code" element={<ErrorStatusPage />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </MemoryRouter>
      </ThemeProvider>
    </HelmetProvider>
  );

const Boom = ({ message }: { message: string }): never => {
  throw new Error(message);
};

describe("error pages", () => {
  it("shows the 404 page for unknown routes", () => {
    renderAt("/nope");
    expect(
      screen.getByRole("heading", { level: 1, name: "Page not found" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go Home" })).toHaveAttribute(
      "href",
      "/"
    );
  });

  it.each([
    ["401", "Sign in required"],
    ["403", "Access denied"],
    ["500", "Something went wrong"],
    ["503", "Temporarily unavailable"],
  ])("shows the %s page", (code, title) => {
    renderAt(`/error/${code}`);
    expect(
      screen.getByRole("heading", { level: 1, name: title })
    ).toBeInTheDocument();
  });

  it("falls back to 404 content for unsupported codes", () => {
    renderAt("/error/418");
    expect(
      screen.getByRole("heading", { level: 1, name: "Page not found" })
    ).toBeInTheDocument();
  });

  it("resolves status codes", () => {
    expect(resolveErrorStatusCode("403")).toBe(403);
    expect(resolveErrorStatusCode("abc")).toBe(404);
    expect(resolveErrorStatusCode(undefined)).toBe(404);
    expect(resolveErrorStatusCode("1.5")).toBe(404);
  });
});

describe("ErrorBoundary", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  const renderBoundary = (message: string) =>
    render(
      <ThemeProvider theme={theme}>
        <ErrorBoundary>
          <Boom message={message} />
        </ErrorBoundary>
      </ThemeProvider>
    );

  it("shows the generic fallback with reload and home actions", () => {
    renderBoundary("render exploded");
    expect(
      screen.getByRole("heading", { name: "Something went wrong" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Reload Page" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go Home" })).toHaveAttribute(
      "href",
      "/"
    );
  });

  it("shows a dedicated message for failed chunk loads", () => {
    renderBoundary(
      "Failed to fetch dynamically imported module: https://x/assets/a.js"
    );
    expect(
      screen.getByRole("heading", { name: "This page could not be loaded" })
    ).toBeInTheDocument();
  });
});

describe("isChunkLoadError", () => {
  it("detects chunk failures and ignores other errors", () => {
    expect(isChunkLoadError(new Error("Loading chunk 12 failed."))).toBe(true);
    expect(
      isChunkLoadError(new Error("Importing a module script failed."))
    ).toBe(true);
    const named = new Error("x");
    named.name = "ChunkLoadError";
    expect(isChunkLoadError(named)).toBe(true);
    expect(isChunkLoadError(new Error("boom"))).toBe(false);
    expect(
      isChunkLoadError("Failed to fetch dynamically imported module")
    ).toBe(false);
  });
});
