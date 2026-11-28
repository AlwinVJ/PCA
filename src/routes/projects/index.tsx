import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/LessonTemplate";
import { ProjectList } from "@/components/site/ProjectList";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Practical Projects — PCA Learning Platform" },
      {
        name: "description",
        content: "Hands-on projects applying Principal Component Analysis to real datasets.",
      },
      { property: "og:title", content: "Practical Projects — PCA Learning Platform" },
      {
        property: "og:description",
        content: "Hands-on projects applying Principal Component Analysis to real datasets.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="w-full max-w-[1680px] px-4 pt-10 pb-16 sm:px-6 md:px-8 lg:px-10 xl:px-12 md:pt-16">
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
          { label: "Practical Projects" },
        ]}
      />
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-highlight">
        Module 09 · Applied
      </p>
      <h1 className="mt-5 text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">
        Practical Projects
      </h1>
      <p className="prose-body mt-6 max-w-3xl text-muted-foreground">
        Five end-to-end practical projects demonstrating Principal Component Analysis across
        real-world datasets: from botanical 4D to 2D dimensionality reduction to cancer diagnostic
        visualization, customer segmentation, image compression, and leak-free machine learning
        classification pipelines.
      </p>
      <div className="mt-14">
        <ProjectList />
      </div>
    </div>
  );
}
