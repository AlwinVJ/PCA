import katex from "katex";
import "katex/dist/katex.min.css";
import { FormattedText } from "./FormattedText";

export interface EquationWhereItem {
  symbol: string;
  description: string;
}

export function Equation({
  tex,
  label,
  caption,
  where,
  displayMode = true,
}: {
  tex: string;
  label?: string | undefined;
  caption?: string | undefined;
  where?: EquationWhereItem[] | undefined;
  displayMode?: boolean | undefined;
}) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode });
  return (
    <figure className="my-8 rounded-md border-l-2 border-highlight bg-pale/30 px-5 py-6 sm:px-8">
      {label && (
        <p className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-highlight">
          {label}
        </p>
      )}
      <div className="math-wrap text-center text-deep" dangerouslySetInnerHTML={{ __html: html }} />
      {caption && (
        <figcaption className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
          <FormattedText text={caption} />
        </figcaption>
      )}
      {where && where.length > 0 && (
        <div className="mt-6 rounded-md border border-border/80 bg-background/85 px-4 py-4 text-left sm:px-6 sm:py-5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-highlight">
            Where:
          </p>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/85">
            {where.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-interactive"
                />
                <div className="min-w-0 leading-relaxed">
                  <span className="inline-block rounded border border-border/70 bg-pale/45 px-2 py-0.5 font-semibold text-deep">
                    <InlineMath tex={item.symbol} />
                  </span>
                  <span className="mx-2 text-muted-foreground" aria-hidden="true">
                    —
                  </span>
                  <FormattedText text={item.description} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}

export function InlineMath({ tex }: { tex: string }) {
  return (
    <span
      className="math-wrap"
      dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { throwOnError: false }) }}
    />
  );
}
