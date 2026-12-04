import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ProjectsSummary from "../components/ProjectsSummary";
import { makeProject } from "./helpers/makeProject";

const projects = [
  makeProject({ id: "a", title: "Alpha", downloadsPerWeek: 120 }),
];

describe("ProjectsSummary npm downloads tile", () => {
  it("shows a dash with a hint while npm data is loading, never 0", () => {
    render(
      <ProjectsSummary
        projects={projects}
        activeLanguage="all"
        onSelectLanguage={() => {}}
        npmStatus="loading"
      />
    );
    const tile = screen.getByText("npm downloads / week")
      .parentElement as HTMLElement;
    expect(tile).toHaveTextContent("—");
    expect(tile).toHaveAttribute("title", "Loading npm download counts");
  });

  it("shows a dash with an unavailable hint when npm failed", () => {
    render(
      <ProjectsSummary
        projects={projects}
        activeLanguage="all"
        onSelectLanguage={() => {}}
        npmStatus="failed"
      />
    );
    const tile = screen.getByText("npm downloads / week")
      .parentElement as HTMLElement;
    expect(tile).toHaveTextContent("—");
    expect(tile).toHaveAttribute(
      "title",
      "npm download counts are unavailable right now"
    );
  });

  it("shows the real total once npm data arrived", () => {
    render(
      <ProjectsSummary
        projects={projects}
        activeLanguage="all"
        onSelectLanguage={() => {}}
        npmStatus="ok"
      />
    );
    expect(
      screen.getByText("npm downloads / week").parentElement
    ).toHaveTextContent("120");
  });
});
