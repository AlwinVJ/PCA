import React from "react";
import katex from "katex";
import { InlineMath } from "./MathBlock";

/**
 * FormattedText parses strings containing:
 * - $$math$$ for display KaTeX math
 * - $math$ for inline KaTeX math
 * - `code` for inline monospace code
 * - **bold** for emphasized text
 * and renders accessible, styled React elements.
 */
export function FormattedText({ text, className }: { text: string; className?: string }) {
  if (!text) return null;

  // Match $$...$$ (display), `...` (code), $...$ (inline math), or **...** (bold)
  const regex = /(\$\$[\s\S]+?\$\$|`[^`]+`|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (!part) return null;

        if (part.startsWith("$$") && part.endsWith("$$") && part.length >= 4) {
          const tex = part.slice(2, -2).trim();
          const html = katex.renderToString(tex, { throwOnError: false, displayMode: true });
          return (
            <span
              key={index}
              className="math-wrap my-4 block rounded-md border-l-2 border-highlight bg-pale/25 px-4 py-4 text-center text-deep sm:px-6"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }

        if (part.startsWith("$") && part.endsWith("$") && part.length >= 2) {
          const tex = part.slice(1, -1);
          return <InlineMath key={index} tex={tex} />;
        }

        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          const code = part.slice(1, -1);
          return (
            <code
              key={index}
              className="rounded bg-pale/50 px-1.5 py-0.5 font-mono text-[0.88em] text-deep"
            >
              {code}
            </code>
          );
        }

        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          const bold = part.slice(2, -2);
          return (
            <strong key={index} className="font-semibold text-foreground">
              <FormattedText text={bold} />
            </strong>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
}
