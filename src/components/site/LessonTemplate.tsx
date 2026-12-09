import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight, Compass } from "lucide-react";
import type { ReactNode } from "react";
import { labStages, type Module, type Topic } from "@/lib/curriculum";
import { Equation } from "./MathBlock";
import { CodeBlock } from "./CodeBlock";
import { FormattedText } from "./FormattedText";
import { getLessonContent } from "@/content";

function getRelatedLabStage(moduleSlug: string, topicSlug: string) {
  const direct = labStages.find(
    (s) => s.relatedLesson.module === moduleSlug && s.relatedLesson.topic === topicSlug,
  );
  if (direct) return direct;

  if (topicSlug.includes("covariance")) return labStages[2];
  if (topicSlug.includes("eigenvalue") || topicSlug.includes("eigenvector")) return labStages[3];
  if (topicSlug.includes("mean-centering") || topicSlug.includes("mean-and-variance"))
    return labStages[1];
  if (
    topicSlug.includes("principal-component") ||
    topicSlug.includes("direction-of-maximum-variance")
  )
    return labStages[4];
  if (
    topicSlug.includes("projection") ||
    topicSlug.includes("transforming-the-original-dataset") ||
    topicSlug.includes("transform-the-data")
  )
    return labStages[5];
  if (topicSlug.includes("explained-variance") || topicSlug.includes("scree-plot"))
    return labStages[6];
  if (topicSlug.includes("reconstruction") || topicSlug.includes("information-loss"))
    return labStages[7];
  if (
    topicSlug === "what-is-pca" ||
    topicSlug === "understanding-dimensionality-reduction-visually"
  )
    return labStages[0];

  return undefined;
}

