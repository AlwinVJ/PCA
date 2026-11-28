import type { LabState } from "../store";
import { Equation } from "@/components/site/MathBlock";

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

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">Stage 02: Mean Centering the Data</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Standard PCA identifies axes of maximum variance through the origin. If a dataset is not
          centered, the first principal direction would mistakenly point toward the center of the
          data cloud rather than along the direction of internal variance.
        </p>
      </div>

      <Equation
        label="Mean Centering Transformation"
        tex={String.raw`\mathbf{x}_{c, i} = \mathbf{x}_i - \boldsymbol{\mu}, \quad \text{where } \boldsymbol{\mu} = \frac{1}{n}\sum_{i=1}^n \mathbf{x}_i`}
        caption="Every observation is shifted by the empirical sample mean, placing the dataset centroid at (0, 0)."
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
          Numerical Centering Comparison
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div className="rounded-md border border-border/60 bg-card p-3">
            <span className="text-muted-foreground block text-[10px]">
              Original Sample Mean (μ)
            </span>
            <span className="text-sm font-bold text-highlight">
              X̄₁ = {pca.mean.x.toFixed(3)}, X̄₂ = {pca.mean.y.toFixed(3)}
            </span>
          </div>
          <div className="rounded-md border border-border/60 bg-card p-3">
            <span className="text-muted-foreground block text-[10px]">Centered Mean (μ_c)</span>
            <span className="text-sm font-bold text-interactive">X̄_c1 = 0.000, X̄_c2 = 0.000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
