import React from "react";
import { escapeRegExp } from "../functions/escapeRegExp";

interface HighlightedTextProps {
  text: string;
  /** Lowercase search terms to mark. */
  terms: string[];
}

/**
 * Renders text with every occurrence of the search terms wrapped in a `<mark>`. User input is
 * escaped, so terms like "c++" or "(" match literally.
 */
const HighlightedText: React.FC<HighlightedTextProps> = ({ text, terms }) => {
  if (terms.length === 0 || text === "") return <>{text}</>;
  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
  const parts = text.split(pattern);
  return (
    <>
      {parts.map((part, index) =>
        // Split with one capture group puts matches at odd indexes.
        index % 2 === 1 ? (
          <mark
            key={index}
            style={{
              backgroundColor: "rgba(180, 140, 255, 0.35)",
              color: "inherit",
              borderRadius: 2,
              padding: "0 1px",
            }}
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      )}
    </>
  );
};

export default HighlightedText;
