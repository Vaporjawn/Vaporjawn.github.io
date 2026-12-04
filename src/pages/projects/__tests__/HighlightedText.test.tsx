import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HighlightedText from "../components/HighlightedText";

describe("HighlightedText", () => {
  it("marks every case-insensitive occurrence of each term", () => {
    const { container } = render(
      <HighlightedText text="React and react apps" terms={["react", "app"]} />
    );
    expect(
      [...container.querySelectorAll("mark")].map((m) => m.textContent)
    ).toEqual(["React", "react", "app"]);
    expect(container.textContent).toBe("React and react apps");
  });

  it("matches regex characters literally", () => {
    const { container } = render(
      <HighlightedText text="c++ (beta) [x]" terms={["c++", "(", "["]} />
    );
    expect(
      [...container.querySelectorAll("mark")].map((m) => m.textContent)
    ).toEqual(["c++", "(", "["]);
  });

  it("renders plain text with no terms", () => {
    const { container } = render(<HighlightedText text="hello" terms={[]} />);
    expect(container.querySelector("mark")).toBeNull();
    expect(container.textContent).toBe("hello");
  });
});
