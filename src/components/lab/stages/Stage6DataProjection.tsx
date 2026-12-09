import type { LabState } from "../store";
import { Equation, InlineMath } from "@/components/site/MathBlock";

interface StageProps {
  state: LabState;
  actions: {
    updateToggles: (
      updates: Partial<Omit<LabState, "params" | "points" | "pca" | "preset">>,
    ) => void;
    setSelectedPoint: (id: number | null) => void;
  };
}

export function Stage6DataProjection({ state, actions }: StageProps) {
  const { pca, projectionTarget, selectedPointId } = state;
  const n = pca.projectedPoints.length;
  const score1Var =
    pca.projectedPoints.reduce((acc, p) => acc + p.score1 * p.score1, 0) / Math.max(1, n - 1);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 06: Data Projection (Dimensionality Reduction)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Dimensionality reduction maps centered 2D observations orthogonally onto the subspace
          spanned by the selected principal direction(s), collapsing two original coordinates into a
          single score <InlineMath tex="z_1" /> when <InlineMath tex="k = 1" />.
        </p>
      </div>

      <Equation
        label="Subspace Projection Equation"
        tex={String.raw`\mathbf{z}_i = W_k^\top (\mathbf{x}_i - \boldsymbol{\mu}), \quad W_k = [\mathbf{v}_1, \dots, \mathbf{v}_k]`}
        where={[
          {
            symbol: String.raw`\mathbf{z}_i`,
            description: "Projected score vector in $\\mathbb{R}^k$ for observation $i$.",
          },
          {
            symbol: String.raw`W_k`,
            description:
              "Projection matrix ($2 \\times k$) stacking the first $k$ unit eigenvectors $\\mathbf{v}_j$.",
          },
          {
            symbol: String.raw`\mathbf{x}_i - \boldsymbol{\mu}`,
            description: "Mean-centered $i$-th observation vector from Stage 02.",
          },
        ]}
      />

      {/* Projection Controls */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Select Projection Target Subspace
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => actions.updateToggles({ projectionTarget: "pc1" })}
            className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
              projectionTarget === "pc1"
                ? "border-interactive bg-interactive/15 text-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Project onto PC1 (1D Reduction)
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ projectionTarget: "pc2" })}
            className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
              projectionTarget === "pc2"
                ? "border-highlight bg-highlight/15 text-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Project onto PC2 (Orthogonal Residue)
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ projectionTarget: "both" })}
            className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
              projectionTarget === "both"
                ? "border-deep bg-deep/10 text-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Project onto Both Axes
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ projectionTarget: "none" })}
            className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
              projectionTarget === "none"
                ? "border-border bg-muted text-foreground"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            Hide Projection Lines
          </button>
        </div>
      </div>

      {/* Point Inspector Table */}
      <div className="rounded-lg border border-border bg-card p-4 text-xs">
        <div className="flex items-center justify-between pb-2 border-b border-border">
          <span className="font-mono font-semibold uppercase text-interactive">
            Observation Coordinates &amp; PC Scores
          </span>
          <span className="text-muted-foreground italic">
            Click a point on chart or list to inspect
          </span>
        </div>
        <div className="mt-3 max-h-48 overflow-y-auto font-mono">
          <table className="w-full text-left">
            <thead className="text-[10px] text-muted-foreground">
              <tr>
                <th className="pb-1.5">ID</th>
                <th className="pb-1.5">Raw (X₁, X₂)</th>
                <th className="pb-1.5">Centered (Xc₁, Xc₂)</th>
                <th className="pb-1.5 text-interactive font-bold">PC1 Score (z₁)</th>
                <th className="pb-1.5 text-highlight">PC2 Score (z₂)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {pca.projectedPoints.slice(0, 8).map((p) => {
                const isSelected = selectedPointId === p.id;
                return (
                  <tr
                    key={p.id}
                    onClick={() => actions.setSelectedPoint(isSelected ? null : p.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? "bg-highlight/20 font-bold" : "hover:bg-muted/50"
                    }`}
                  >
                    <td className="py-1">{p.id}</td>
                    <td className="py-1">
                      ({p.rawX.toFixed(2)}, {p.rawY.toFixed(2)})
                    </td>
                    <td className="py-1">
                      ({p.centeredX.toFixed(2)}, {p.centeredY.toFixed(2)})
                    </td>
                    <td className="py-1 text-interactive font-semibold">{p.score1.toFixed(3)}</td>
                    <td className="py-1 text-highlight">{p.score2.toFixed(3)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg border-l-4 border-interactive bg-pale/25 p-4 text-xs leading-relaxed text-foreground/85">
        <p className="font-mono font-semibold uppercase tracking-wider text-interactive">
          Score Variance Verification &amp; Next Stage
        </p>
        <p className="mt-1.5">
          The empirical sample variance of all {n} projected PC1 scores is{" "}
          <span className="font-mono font-semibold text-deep">{score1Var.toFixed(4)}</span>,
          matching <InlineMath tex="\lambda_1" /> ({pca.eigenvalues[0].toFixed(4)}) identically. In{" "}
          <strong>Stage 07 (Explained Variance)</strong>, we quantify how much total variance{" "}
          <InlineMath tex="k = 1" /> vs <InlineMath tex="k = 2" /> retains.
        </p>
      </div>
    </div>
  );
}
