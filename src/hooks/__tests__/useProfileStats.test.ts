import { describe, expect, it } from "vitest";
import { isProfileStats } from "../useProfileStats";
import {
  profileToLanguageSlices,
  profileToRepoStats,
} from "../../components/charts/utils/githubStatsUtils";
import type { ProfileStats } from "../useProfileStats";

const profile: ProfileStats = {
  updatedAt: "2026-12-04T00:00:00.000Z",
  totalLines: 1000,
  repositoryCount: 12,
  repositories: { public: 8, private: 5, total: 13, stars: 34, forks: 6 },
  languages: [
    { name: "TypeScript", lines: 600, percent: 60, color: "#3178c6" },
    { name: "Rust", lines: 300, percent: 30, color: "#dea584" },
    { name: "Dart", lines: 60, percent: 6, color: null },
    { name: "Bash", lines: 4, percent: 0.4, color: "#89e051" },
    { name: "Lua", lines: 3, percent: 0.3, color: null },
  ],
};

describe("isProfileStats", () => {
  it("accepts the published shape", () => {
    expect(isProfileStats(profile)).toBe(true);
  });

  it("rejects missing fields, negative counts and bad colours", () => {
    expect(isProfileStats(null)).toBe(false);
    expect(isProfileStats({ ...profile, repositories: undefined })).toBe(false);
    expect(isProfileStats({ ...profile, totalLines: -1 })).toBe(false);
    expect(isProfileStats({ ...profile, languages: "x" })).toBe(false);
    expect(
      isProfileStats({
        ...profile,
        languages: [{ name: "X", lines: 1, percent: 1, color: "red" }],
      })
    ).toBe(false);
  });
});

describe("profile to chart data", () => {
  it("counts private repositories in the stat cards", () => {
    expect(profileToRepoStats(profile)).toEqual({
      totalStars: 34,
      totalForks: 6,
      totalRepos: 13,
    });
  });

  it("sizes slices by lines, uses each language's site-wide colour and folds slivers into Other", () => {
    const slices = profileToLanguageSlices(profile);
    expect(slices.map((s) => [s.name, s.value])).toEqual([
      ["TypeScript", 600],
      ["Rust", 300],
      ["Dart", 60],
      ["Other", 7],
    ]);
    expect(slices[0].color).toBe("#3178c6");
    expect(slices[1].color).toBe("#dea584");
    expect(slices[2].color).toBe("#0175c2");
    expect(slices[3].color).toBe("#858585");
  });
});
