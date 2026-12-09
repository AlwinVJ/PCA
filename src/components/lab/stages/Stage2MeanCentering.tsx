import type { LabState } from "../store";
import { Equation, InlineMath } from "@/components/site/MathBlock";

interface StageProps {
  state: LabState;
  actions: {
    updateToggles: (
      updates: Partial<Omit<LabState, "params" | "points" | "pca" | "preset">>,
    ) => void;
  };
}

export function Stage2MeanCentering({ state, actions }: StageProps) {
  const { showCentered, pca } = state;
  const centeredMeanX =
    pca.centeredPoints.reduce((acc, p) => acc + p.x, 0) / pca.centeredPoints.length;
  const centeredMeanY =
    pca.centeredPoints.reduce((acc, p) => acc + p.y, 0) / pca.centeredPoints.length;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">Stage 02: Mean Centering the Data</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Standard PCA identifies axes of maximum variance passing through the origin. If the data
          is uncentered, the first direction would point from (0, 0) toward the cluster mean rather
          than capturing internal variation around the data centroid.
        </p>
      </div>

      <Equation
        label="Mean Centering Transformation"
        tex={String.raw`\mathbf{x}_{c, i} = \mathbf{x}_i - \boldsymbol{\mu}, \quad \boldsymbol{\mu} = \frac{1}{n}\sum_{i=1}^n \mathbf{x}_i`}
        where={[
          {
            symbol: String.raw`\mathbf{x}_i`,
            description: "Original $i$-th observation vector in $\\mathbb{R}^2$.",
          },
          {
            symbol: String.raw`\boldsymbol{\mu}`,
            description: "Empirical sample mean vector (centroid) computed across all $n$ points.",
          },
          {
            symbol: String.raw`\mathbf{x}_{c, i}`,
            description: "Mean-centered observation vector whose sample mean equals $\\mathbf{0}$.",
          },
          {
            symbol: String.raw`n`,
            description: "Total number of observations in the dataset.",
          },
        ]}
      />

      {/* Interactive Toggle */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Visualization Coordinates Mode
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => actions.updateToggles({ showCentered: false })}
            className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
              !showCentered
                ? "border-interactive bg-interactive/15 text-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Show Original Data (with Mean μ)
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ showCentered: true })}
            className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
              showCentered
                ? "border-interactive bg-interactive/15 text-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Show Centered Data (at Origin 0,0)
          </button>
        </div>
        <p className="mt-2.5 text-xs text-muted-foreground">
          {showCentered
            ? "The data cloud has been translated so its mean is exactly at the origin (0, 0)."
            : "Notice the dashed vector connecting the origin (0, 0) to the sample mean μ."}
        </p>
      </div>

      {/* Numerical Coordinate Comparison */}
      <div className="rounded-lg border border-border bg-pale/25 p-4 text-xs font-mono">
        <p className="font-semibold uppercase tracking-wider text-interactive">
          Numerical Centering Verification
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-md border border-border/60 bg-card p-3">
            <span className="text-muted-foreground block text-[10px]">
              Original Sample Mean (<InlineMath tex="\boldsymbol{\mu}" />)
            </span>
            <span className="text-sm font-bold text-highlight">
              ({pca.mean.x.toFixed(3)}, {pca.mean.y.toFixed(3)})
            </span>
          </div>
          <div className="rounded-md border border-border/60 bg-card p-3">
            <span className="text-muted-foreground block text-[10px]">
              Centered Mean (<InlineMath tex="\boldsymbol{\mu}_c" />)
            </span>
            <span className="text-sm font-bold text-interactive">
              ({Math.abs(centeredMeanX).toFixed(3)}, {Math.abs(centeredMeanY).toFixed(3)})
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-lg border-l-4 border-interactive bg-pale/25 p-4 text-xs leading-relaxed text-foreground/85">
        <p className="font-mono font-semibold uppercase tracking-wider text-interactive">
          Connection to Next Stage
        </p>
        <p className="mt-1.5">
          Because the centered matrix <InlineMath tex="X_c" /> has exact zero column means,{" "}
          <strong>Stage 03 (Covariance Matrix)</strong> can now compute all variances and pairwise
          covariances directly via <InlineMath tex="\frac{1}{n-1} X_c^\top X_c" />.
        </p>
      </div>
    </div>
  );
}
