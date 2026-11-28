import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass } from "lucide-react";
import { PcaIllustration } from "@/components/site/PcaIllustration";
import { FlowLines, Wave } from "@/components/site/Wave";
import { InlineMath } from "@/components/site/MathBlock";
import { ProjectList } from "@/components/site/ProjectList";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Understanding Principal Component Analysis — PCA Learning Platform" },
      {
        name: "description",
        content:
          "Learn Principal Component Analysis from vectors and covariance to step-by-step implementation and projects.",
      },
      { property: "og:title", content: "Understanding Principal Component Analysis" },
      {
        property: "og:description",
        content: "Learn PCA from mathematical fundamentals to practical implementation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const roadmap = [
  { k: "Fundamentals", m: "introduction", n: "01" },
  { k: "Mathematics", m: "mathematical-foundations", n: "02" },
  { k: "Intuition", m: "intuition", n: "03" },
  { k: "Algorithm", m: "algorithm", n: "04" },
  { k: "Implementation", m: "implementation", n: "06" },
  { k: "Projects", m: "projects", n: "09" },
];

const concepts = [
  {
    name: "Vectors",
    tex: String.raw`\mathbf{v} = (v_1, \dots, v_n)`,
    m: "mathematical-foundations",
    t: "understanding-vectors",
  },
  {
    name: "Covariance",
    tex: String.raw`\Sigma = \tfrac{1}{n-1} X^\top X`,
    m: "mathematical-foundations",
    t: "covariance-matrix",
  },
  {
    name: "Eigenvectors",
    tex: String.raw`\Sigma\,\mathbf{w} = \lambda\,\mathbf{w}`,
    m: "mathematical-foundations",
    t: "eigenvectors",
  },
  {
    name: "Eigenvalues",
    tex: String.raw`\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n`,
    m: "mathematical-foundations",
    t: "eigenvalues",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-highlight">
      <span className="h-px w-8 bg-highlight/60" />
      {children}
    </p>
  );
}

