import { screen } from "@testing-library/react";

/** Number of project cards (articles) currently in the document. */
export const cardCount = (): number => screen.queryAllByRole("article").length;
