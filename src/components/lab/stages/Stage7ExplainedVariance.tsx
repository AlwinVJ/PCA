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

export function Stage7ExplainedVariance({ state, actions }: StageProps) {
  const { pca, selectedComponentsCount } = state;
  const [l1, l2] = pca.eigenvalues;
  const [evr1, evr2] = pca.explainedVarianceRatios;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 07: Choosing the Number of Components (Explained Variance)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          By normalizing each eigenvalue by total dataset variance, the{" "}
          <strong className="text-interactive font-semibold">Explained Variance Ratio (EVR)</strong>{" "}
          quantifies the compression–fidelity trade-off needed to select how many components{" "}
          <InlineMath tex="k" /> to retain.
        </p>
      </div>

      <Equation
        label="Explained Variance Ratio Formula"
        tex={String.raw`\operatorname{EVR}_i = \frac{\lambda_i}{\sum_{j=1}^p \lambda_j}, \quad \operatorname{Cumulative\ EVR}(k) = \sum_{i=1}^k \operatorname{EVR}_i`}
        where={[
          {
            symbol: String.raw`\operatorname{EVR}_i`,
            description: "Fraction of total variance explained by the $i$-th principal component.",
          },
          {
            symbol: String.raw`\lambda_i`,
            description:
              "Eigenvalue corresponding to principal component $i$ ($p = 2$ total here).",
          },
          {
            symbol: String.raw`k`,
            description: "Number of retained leading principal components ($1$ or $2$).",
          },
        ]}
      />

      {/* Component Selector */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Select Retained Components (k)
        </label>
        <div className="mt-3 flex gap-3">
          <button
            type="button"
            onClick={() => actions.updateToggles({ selectedComponentsCount: 1 })}
            className={`flex-1 rounded-md border p-3 text-left transition-colors ${
              selectedComponentsCount === 1
                ? "border-interactive bg-interactive/15 text-foreground font-semibold"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            <span className="block font-mono text-sm font-bold text-interactive">
              k = 1 Component
            </span>
            <span className="text-xs text-muted-foreground">
              Preserves {(evr1 * 100).toFixed(1)}% of variance · Drops 1 dimension
            </span>
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ selectedComponentsCount: 2 })}
            className={`flex-1 rounded-md border p-3 text-left transition-colors ${
              selectedComponentsCount === 2
                ? "border-interactive bg-interactive/15 text-foreground font-semibold"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            <span className="block font-mono text-sm font-bold text-foreground">
              k = 2 Components
            </span>
            <span className="text-xs text-muted-foreground">
              Preserves 100.0% of variance · Full reconstruction
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Scree Plot Bar Chart */}
      <div className="rounded-lg border border-border bg-card p-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-interactive mb-4">
          Interactive Scree Plot (Eigenvalue Magnitudes)
        </p>
        <div className="space-y-3 font-mono text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-semibold text-interactive">PC1 (λ₁ = {l1.toFixed(3)})</span>
              <span className="font-bold">{(evr1 * 100).toFixed(1)}% of total variance</span>
            </div>
            <div className="h-6 w-full rounded bg-muted overflow-hidden">
              <div
                className="h-full bg-interactive transition-all duration-300"
                style={{ width: `${Math.max(5, evr1 * 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span className="font-semibold text-highlight">PC2 (λ₂ = {l2.toFixed(3)})</span>
              <span className="font-bold">{(evr2 * 100).toFixed(1)}% of total variance</span>
            </div>
            <div className="h-6 w-full rounded bg-muted overflow-hidden">
              <div
                className="h-full bg-highlight transition-all duration-300"
                style={{ width: `${Math.max(5, evr2 * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border-l-4 border-interactive bg-pale/25 p-4 text-xs leading-relaxed text-foreground/85">
        <p className="font-mono font-semibold uppercase tracking-wider text-interactive">
          Connection to Next Stage
        </p>
        <p className="mt-1.5">
          Retaining <InlineMath tex="k = 1" /> preserves{" "}
          <span className="font-mono font-semibold text-interactive">
            {(evr1 * 100).toFixed(1)}%
          </span>{" "}
          of variance and discards{" "}
          <span className="font-mono font-semibold text-highlight">{(evr2 * 100).toFixed(1)}%</span>
          . In <strong>Stage 08 (Reconstruction)</strong>, we reconstruct the points back into 2D
          and verify that the discarded variance equals the exact reconstruction error.
        </p>
      </div>
    </div>
  );
}