function Index() {
  return (
    <div>
      {/* Opening */}
      <section className="relative overflow-hidden">
        <FlowLines className="pointer-events-none absolute right-0 bottom-0 w-[900px] max-w-full text-pale" />
        <div className="relative w-full max-w-[1680px] grid items-center gap-10 px-4 pt-12 pb-20 sm:px-6 md:px-8 lg:px-10 xl:px-12 md:pt-20 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <Eyebrow>A study in dimensionality reduction</Eyebrow>
            <h1 className="mt-6 text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.03em] text-balance sm:text-6xl xl:text-[4.4rem]">
              Understanding <span className="text-interactive">Principal</span> Component Analysis
            </h1>
            <p className="prose-body mt-7 max-w-xl text-muted-foreground">
              A structured path from vectors and covariance to eigen-decomposition, step-by-step
              algorithms and working Python — built for learners who want to understand, not
              memorise.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/lab/$stage"
                params={{ stage: "dataset-exploration" }}
                className="inline-flex items-center gap-2 rounded-md bg-interactive px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
              >
                <Compass className="h-4 w-4" /> Interactive PCA Lab
              </Link>
              <Link
                to="/learn/$module/$topic"
                params={{ module: "introduction", topic: "what-is-pca" }}
                className="inline-flex items-center gap-2 rounded-md bg-deep px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary"
              >
                Start Learning <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/learn/$module"
                params={{ module: "mathematical-foundations" }}
                className="inline-flex items-center gap-2 rounded-md border border-deep/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-interactive hover:text-interactive"
              >
                Explore Mathematics
              </Link>
            </div>
          </div>
          <figure className="relative mx-auto w-full max-w-[560px]">
            <PcaIllustration className="w-full" />
            <figcaption className="mt-2 grid grid-cols-3 gap-3 border-t border-border pt-3 font-mono text-[0.7rem] text-muted-foreground">
              <span>
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-deep" />
                observations
              </span>
              <span>
                <span className="mr-1.5 inline-block h-0.5 w-3 bg-interactive align-middle" />
                PC₁ · max variance
              </span>
              <span>
                <span className="mr-1.5 inline-block h-0.5 w-3 bg-highlight align-middle" />
                PC₂ · orthogonal
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Introduction */}
      <section className="w-full max-w-[1680px] grid gap-10 px-4 py-20 sm:px-6 md:px-8 lg:px-10 xl:px-12 md:grid-cols-[14rem_minmax(0,1fr)]">
        <div>
          <Eyebrow>§ Introduction</Eyebrow>
        </div>
        <div className="min-w-0">
          <h2 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            Fewer dimensions, most of the information.
          </h2>
          <p className="prose-body mt-6 max-w-3xl text-muted-foreground">
            Principal Component Analysis discovers an optimal orthogonal coordinate system where
            features are completely decorrelated and ranked in descending order of explained
            variance. By projecting high-dimensional observations onto the leading few components,
            PCA preserves maximal information while discarding redundant collinearity and isotropic
            noise.
          </p>
          <div className="mt-12 grid items-center gap-6 sm:grid-cols-[1fr_auto_1fr]">
            <DimBlock
              rows={5}
              cols={8}
              label={<InlineMath tex={String.raw`X \in \mathbb{R}^{n \times d}`} />}
            />
            <div className="flex items-center justify-center gap-2 font-mono text-xs text-highlight sm:flex-col">
              <span>project</span>
              <ArrowRight className="h-4 w-4 rotate-90 sm:rotate-0" />
            </div>
            <DimBlock
              rows={5}
              cols={2}
              label={<InlineMath tex={String.raw`Z = XW_k \in \mathbb{R}^{n \times k}`} />}
              accent
            />
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="relative bg-deep text-deep-foreground">
        <Wave className="absolute -top-px left-0 h-10 w-full text-background" />
        <div className="w-full max-w-[1680px] grid gap-10 px-4 pt-28 pb-24 sm:px-6 md:px-8 lg:px-10 xl:px-12 md:grid-cols-[14rem_minmax(0,1fr)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-interactive">
              § Learning roadmap
            </p>
            <p className="mt-4 text-sm leading-relaxed text-deep-foreground/60">
              Six movements, read in order.
            </p>
          </div>
          <ol className="relative min-w-0 border-l border-deep-foreground/20">
            {roadmap.map((r, i) => (
              <li key={r.k} className="relative pl-8 pb-10 last:pb-0 sm:pl-12">
                <span className="absolute top-2 -left-[5px] h-[9px] w-[9px] rounded-full bg-interactive ring-4 ring-deep" />
                <RoadmapLink m={r.m}>
                  <span className="font-mono text-xs text-highlight-foreground/50">
                    Stage {String(i + 1).padStart(2, "0")} · Module {r.n}
                  </span>
                  <span className="mt-1 block text-3xl font-semibold tracking-tight text-pale transition-colors group-hover:text-interactive sm:text-4xl">
                    {r.k}
                  </span>
                </RoadmapLink>
              </li>
            ))}
          </ol>
        </div>
        <Wave className="absolute -bottom-px left-0 h-10 w-full rotate-180 text-background" />
      </section>

      {/* Concepts */}
      <section className="w-full max-w-[1680px] px-4 py-24 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-10 md:grid-cols-[14rem_minmax(0,1fr)]">
          <div>
            <Eyebrow>§ Core concepts</Eyebrow>
          </div>
          <div className="min-w-0">
            <h2 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              The four ideas PCA is built on.
            </h2>
            <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
              {concepts.map((c, i) => (
                <Link
                  key={c.name}
                  to="/learn/$module/$topic"
                  params={{ module: c.m, topic: c.t }}
                  className="group border-t border-border py-7"
                >
                  <dt className="flex items-baseline justify-between gap-4">
                    <span className="text-xl font-medium group-hover:text-interactive">
                      {c.name}
                    </span>
                    <span className="font-mono text-xs text-highlight">0{i + 1}</span>
                  </dt>
                  <dd className="mt-4 rounded-md bg-pale/30 px-4 py-4 text-deep">
                    <InlineMath tex={c.tex} />
                  </dd>
                </Link>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="w-full max-w-[1680px] px-4 pb-12 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-10 md:grid-cols-[14rem_minmax(0,1fr)]">
          <div>
            <Eyebrow>§ Projects</Eyebrow>
            <Link
              to="/projects"
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-interactive hover:underline"
            >
              All projects <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="min-w-0">
            <ProjectList limit={3} />
          </div>
        </div>
      </section>
    </div>
  );
}

function RoadmapLink({ m, children }: { m: string; children: React.ReactNode }) {
  return m === "projects" ? (
    <Link to="/projects" className="group block">
      {children}
    </Link>
  ) : (
    <Link to="/learn/$module" params={{ module: m }} className="group block">
      {children}
    </Link>
  );
}

function DimBlock({
  rows,
  cols,
  label,
  accent,
}: {
  rows: number;
  cols: number;
  label: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <figure className="flex flex-col items-center">
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${cols}, 1.1rem)` }}
        aria-hidden="true"
      >
        {Array.from({ length: rows * cols }, (_, i) => (
          <span
            key={i}
            className={`h-[1.1rem] rounded-[3px] ${accent ? "bg-interactive" : "bg-pale"}`}
            style={{ opacity: accent ? 1 - (i % cols) * 0.35 : 0.5 + ((i * 7) % 5) * 0.1 }}
          />
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-deep">{label}</figcaption>
    </figure>
  );
}
