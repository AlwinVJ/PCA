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
  const n = pca.projectedPoints.length;
  const scoreCov =
    pca.projectedPoints.reduce((acc, p) => acc + p.score1 * p.score2, 0) / Math.max(1, n - 1);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 05: Understanding Principal Components
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Principal components form an ordered, orthogonal coordinate basis aligned with the natural
          dispersion of the centered data.{" "}
          <strong className="text-interactive font-semibold">PC1</strong> captures maximal sample
          variance, and <strong className="text-highlight font-semibold">PC2</strong> captures the
          maximum remaining variance perpendicular to PC1.
        </p>
      </div>

      <Equation
        label="Principal Directions Ranking"
        tex={String.raw`\operatorname{Var}(\mathbf{w}_1^\top \mathbf{x}_c) = \lambda_1 \ge \lambda_2 = \operatorname{Var}(\mathbf{w}_2^\top \mathbf{x}_c), \quad \mathbf{w}_1 \perp \mathbf{w}_2`}
        where={[
          {
            symbol: String.raw`\mathbf{w}_1, \mathbf{w}_2`,
            description:
              "Orthonormal principal component directions ($\\|\\mathbf{w}_j\\|_2 = 1$, $\\mathbf{w}_1^\\top\\mathbf{w}_2 = 0$).",
          },
          {
            symbol: String.raw`\mathbf{x}_c`,
            description: "Mean-centered observation vector in $\\mathbb{R}^2$.",
          },
          {
            symbol: String.raw`\lambda_1, \lambda_2`,
            description:
              "Eigenvalues matching the exact sample variance captured along PC1 and PC2.",
          },
        ]}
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

      <div className="rounded-lg border-l-4 border-interactive bg-pale/25 p-4 text-xs leading-relaxed text-foreground/85">
        <p className="font-semibold text-interactive font-mono uppercase tracking-wider">
          Uncorrelated Scores &amp; Next Stage
        </p>
        <p className="mt-1.5">
          Transforming centered points into principal scores yields empirical cross-covariance{" "}
          <span className="font-mono font-semibold text-foreground">
            Cov(z₁, z₂) = {Math.abs(scoreCov).toFixed(6)} ≈ 0
          </span>{" "}
          (linear uncorrelatedness, though not general statistical independence unless jointly
          Gaussian). Next, <strong>Stage 06 (Data Projection)</strong> drops points onto a chosen
          lower-dimensional subspace.
        </p>
      </div>
    </div>
  );
}
