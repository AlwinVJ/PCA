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

export function Stage5PrincipalComponents({ state, actions }: StageProps) {
  const { pca, showPrincipalAxes } = state;
  const [l1, l2] = pca.eigenvalues;
  const evr1Pct = (pca.explainedVarianceRatios[0] * 100).toFixed(1);
  const evr2Pct = (pca.explainedVarianceRatios[1] * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 05: Understanding Principal Components
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Principal components form a new, rotated orthogonal coordinate system aligned with the
          natural dispersion of the data.{" "}
          <strong className="text-interactive font-semibold">PC1</strong> is the line through the
          centroid along which variance is maximized.{" "}
          <strong className="text-highlight font-semibold">PC2</strong> captures all remaining
          variance along the orthogonal direction.
        </p>
      </div>

      <Equation
        label="Principal Directions Ranking"
        tex={String.raw`\text{Var}(\mathbf{w}_1^\top \mathbf{x}) = \lambda_1 \ge \lambda_2 = \text{Var}(\mathbf{w}_2^\top \mathbf{x}), \quad \mathbf{w}_1 \perp \mathbf{w}_2`}
        caption="Eigenvalues directly equal the projected variance along each principal component."
      />

      {/* Axis Toggles */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Component Axes Display
        </label>
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => actions.updateToggles({ showPrincipalAxes: !showPrincipalAxes })}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              showPrincipalAxes
                ? "border-interactive bg-interactive/15 text-foreground font-semibold"
                : "border-border text-muted-foreground hover:bg-muted"
            }`}
          >
            {showPrincipalAxes ? "Hide Extended Axis Lines" : "Show Extended Axis Lines"}
          </button>
        </div>
      </div>

      {/* Comparative Components Table */}
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-muted/50 font-mono text-muted-foreground">
            <tr>
              <th className="p-3">Component</th>
              <th className="p-3">Eigenvalue (λ)</th>
              <th className="p-3">Variance Ratio</th>
              <th className="p-3">Role in PCA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-mono">
            <tr className="bg-interactive/5">
              <td className="p-3 font-bold text-interactive">Principal Component 1 (PC1)</td>
              <td className="p-3 font-semibold">{l1.toFixed(3)}</td>
              <td className="p-3 font-bold text-interactive">{evr1Pct}%</td>
              <td className="p-3 font-sans text-foreground/80">Direction of maximum variance</td>
            </tr>
            <tr className="bg-highlight/5">
              <td className="p-3 font-bold text-highlight">Principal Component 2 (PC2)</td>
              <td className="p-3 font-semibold">{l2.toFixed(3)}</td>
              <td className="p-3 font-bold text-highlight">{evr2Pct}%</td>
              <td className="p-3 font-sans text-foreground/80">Orthogonal remaining variance</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="rounded-lg border border-border bg-pale/25 p-4 text-xs leading-relaxed text-foreground/85">
        <p className="font-semibold text-interactive font-mono uppercase tracking-wider">
          Why are PCs Decoupled (Covariance = 0)?
        </p>
        <p className="mt-1.5">
          In the original basis (X₁, X₂), features covary with covariance s₁₂. But when transformed
          into the principal component coordinate system (PC1, PC2), their cross-covariance is
          strictly zero: Cov(z₁, z₂) = 0. PCA completely eliminates linear feature redundancy.
        </p>
      </div>
    </div>
  );
}
