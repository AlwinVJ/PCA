import { Highlight, type PrismTheme } from "prism-react-renderer";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

// Token colours map to the palette via CSS variables.
const theme: PrismTheme = {
  plain: { color: "var(--deep-foreground)", backgroundColor: "transparent" },
  styles: [
    {
      types: ["comment"],
      style: { color: "color-mix(in oklab, var(--pale) 55%, transparent)", fontStyle: "italic" },
    },
    { types: ["keyword", "builtin"], style: { color: "var(--interactive)" } },
    { types: ["string", "number", "boolean"], style: { color: "oklch(0.78 0.08 45)" } },
    { types: ["function", "class-name"], style: { color: "var(--pale)" } },
    {
      types: ["operator", "punctuation"],
      style: { color: "color-mix(in oklab, var(--pale) 70%, transparent)" },
    },
  ],
};

export function CodeBlock({
  code,
  language = "python",
  filename,
}: {
  code: string;
  language?: string | undefined;
  filename?: string | undefined;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <figure className="my-8 overflow-hidden rounded-md bg-deep">
      <div className="flex items-center justify-between gap-3 border-b border-deep-foreground/10 px-4 py-2.5">
        <span className="min-w-0 truncate font-mono text-xs text-deep-foreground/60">
          <span className="mr-2 rounded-sm bg-interactive/20 px-1.5 py-0.5 uppercase text-interactive">
            {language}
          </span>
          {filename}
        </span>
        <button
          onClick={copy}
          className="flex shrink-0 items-center gap-1.5 rounded px-2 py-1 font-mono text-xs text-deep-foreground/70 transition-colors hover:bg-deep-foreground/10 hover:text-pale"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <Highlight code={code.trim()} language={language} theme={theme}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <div className="overflow-x-auto">
            <pre className="px-4 py-4 font-mono text-[0.85rem] leading-relaxed whitespace-pre-wrap break-words sm:px-5">
              {tokens.map((line, i) => (
                <div
                  key={i}
                  {...getLineProps({ line })}
                  className="grid grid-cols-[2rem_minmax(0,1fr)]"
                >
                  <span className="select-none pr-3 text-right text-deep-foreground/25">
                    {i + 1}
                  </span>
                  <span>
                    {line.map((token, k) => (
                      <span key={k} {...getTokenProps({ token })} />
                    ))}
                  </span>
                </div>
              ))}
            </pre>
          </div>
        )}
      </Highlight>
    </figure>
  );
}
