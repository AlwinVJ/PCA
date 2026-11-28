import katex from "katex";
import "katex/dist/katex.min.css";

export function Equation({
  tex,
  label,
  caption,
  displayMode = true,
}: {
  tex: string;
  label?: string | undefined;
  caption?: string | undefined;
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
        <figcaption className="mt-4 text-center text-sm text-muted-foreground">
          {caption}
        </figcaption>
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
