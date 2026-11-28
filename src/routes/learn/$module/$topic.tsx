import { createFileRoute, notFound } from "@tanstack/react-router";
import { findModule, neighbours } from "@/lib/curriculum";
import { LessonTemplate } from "@/components/site/LessonTemplate";

export const Route = createFileRoute("/learn/$module/$topic")({
  loader: ({ params }) => {
    const module = findModule(params.module);
    const index = module?.topics.findIndex((t) => t.slug === params.topic) ?? -1;
    const topic = module?.topics[index];
    if (!module || !topic) throw notFound();
    return { module, topic, index, ...neighbours(module.slug, topic.slug) };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.topic.title} — PCA Learning Platform`
      : "Topic — PCA Learning Platform";
    const description = loaderData
      ? `${loaderData.module.title}: ${loaderData.topic.title}.`
      : "A topic in the PCA course.";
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
  component: TopicPage,
  notFoundComponent: () => (
    <p className="px-10 py-20 text-muted-foreground">This topic does not exist.</p>
  ),
  errorComponent: () => (
    <p className="px-10 py-20 text-muted-foreground">This topic could not be loaded.</p>
  ),
});

function TopicPage() {
  const d = Route.useLoaderData();
  return <LessonTemplate key={d.topic.slug} {...d} />;
}
