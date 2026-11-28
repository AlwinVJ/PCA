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

export function Stage8Reconstruction({ state, actions }: StageProps) {
  const { pca, selectedComponentsCount, showResidualLines } = state;
  const mse = selectedComponentsCount === 1 ? pca.reconstructionError1D : pca.reconstructionError2D;
  const [evr1] = pca.explainedVarianceRatios;
  const infoPreserved = selectedComponentsCount === 1 ? (evr1 * 100).toFixed(1) : "100.0";
  const infoLost = selectedComponentsCount === 1 ? ((1 - evr1) * 100).toFixed(1) : "0.0";

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 08: Reconstruction and Information Loss
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Dimensionality reduction is lossy when components are discarded. By projecting back into
          the original feature space, we construct an approximation{" "}
          <strong className="text-foreground">X̃</strong>. When k = 1, all reconstructed points lie
          strictly on the 1D PC1 line in 2D space.
        </p>
      </div>

      <Equation
        label="Data Reconstruction Formula"
        tex={String.raw`\mathbf{\tilde{x}}_i = W_k \mathbf{z}_i + \boldsymbol{\mu} = W_k W_k^\top (\mathbf{x}_i - \boldsymbol{\mu}) + \boldsymbol{\mu}`}
        caption="Reconstruction maps low-dimensional coordinates z back to the original feature coordinates."
      />

      {/* Reconstruction Controls */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Reconstruction Mode &amp; Error Lines
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => actions.updateToggles({ selectedComponentsCount: 1 })}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedComponentsCount === 1
                ? "border-interactive bg-interactive/15 text-foreground font-semibold"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Reconstruct from k = 1 (1D Line)
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ selectedComponentsCount: 2 })}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedComponentsCount === 2
                ? "border-interactive bg-interactive/15 text-foreground font-semibold"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Reconstruct from k = 2 (Full Exact)
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ showResidualLines: !showResidualLines })}
            className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted"
          >
            {showResidualLines ? "Hide Residual Error Lines" : "Show Residual Error Lines"}
          </button>
        </div>
      </div>

      {/* Numerical Reconstruction Error Metrics */}
      <div className="rounded-lg border border-border bg-pale/25 p-4 text-xs font-mono">
        <p className="font-semibold uppercase tracking-wider text-interactive">
          Quantitative Error Metrics
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-border/60 bg-card p-3">
            <span className="text-muted-foreground block text-[10px]">
              Mean Squared Error (MSE)
            </span>
            <span className="text-base font-bold text-highlight">
              {mse < 1e-10 ? "0.0000 (Exact)" : mse.toFixed(4)}
            </span>
          </div>
          <div className="rounded-md border border-border/60 bg-card p-3">
            <span className="text-muted-foreground block text-[10px]">Information Preserved</span>
            <span className="text-base font-bold text-interactive">{infoPreserved}%</span>
          </div>
          <div className="rounded-md border border-border/60 bg-card p-3">
            <span className="text-muted-foreground block text-[10px]">Information Lost</span>
            <span className="text-base font-bold text-foreground">{infoLost}%</span>
          </div>
        </div>

        {selectedComponentsCount === 1 && (
          <p className="mt-3 text-[11px] text-muted-foreground">
            <strong>Theoretical Equality:</strong> The average reconstruction error matches the
            discarded eigenvalue scaled by sample degrees:{" "}
            <span className="text-foreground">
              ((n-1)/n) × λ₂ ={" "}
              {(((pca.rawPoints.length - 1) / pca.rawPoints.length) * pca.eigenvalues[1]).toFixed(
                4,
              )}{" "}
              ≈ MSE
            </span>
            .
          </p>
        )}
      </div>
    </div>
  );
}
