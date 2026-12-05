import React from "react";

interface PoetryRendererProps {
  content: string;
  lang?: "en" | "hi";
  className?: string;
}

/**
 * Dedicated poetry renderer that strictly preserves stanza spacing
 * (blank-line separation) and individual line breaks within each stanza.
 */
export function PoetryRenderer({
  content,
  lang = "en",
  className = "",
}: PoetryRendererProps) {
  const stanzas = content
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div
      lang={lang}
      className={`text-lg sm:text-[1.22rem] text-[#242424] ${
        lang === "hi"
          ? "font-hi leading-[2.05]"
          : "font-serif leading-[1.9]"
      } ${className}`}
    >
      {stanzas.map((stanza, index) => (
        <div key={index} className="mb-7 last:mb-0">
          {stanza.split("\n").map((line, lineIdx) => (
            <React.Fragment key={lineIdx}>
              {line}
              {lineIdx < stanza.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  );
}
