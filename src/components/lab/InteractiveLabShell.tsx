import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Compass, RotateCcw } from "lucide-react";
import { labStages, type LabStage } from "@/lib/curriculum";
import { usePcaLab } from "./store";
import { PcaScatterCanvas } from "./PcaScatterCanvas";
import { Stage1Dataset } from "./stages/Stage1Dataset";
import { Stage2MeanCentering } from "./stages/Stage2MeanCentering";
import { Stage3Covariance } from "./stages/Stage3Covariance";
import { Stage4Eigenvectors } from "./stages/Stage4Eigenvectors";
import { Stage5PrincipalComponents } from "./stages/Stage5PrincipalComponents";
import { Stage6DataProjection } from "./stages/Stage6DataProjection";
import { Stage7ExplainedVariance } from "./stages/Stage7ExplainedVariance";
import { Stage8Reconstruction } from "./stages/Stage8Reconstruction";
import { Breadcrumbs } from "@/components/site/LessonTemplate";

export function InteractiveLabShell({ activeStage }: { activeStage: LabStage }) {
  const [state, actions] = usePcaLab();

  const prevStage = labStages[activeStage.id - 2];
  const nextStage = labStages[activeStage.id];

  return (
    <div className="w-full max-w-[1680px] px-4 pt-8 pb-16 sm:px-6 md:px-8 lg:px-10 xl:px-12 md:pt-12">
      {/* Breadcrumb Navigation */}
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
            label: "Interactive PCA Lab",
            to: (
              <Link
                to="/lab/$stage"
                params={{ stage: "dataset-exploration" }}
                className="hover:text-interactive"
              >
                Interactive Lab
              </Link>
            ),
          },
          { label: activeStage.title },
        ]}
      />

      {/* Main Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-highlight">
            <Compass className="h-3.5 w-3.5 text-interactive" />
            <span>Interactive PCA Lab</span>
            <span className="h-px w-6 bg-highlight/50" />
            <span className="text-muted-foreground">{activeStage.tag} of 08</span>
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Explore PCA: An Interactive Visual Learner
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Experiment with continuous 2D data distributions and observe in real time how Principal
            Component Analysis identifies directions of maximum variance through genuine
            mathematical eigendecomposition.
          </p>
        </div>

        <button
          type="button"
          onClick={actions.resetExperiment}
          className="self-start sm:self-center flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset Lab
        </button>
      </div>

      {/* Sequential Stage Navigation Bar */}
      <nav aria-label="Interactive Stages" className="mt-6 mb-8 overflow-x-auto pb-2 no-scrollbar">
        <ol className="flex min-w-max items-center gap-1 sm:gap-2 text-xs">
          {labStages.map((st) => {
            const isActive = st.slug === activeStage.slug;
            return (
              <li key={st.slug}>
                <Link
                  to="/lab/$stage"
                  params={{ stage: st.slug }}
                  className={`flex items-center gap-2 rounded-md px-3 py-2 transition-all ${
                    isActive
                      ? "bg-interactive text-white font-semibold shadow-xs"
                      : "border border-border bg-card text-muted-foreground hover:border-interactive/60 hover:text-foreground"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-white/80" : "text-highlight"
                    }`}
                  >
                    0{st.id}
                  </span>
                  <span>{st.shortTitle}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Main 2-Column Responsive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] xl:grid-cols-[1.25fr_0.75fr] gap-8 items-start">
        {/* Left Column: Interactive Visual Canvas */}
        <div className="space-y-4">
          <PcaScatterCanvas
            pca={state.pca}
            selectedPointId={state.selectedPointId}
            onSelectPoint={actions.setSelectedPoint}
            stageId={activeStage.id}
            showCentered={state.showCentered}
            showMean={state.showMean}
            showEigenvectors={state.showEigenvectors}
            showPrincipalAxes={state.showPrincipalAxes}
            vectorScaleMode={state.vectorScaleMode}
            projectionTarget={state.projectionTarget}
            selectedComponentsCount={state.selectedComponentsCount}
            showResidualLines={state.showResidualLines}
          />

          {/* Quick Context Tip */}
          <div className="rounded-md border border-border bg-card p-3 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Active Dataset:</span> {state.params.n}{" "}
            points · Correlation r ={" "}
            {(
              state.pca.covariance.covXY /
              Math.sqrt(Math.max(1e-12, state.pca.covariance.varX * state.pca.covariance.varY))
            ).toFixed(2)}{" "}
            · Total Variance = {state.pca.totalVariance.toFixed(2)}
          </div>
        </div>

        {/* Right Column: Stage Controls and Mathematical Explanations */}
        <div className="rounded-xl border border-border bg-card/60 p-5 sm:p-6 shadow-xs">
          {activeStage.id === 1 && <Stage1Dataset state={state} actions={actions} />}
          {activeStage.id === 2 && <Stage2MeanCentering state={state} actions={actions} />}
          {activeStage.id === 3 && <Stage3Covariance state={state} />}
          {activeStage.id === 4 && <Stage4Eigenvectors state={state} actions={actions} />}
          {activeStage.id === 5 && <Stage5PrincipalComponents state={state} actions={actions} />}
          {activeStage.id === 6 && <Stage6DataProjection state={state} actions={actions} />}
          {activeStage.id === 7 && <Stage7ExplainedVariance state={state} actions={actions} />}
          {activeStage.id === 8 && <Stage8Reconstruction state={state} actions={actions} />}

          {/* Deep Dive Link to Relevant Educational Lesson */}
          <div className="mt-8 border-t border-border pt-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-interactive font-semibold">
              Deepen Your Understanding
            </p>
            <Link
              to="/learn/$module/$topic"
              params={{
                module: activeStage.relatedLesson.module,
                topic: activeStage.relatedLesson.topic,
              }}
              className="mt-2.5 flex items-center justify-between rounded-md border border-border bg-muted/40 p-3 text-xs text-foreground hover:border-interactive transition-colors"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-interactive shrink-0" />
                <span>
                  Read Theory Lesson: <strong>{activeStage.relatedLesson.label}</strong>
                </span>
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            </Link>
          </div>
        </div>
      </div>

      {/* Stage Bottom Navigation Pager */}
      <nav aria-label="Stage Pager" className="mt-14 grid gap-4 sm:grid-cols-2">
        <div>
          {prevStage && (
            <Link
              to="/lab/$stage"
              params={{ stage: prevStage.slug }}
              className="group flex flex-col rounded-md border border-border p-4 transition-colors hover:border-interactive"
            >
              <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground uppercase">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                Previous Stage
              </span>
              <span className="mt-1 font-semibold text-foreground group-hover:text-interactive">
                {prevStage.title}
              </span>
            </Link>
          )}
        </div>
        <div>
          {nextStage && (
            <Link
              to="/lab/$stage"
              params={{ stage: nextStage.slug }}
              className="group flex flex-col items-end rounded-md border border-border p-4 transition-colors hover:border-interactive text-right"
            >
              <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground uppercase">
                Next Stage
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-1 font-semibold text-foreground group-hover:text-interactive">
                {nextStage.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
