import { createFileRoute, notFound } from "@tanstack/react-router";
import { findLabStage } from "@/lib/curriculum";
import { InteractiveLabShell } from "@/components/lab/InteractiveLabShell";

export const Route = createFileRoute("/lab/$stage")({
  loader: ({ params }) => {
    const stage = findLabStage(params.stage);
    if (!stage) throw notFound();
    return { stage };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `Stage ${loaderData.stage.id}: ${loaderData.stage.title} — Interactive PCA Lab`
      : "Interactive PCA Lab — PCA Learning Platform";
    const description = loaderData
      ? `Interactive visualization and experimentation: ${loaderData.stage.title}. ${loaderData.stage.description}`
      : "Explore Principal Component Analysis interactively.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
      ],
    };
  },
  component: LabStagePage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-20 text-center text-muted-foreground">
      <h2 className="text-2xl font-semibold text-foreground">Stage Not Found</h2>
      <p className="mt-2">The requested interactive stage does not exist.</p>
    </div>
  ),
});

function LabStagePage() {
  const { stage } = Route.useLoaderData();
  return <InteractiveLabShell activeStage={stage} />;
}
