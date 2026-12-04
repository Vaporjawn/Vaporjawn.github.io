import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AdminAuthProvider } from "./AdminAuthProvider";
import { AuthStateProbe } from "./AuthStateProbe";
import { LoginRedirectProbe } from "./LoginRedirectProbe";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";

const SESSION_KEY = "admin-auth-session";

describe("AdminAuthProvider session restore", () => {
  beforeEach(() => sessionStorage.clear());

  it("is authenticated on the very first render when a valid session exists", () => {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ authenticated: true, expiresAt: Date.now() + 60_000 })
    );
    render(
      <AdminAuthProvider>
        <AuthStateProbe />
      </AdminAuthProvider>
    );
    // Synchronous assertion: no effect/timer has had a chance to run.
    expect(screen.getByText("signed-in")).toBeInTheDocument();
  });

  it("drops an expired session", () => {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ authenticated: true, expiresAt: Date.now() - 1 })
    );
    render(
      <AdminAuthProvider>
        <AuthStateProbe />
      </AdminAuthProvider>
    );
    expect(screen.getByText("signed-out")).toBeInTheDocument();
    expect(sessionStorage.getItem(SESSION_KEY)).toBeNull();
  });

  it("ProtectedRoute renders children immediately for a valid session", () => {
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ authenticated: true, expiresAt: Date.now() + 60_000 })
    );
    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <AdminAuthProvider>
          <Routes>
            <Route path="/admin" element={<ProtectedRoute><div>secret</div></ProtectedRoute>} />
            <Route path="/admin/login" element={<LoginRedirectProbe />} />
          </Routes>
        </AdminAuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByText("secret")).toBeInTheDocument();
  });

  it("ProtectedRoute redirects to login and records where the visitor was headed", () => {
    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <AdminAuthProvider>
          <Routes>
            <Route path="/admin" element={<ProtectedRoute><div>secret</div></ProtectedRoute>} />
            <Route path="/admin/login" element={<LoginRedirectProbe />} />
          </Routes>
        </AdminAuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByText("login-from:/admin")).toBeInTheDocument();
  });
});
