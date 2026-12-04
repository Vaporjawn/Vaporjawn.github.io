import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, test } from "vitest";
import { useThemeMode } from "../useThemeMode";
import { createMatchMediaController } from "./createMatchMediaController";

const KEY = "vaporjawn-theme-mode";

describe("useThemeMode", () => {
  beforeEach(() => window.localStorage.clear());

  test("starts on system when nothing is saved, and follows the OS", () => {
    createMatchMediaController(true);
    const { result } = renderHook(() => useThemeMode());
    expect(result.current.preference).toBe("system");
    expect(result.current.resolvedMode).toBe("dark");
  });

  test.each(["light", "dark"] as const)(
    "keeps an older saved %s value as an explicit choice",
    (saved) => {
      createMatchMediaController(saved === "light");
      window.localStorage.setItem(KEY, saved);
      const { result } = renderHook(() => useThemeMode());
      expect(result.current.preference).toBe(saved);
      expect(result.current.resolvedMode).toBe(saved);
    }
  );

  test("treats an unrecognised saved value as system", () => {
    createMatchMediaController(false);
    window.localStorage.setItem(KEY, "purple");
    const { result } = renderHook(() => useThemeMode());
    expect(result.current.preference).toBe("system");
    expect(result.current.resolvedMode).toBe("light");
  });

  test("while on system, follows a live change of the OS setting", () => {
    const setOsDark = createMatchMediaController(false);
    const { result } = renderHook(() => useThemeMode());
    expect(result.current.resolvedMode).toBe("light");
    act(() => setOsDark(true));
    expect(result.current.resolvedMode).toBe("dark");
  });

  test("an explicit choice ignores the OS setting", () => {
    const setOsDark = createMatchMediaController(false);
    const { result } = renderHook(() => useThemeMode());
    act(() => result.current.setPreference("light"));
    act(() => setOsDark(true));
    expect(result.current.resolvedMode).toBe("light");
  });

  test("saves the choice, not the resolved mode", () => {
    createMatchMediaController(true);
    const { result } = renderHook(() => useThemeMode());
    act(() => result.current.setPreference("system"));
    expect(window.localStorage.getItem(KEY)).toBe("system");
    act(() => result.current.setPreference("light"));
    expect(window.localStorage.getItem(KEY)).toBe("light");
  });

  test("works when matchMedia does not exist", () => {
    // @ts-expect-error simulating an environment without matchMedia
    window.matchMedia = undefined;
    const { result } = renderHook(() => useThemeMode());
    expect(result.current.resolvedMode).toBe("light");
  });
});
