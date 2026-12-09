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

export function Stage4Eigenvectors({ state, actions }: StageProps) {
  const { pca, vectorScaleMode, showEigenvectors } = state;
  const [v1, v2] = pca.eigenvectors;
  const [l1, l2] = pca.eigenvalues;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 04: Eigenvectors and Eigenvalues
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Decomposing the symmetric covariance matrix <InlineMath tex="\boldsymbol{\Sigma}" /> finds
          two special orthogonal directions—the{" "}
          <strong className="text-interactive font-semibold">eigenvectors</strong>—along which{" "}
          <InlineMath tex="\boldsymbol{\Sigma}" /> acts purely by scaling by the corresponding{" "}
          <strong className="text-highlight font-semibold">eigenvalues</strong>.
        </p>
      </div>

      <Equation
        label="Characteristic Matrix Equation"
        tex={String.raw`\boldsymbol{\Sigma} \mathbf{v}_k = \lambda_k \mathbf{v}_k, \quad \det(\boldsymbol{\Sigma} - \lambda I) = 0`}
        where={[
          {
            symbol: String.raw`\boldsymbol{\Sigma}`,
            description: "Symmetric $2 \\times 2$ sample covariance matrix from Stage 03.",
          },
          {
            symbol: String.raw`\mathbf{v}_k`,
            description:
              "Unit eigenvector ($\\|\\mathbf{v}_k\\|_2 = 1$); unique up to sign $\\pm\\mathbf{v}_k$ whenever eigenvalues are distinct.",
          },
          {
            symbol: String.raw`\lambda_k`,
            description:
              "Non-negative eigenvalue equal to the sample variance along $\\mathbf{v}_k$.",
          },
          {
            symbol: String.raw`I`,
            description: "$2 \\times 2$ identity matrix.",
          },
        ]}
      />

      {/* Vector Length Scaling Mode */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Eigenvector Arrow Display Controls
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() =>
              actions.updateToggles({
                vectorScaleMode: vectorScaleMode === "std" ? "unit" : "std",
              })
            }
            className="rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground hover:bg-interactive hover:text-white transition-colors"
          >
            Scale Mode:{" "}
            {vectorScaleMode === "std"
              ? "Standard Deviation Proportional (√λ)"
              : "Normalized Unit Length (||v|| = 1)"}
          </button>
          <button
            type="button"
            onClick={() => actions.updateToggles({ showEigenvectors: !showEigenvectors })}
            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted transition-colors"
          >
            {showEigenvectors ? "Hide Eigenvectors" : "Show Eigenvectors"}
          </button>
        </div>
      </div>

      {/* Calculated Eigenvalues and Eigenvectors Display */}
      <div className="grid gap-3 sm:grid-cols-2 font-mono text-xs">
        <div className="rounded-lg border-2 border-interactive/70 bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-interactive uppercase tracking-wider text-[11px]">
              First Eigenvector (v₁)
            </span>
            <span className="rounded bg-interactive/20 px-2 py-0.5 text-interactive font-bold">
              λ₁ = {l1.toFixed(3)}
            </span>
          </div>
          <div className="mt-3 space-y-1 text-foreground/90">
            <p>
              Coordinates:{" "}
              <strong className="text-foreground">
                [{v1.x.toFixed(3)}, {v1.y.toFixed(3)}]
              </strong>
            </p>
            <p className="text-muted-foreground">
              Unit Norm ||v₁|| = {Math.hypot(v1.x, v1.y).toFixed(4)}
            </p>
            <p className="text-interactive font-semibold">
              Variance Captured = {((l1 / pca.totalVariance) * 100).toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="rounded-lg border-2 border-highlight/70 bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-highlight uppercase tracking-wider text-[11px]">
              Second Eigenvector (v₂)
            </span>
            <span className="rounded bg-highlight/20 px-2 py-0.5 text-highlight font-bold">
              λ₂ = {l2.toFixed(3)}
            </span>
          </div>
          <div className="mt-3 space-y-1 text-foreground/90">
            <p>
              Coordinates:{" "}
              <strong className="text-foreground">
                [{v2.x.toFixed(3)}, {v2.y.toFixed(3)}]
              </strong>
            </p>
            <p className="text-muted-foreground">
              Unit Norm ||v₂|| = {Math.hypot(v2.x, v2.y).toFixed(4)}
            </p>
            <p className="text-highlight font-semibold">
              Variance Captured = {((l2 / pca.totalVariance) * 100).toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Orthogonality Proof Badge */}
      <div className="rounded-lg border border-border bg-pale/30 p-3.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
          <span className="text-muted-foreground">
            Orthogonality Check: <InlineMath tex="\mathbf{v}_1^\top \mathbf{v}_2" />
          </span>
          <span className="font-bold text-foreground">
            = {pca.orthogonalityDot.toFixed(6)} ≈ 0 (Perpendicular: 90.0°)
          </span>
        </div>
        <p className="mt-2 text-foreground/80">
          Sorting eigenpairs so <InlineMath tex="\lambda_1 \ge \lambda_2" /> turns these orthogonal
          eigenvectors into the ordered coordinate axes of{" "}
          <strong>Stage 05 (Principal Components)</strong>.
        </p>
      </div>
    </div>
  );
}