const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function Breadcrumbs({ items }: { items: { label: string; to?: ReactNode }[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-10 flex flex-wrap items-center gap-1.5 font-mono text-xs text-muted-foreground"
    >
      {items.map((it, i) => (
        <span key={i} className="flex min-w-0 items-center gap-1.5">
          {i > 0 && <ChevronRight className="h-3 w-3 shrink-0" />}
          {it.to ?? <span className="text-foreground">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <h2 className="mt-16 mb-5 flex items-baseline gap-4 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.65rem]">
      <span className="font-mono text-sm font-normal text-highlight">{n}</span>
      {children}
    </h2>
  );
}

export function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <div className="rounded-md border border-dashed border-interactive/40 px-6 py-10 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-interactive">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">{note}</p>
    </div>
  );
}

type Nav = { module: Module; topic: Topic } | undefined;

export function LessonTemplate({
  module,
  topic,
  index,
  prev,
  next,
}: {
  module: Module;
  topic: Topic;
  index: number;
  prev: Nav;
  next: Nav;
}) {
  const content = getLessonContent(module.slug, topic.slug);
  const relatedLabStage = getRelatedLabStage(module.slug, topic.slug);

  return (
    <article className="w-full max-w-[1680px] px-4 pt-10 pb-16 sm:px-6 md:px-8 lg:px-10 xl:px-12 md:pt-16">
      <Breadcrumbs
        items={[
          {
            label: "Home",
            to: (
              <Link to="/" className="hover:text-interactive">
                Home
              </Link>
            ),
          },
          {
            label: module.title,
            to: (
              <Link
                to="/learn/$module"
                params={{ module: module.slug }}
                className="truncate hover:text-interactive"
              >
                {module.title}
              </Link>
            ),
          },
          { label: topic.title },
        ]}
      />
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-highlight">
        <span>
          {module.num}.{String(index + 1).padStart(2, "0")}
        </span>
        <span className="h-px w-8 bg-highlight/50" />
        <span className="text-muted-foreground">{module.category}</span>
      </p>
      <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
        {content?.title ?? topic.title}
      </h1>

      {content ? (
        <>
          <div className="prose-body mt-6 text-foreground/90">
            <p>
              <FormattedText text={content.introduction} />
            </p>
          </div>

          <section aria-labelledby="objectives" className="mt-12 border-y border-border py-8">
            <p
              id="objectives"
              className="font-mono text-xs uppercase tracking-[0.18em] text-interactive"
            >
              Learning objectives
            </p>
            <ol className="mt-4 space-y-2.5 text-[0.98rem]">
              {content.objectives.map((obj, i) => (
                <li key={i} className="grid grid-cols-[2.2rem_minmax(0,1fr)] text-foreground/85">
                  <span className="font-mono text-sm text-highlight">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <FormattedText text={obj} />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {relatedLabStage && (
            <aside className="my-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-lg border border-interactive/50 bg-interactive/10 p-4 sm:p-5">
              <div className="flex items-start gap-3.5">
                <Compass className="h-5 w-5 text-interactive shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider font-semibold text-interactive">
                    Interactive Experiment Available
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    Experiment with {relatedLabStage.title} in the Interactive PCA Lab
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 max-w-xl">
                    {relatedLabStage.description}
                  </p>
                </div>
              </div>
              <Link
                to="/lab/$stage"
                params={{ stage: relatedLabStage.slug }}
                className="shrink-0 flex items-center gap-1.5 rounded-md bg-interactive px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:opacity-90 transition-opacity"
              >
                <span>Launch Visualizer</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </aside>
          )}

          {content.sections.map((section, i) => (
            <section key={section.title}>
              <SectionLabel n={roman[i] ?? String(i + 1)}>{section.title}</SectionLabel>
              <div className="prose-body space-y-4 text-foreground/85">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>
                    <FormattedText text={p} />
                  </p>
                ))}
              </div>

              {section.equations?.map((eq, eqIdx) => (
                <Equation
                  key={eqIdx}
                  label={eq.label}
                  tex={eq.tex}
                  caption={eq.caption}
                  where={eq.where}
                />
              ))}

              {section.tables?.map((tbl, tblIdx) => (
                <figure
                  key={tblIdx}
                  className="my-8 overflow-hidden rounded-md border border-border bg-card"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[480px] text-left text-sm">
                      <thead className="border-b border-border bg-pale/40 font-mono text-xs uppercase tracking-wider text-deep">
                        <tr>
                          {tbl.headers.map((header, hIdx) => (
                            <th key={hIdx} className="px-4 py-3 font-semibold">
                              <FormattedText text={header} />
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {tbl.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-pale/15">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 leading-relaxed ${cIdx === 0 ? "font-medium text-deep" : "text-foreground/85"}`}
                              >
                                <FormattedText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {tbl.caption && (
                    <figcaption className="border-t border-border bg-pale/15 px-4 py-2.5 text-xs text-muted-foreground">
                      <FormattedText text={tbl.caption} />
                    </figcaption>
                  )}
                </figure>
              ))}

              {section.code && (
                <CodeBlock
                  filename={section.code.filename}
                  language={section.code.language}
                  code={section.code.code}
                />
              )}

              {section.callout && (
                <aside
                  className={`my-8 rounded-md border-l-4 px-6 py-5 text-foreground/90 ${
                    section.callout.type === "warning" || section.callout.type === "misconception"
                      ? "border-highlight bg-highlight/10"
                      : section.callout.type === "tip"
                        ? "border-interactive bg-interactive/10"
                        : "border-deep bg-pale/35"
                  }`}
                >
                  <p
                    className={`font-mono text-xs font-semibold uppercase tracking-[0.18em] ${
                      section.callout.type === "warning" || section.callout.type === "misconception"
                        ? "text-highlight"
                        : section.callout.type === "tip"
                          ? "text-interactive"
                          : "text-deep"
                    }`}
                  >
                    {section.callout.type === "warning"
                      ? `Warning · ${section.callout.title}`
                      : section.callout.type === "misconception"
                        ? `Misconception Check · ${section.callout.title}`
                        : section.callout.title}
                  </p>
                  <div className="mt-2 text-sm leading-relaxed text-foreground/85">
                    <FormattedText text={section.callout.text} />
                  </div>
                </aside>
              )}
            </section>
          ))}

          {content.takeaways && content.takeaways.length > 0 && (
            <section className="mt-16">
              <SectionLabel n={roman[content.sections.length] ?? "★"}>Key takeaways</SectionLabel>
              <aside className="rounded-md bg-deep px-6 py-7 text-deep-foreground sm:px-8">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-interactive">
                  Summary & Key Takeaways
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-deep-foreground/85">
                  {content.takeaways.map((takeaway, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-interactive" />
                      <span>
                        <FormattedText text={takeaway} />
                      </span>
                    </li>
                  ))}
                </ul>
              </aside>
            </section>
          )}
        </>
      ) : (
        <>
          <p className="prose-body mt-6 text-muted-foreground">
            Introduction placeholder — a short orientation to this topic will appear here.
          </p>

          <section aria-labelledby="objectives" className="mt-12 border-y border-border py-8">
            <p
              id="objectives"
              className="font-mono text-xs uppercase tracking-[0.18em] text-interactive"
            >
              Learning objectives
            </p>
            <ol className="mt-4 space-y-2 text-[0.98rem]">
              {[1, 2, 3].map((n) => (
                <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] text-muted-foreground">
                  <span className="font-mono text-sm text-highlight">0{n}</span>Objective {n} to be
                  written.
                </li>
              ))}
            </ol>
          </section>

          <SectionLabel n="I">Explanation</SectionLabel>
          <div className="prose-body space-y-5 text-foreground/85">
            <p className="text-muted-foreground">
              Main explanation area. Long-form text, inline notation and figures go here.
            </p>
          </div>

          <SectionLabel n="II">Mathematics</SectionLabel>
          <Equation
            label="Equation container · example layout"
            tex={String.raw`\operatorname{Cov}(X, Y) = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})`}
            caption="Equations are typeset with KaTeX and wrap on narrow screens."
          />

          <SectionLabel n="III">Visual illustration</SectionLabel>
          <Placeholder
            title="Figure"
            note="An interactive or static visualization for this topic will be placed here."
          />

          <SectionLabel n="IV">Implementation</SectionLabel>
          <CodeBlock
            filename="example.py"
            code={`import numpy as np\n\n# Code example placeholder\nX = np.array([[2.5, 2.4], [0.5, 0.7], [2.2, 2.9]])\nX_centered = X - X.mean(axis=0)`}
          />

          <SectionLabel n="V">Key takeaways</SectionLabel>
          <aside className="rounded-md bg-deep px-6 py-6 text-deep-foreground sm:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-interactive">Note</p>
            <p className="mt-3 leading-relaxed text-deep-foreground/80">
              Important notes and summary points will be listed here.
            </p>
          </aside>
        </>
      )}

      <TopicPager prev={prev} next={next} />
    </article>
  );
}

function PagerLink({ entry, dir }: { entry: NonNullable<Nav>; dir: "prev" | "next" }) {
  return (
    <Link
      to="/learn/$module/$topic"
      params={{ module: entry.module.slug, topic: entry.topic.slug }}
      className={`group block min-w-0 rounded-md border border-border px-5 py-4 transition-colors hover:border-interactive ${dir === "next" ? "text-right" : ""}`}
    >
      <span
        className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground ${dir === "next" ? "justify-end" : ""}`}
      >
        {dir === "prev" && (
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        )}
        {dir === "prev" ? "Previous" : "Next"}
        {dir === "next" && (
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        )}
      </span>
      <span className="mt-1.5 block font-medium text-foreground group-hover:text-interactive">
        {entry.topic.title}
      </span>
    </Link>
  );
}

export function TopicPager({ prev, next }: { prev: Nav; next: Nav }) {
  return (
    <nav aria-label="Topic navigation" className="mt-20 grid gap-4 sm:grid-cols-2">
      <div>{prev && <PagerLink entry={prev} dir="prev" />}</div>
      <div>{next && <PagerLink entry={next} dir="next" />}</div>
    </nav>
  );
}
