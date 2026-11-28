import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { projects, projectSections } from "@/lib/curriculum";
import { Breadcrumbs, Placeholder, SectionLabel } from "@/components/site/LessonTemplate";

const roman = ["I", "II", "III", "IV", "V", "VI", "VII"];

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
  return (
    <article className="mx-auto max-w-[46rem] px-6 pt-12 md:px-10 md:pt-20">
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
      {projectSections.map((s, i) => (
        <section key={s} id={`s${i}`} className="scroll-mt-20">
          <SectionLabel n={roman[i] ?? String(i + 1)}>{s}</SectionLabel>
          <Placeholder title={s} note="Content to be added." />
        </section>
      ))}
    </article>
  );
}
