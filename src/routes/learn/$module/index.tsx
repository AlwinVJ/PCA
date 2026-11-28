import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { findModule } from "@/lib/curriculum";
import { Breadcrumbs } from "@/components/site/LessonTemplate";
import { FlowLines } from "@/components/site/Wave";
import { FormattedText } from "@/components/site/FormattedText";
import { getModuleOverview } from "@/content";

export const Route = createFileRoute("/learn/$module/")({
  loader: ({ params }) => {
    const module = findModule(params.module);
    if (!module || module.slug === "projects") throw notFound();
    return { module };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.module.num}. ${loaderData.module.title} — PCA Learning Platform`
      : "Module — PCA Learning Platform";
    const description = loaderData
      ? `All topics in ${loaderData.module.title}.`
      : "A PCA course module.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ModulePage,
  notFoundComponent: () => (
    <p className="px-10 py-20 text-muted-foreground">This module does not exist.</p>
  ),
  errorComponent: () => (
    <p className="px-10 py-20 text-muted-foreground">This module could not be loaded.</p>
  ),
});

function ModulePage() {
  const { module } = Route.useLoaderData();
  const overview = getModuleOverview(module.slug);

  return (
    <div className="relative overflow-hidden">
      <FlowLines className="pointer-events-none absolute -top-10 right-0 w-[640px] max-w-full text-pale" />
      <div className="relative w-full max-w-[1680px] px-4 pt-10 pb-16 sm:px-6 md:px-8 lg:px-10 xl:px-12 md:pt-16">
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
            { label: module.title },
          ]}
        />
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-highlight">
          Module {module.num} · {module.category}
        </p>
        <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
          {module.title}
        </h1>

        {overview ? (
          <div className="mt-6 space-y-6">
            <p className="text-lg font-medium text-foreground/90">
              <FormattedText text={overview.summary} />
            </p>
            <div className="prose-body space-y-4 text-muted-foreground">
              {overview.detailedOverview.map((p, i) => (
                <p key={i}>
                  <FormattedText text={p} />
                </p>
              ))}
            </div>

            <div className="grid gap-6 pt-4 sm:grid-cols-2">
              <div className="rounded-md border border-border bg-pale/20 p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-highlight">
                  Prerequisites
                </p>
                <ul className="mt-3 space-y-2 text-sm text-foreground/80">
                  {overview.prerequisites.map((prereq, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-highlight" />
                      <span>{prereq}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-border bg-pale/20 p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-interactive">
                  What you will learn
                </p>
                <ul className="mt-3 space-y-2 text-sm text-foreground/80">
                  {overview.whatYouWillLearn.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-interactive" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <p className="prose-body mt-6 text-muted-foreground">
            Module overview. {module.topics.length} topics.
          </p>
        )}

        <div className="mt-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Topics in this module ({module.topics.length})
          </p>
          <ol className="mt-4 border-t border-border">
            {module.topics.map((t, i) => (
              <li key={t.slug}>
                <Link
                  to="/learn/$module/$topic"
                  params={{ module: module.slug, topic: t.slug }}
                  className="group grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline gap-2 border-b border-border py-5 transition-colors hover:bg-pale/20"
                >
                  <span className="font-mono text-sm text-highlight">
                    {module.num}.{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg font-medium group-hover:text-interactive">
                    {t.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-interactive" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
