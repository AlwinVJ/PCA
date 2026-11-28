import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects, projectSections } from "@/lib/curriculum";
import { Breadcrumbs, SectionLabel } from "@/components/site/LessonTemplate";
import { CodeBlock } from "@/components/site/CodeBlock";
import { Equation } from "@/components/site/MathBlock";
import { FormattedText } from "@/components/site/FormattedText";
import { getProjectContent } from "@/content";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const i = projects.findIndex((p) => p.slug === params.slug);
    const project = projects[i];
    if (!project) throw notFound();
    return { project, index: i };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.project.title} — PCA Projects`
      : "Project — PCA Learning Platform";
    const description = loaderData
      ? `Project brief: ${loaderData.project.title}.`
      : "A PCA practical project.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: () => (
    <p className="px-10 py-20 text-muted-foreground">This project does not exist.</p>
  ),
  errorComponent: () => (
    <p className="px-10 py-20 text-muted-foreground">This project could not be loaded.</p>
  ),
});

function ProjectPage() {
  const { project, index } = Route.useLoaderData();
  const content = getProjectContent(project.slug);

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
            label: "Projects",
            to: (
              <Link to="/projects" className="hover:text-interactive">
                Projects
              </Link>
            ),
          },
          { label: project.title },
        ]}
      />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-highlight">
        Project P{String(index + 1).padStart(2, "0")} · {project.tag} · {project.level}
      </p>
      <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
        {project.title}
      </h1>

      <nav
        aria-label="On this page"
        className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-y border-border py-4 text-sm"
      >
        {projectSections.map((s, i) => (
          <a key={s} href={`#s${i}`} className="text-muted-foreground hover:text-interactive">
            {s}
          </a>
        ))}
      </nav>

      {content && (
        <div className="space-y-12">
          {/* Section 0: Problem Statement */}
          <section id="s0" className="scroll-mt-20">
            <SectionLabel n="I">Problem statement</SectionLabel>
            <div className="prose-body space-y-4 text-foreground/85">
              {content.problemStatement.map((p, i) => (
                <p key={i}>
                  <FormattedText text={p} />
                </p>
              ))}
            </div>
          </section>

          {/* Section 1: Dataset */}
          <section id="s1" className="scroll-mt-20">
            <SectionLabel n="II">Dataset</SectionLabel>
            <div className="prose-body space-y-4 text-foreground/85">
              <p>
                <FormattedText text={content.dataset.description} />
              </p>
              <div className="flex flex-wrap gap-3 py-2 font-mono text-xs">
                <span className="rounded bg-pale/50 px-3 py-1 text-deep">
                  Dimensions: {content.dataset.dimensions}
                </span>
                <span className="rounded bg-pale/50 px-3 py-1 text-deep">
                  Samples: {content.dataset.samples.toLocaleString()}
                </span>
              </div>
              <div className="overflow-x-auto rounded-md border border-border">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-pale/30 font-mono text-xs text-muted-foreground uppercase">
                    <tr>
                      <th className="px-4 py-3">Feature</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {content.dataset.features.map((f, i) => (
                      <tr key={i} className="hover:bg-pale/15">
                        <td className="px-4 py-2.5 font-mono text-xs font-semibold text-deep">
                          {f.name}
                        </td>
                        <td className="px-4 py-2.5 text-xs text-muted-foreground">{f.type}</td>
                        <td className="px-4 py-2.5 text-xs">{f.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 2: Objectives */}
          <section id="s2" className="scroll-mt-20">
            <SectionLabel n="III">Project objectives</SectionLabel>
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

          {/* Section 3: Mathematical Concepts Involved */}
          <section id="s3" className="scroll-mt-20">
            <SectionLabel n="IV">Mathematical concepts involved</SectionLabel>
            <div className="space-y-6">
              {content.mathematicalConcepts.map((concept, i) => (
                <div key={i} className="rounded-md border border-border p-5">
                  <h3 className="text-base font-semibold text-foreground">{concept.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <FormattedText text={concept.description} />
                  </p>
                  {concept.formula && <Equation tex={concept.formula} />}
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Implementation */}
          <section id="s4" className="scroll-mt-20">
            <SectionLabel n="V">Implementation</SectionLabel>
            <p className="prose-body mb-4 text-foreground/85">
              <FormattedText text={content.implementation.explanation} />
            </p>
            <CodeBlock
              filename={content.implementation.filename}
              language="python"
              code={content.implementation.code}
            />
          </section>

          {/* Section 5: Results and Visualizations */}
          <section id="s5" className="scroll-mt-20">
            <SectionLabel n="VI">Results and visualizations</SectionLabel>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {content.results.metrics.map((m, i) => (
                <div key={i} className="rounded-md border border-border bg-pale/25 p-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-deep">{m.value}</p>
                </div>
              ))}
            </div>
            <div className="prose-body mt-6 space-y-4 text-foreground/85">
              <p>
                <FormattedText text={content.results.visualizationsDescription} />
              </p>
              <div className="rounded-md border-l-4 border-interactive bg-pale/35 p-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-interactive">
                  Quantitative Insights
                </p>
                <ul className="mt-3 space-y-2 text-sm text-foreground/85">
                  {content.results.insights.map((insight, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-interactive" />
                      <span>
                        <FormattedText text={insight} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Section 6: Key Takeaways */}
          <section id="s6" className="scroll-mt-20">
            <SectionLabel n="VII">Key takeaways</SectionLabel>
            <aside className="rounded-md bg-deep px-6 py-7 text-deep-foreground sm:px-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-interactive">
                Project Key Takeaways
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-deep-foreground/85">
                {content.takeaways.map((takeaway, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-interactive" />
                    <span>
                      <FormattedText text={takeaway} />
                    </span>
                  </li>
                ))}
              </ul>
            </aside>
          </section>
        </div>
      )}
    </article>
  );
}
