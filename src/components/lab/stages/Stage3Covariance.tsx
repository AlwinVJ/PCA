import type { LabState } from "../store";
import { Equation, InlineMath } from "@/components/site/MathBlock";

interface StageProps {
  state: LabState;
}

export function Stage3Covariance({ state }: StageProps) {
  const { pca } = state;
  const { varX, varY, covXY, denominator } = pca.covariance;
  const covSign = covXY > 0.05 ? "Positive" : covXY < -0.05 ? "Negative" : "Near Zero";

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 03: Understanding the Covariance Matrix
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          The sample covariance matrix captures the individual spread (variances along the diagonal)
          and joint linear association (covariances off the diagonal) using Bessel&apos;s unbiased
          degrees-of-freedom denominator <InlineMath tex="n - 1" />.
        </p>
      </div>

      <Equation
        label="Sample Covariance Matrix Formulation"
        tex={String.raw`\boldsymbol{\Sigma} = \frac{1}{n-1} X_c^\top X_c = \begin{bmatrix} s_{11} & s_{12} \\ s_{21} & s_{22} \end{bmatrix}`}
        where={[
          {
            symbol: String.raw`\boldsymbol{\Sigma}`,
            description: "Real symmetric $2 \\times 2$ sample covariance matrix.",
          },
          {
            symbol: String.raw`X_c`,
            description: "Mean-centered data matrix from Stage 02 of shape $n \\times 2$.",
          },
          {
            symbol: String.raw`s_{11}, s_{22}`,
            description: "Sample variances of features $X_1$ and $X_2$ along the main diagonal.",
          },
          {
            symbol: String.raw`s_{12} = s_{21}`,
            description: "Sample covariance between $X_1$ and $X_2$ (off-diagonal symmetry).",
          },
          {
            symbol: String.raw`n - 1`,
            description: "Sample degrees of freedom (Bessel's correction).",
          },
        ]}
      />

      {/* Dynamic 2x2 Matrix Display */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Dynamically Calculated Covariance Matrix (n = {pca.rawPoints.length}, d.f. = {denominator}
          )
        </label>
        <div className="mt-4 flex flex-col items-center justify-center sm:flex-row gap-6">
          <div className="flex items-center font-mono text-base font-bold text-foreground">
            <span className="text-2xl font-light text-muted-foreground mr-2">[</span>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-center">
              <div className="rounded bg-pale/30 px-3 py-1.5 text-foreground">
                <span className="block text-[10px] text-muted-foreground">Var(X₁)</span>
                {varX.toFixed(3)}
              </div>
              <div className="rounded bg-interactive/15 px-3 py-1.5 text-interactive">
                <span className="block text-[10px] text-muted-foreground">Cov(X₁, X₂)</span>
                {covXY.toFixed(3)}
              </div>
              <div className="rounded bg-interactive/15 px-3 py-1.5 text-interactive">
                <span className="block text-[10px] text-muted-foreground">Cov(X₂, X₁)</span>
                {covXY.toFixed(3)}
              </div>
              <div className="rounded bg-pale/30 px-3 py-1.5 text-foreground">
                <span className="block text-[10px] text-muted-foreground">Var(X₂)</span>
                {varY.toFixed(3)}
              </div>
            </div>
            <span className="text-2xl font-light text-muted-foreground ml-2">]</span>
          </div>

          <div className="text-xs space-y-1.5 border-t sm:border-t-0 sm:border-l border-border pt-3 sm:pt-0 sm:pl-6">
            <p>
              <span className="text-muted-foreground">Covariance Sign:</span>{" "}
              <strong className={covXY >= 0 ? "text-interactive" : "text-highlight"}>
                {covSign} ({covXY.toFixed(3)})
              </strong>
            </p>
            <p>
              <span className="text-muted-foreground">Total Variance (Tr):</span>{" "}
              <strong className="font-mono text-foreground font-semibold">
                {(varX + varY).toFixed(3)}
              </strong>
            </p>
            <p>
              <span className="text-muted-foreground">Determinant |Σ|:</span>{" "}
              <strong className="font-mono text-foreground">
                {(varX * varY - covXY * covXY).toFixed(3)}
              </strong>
            </p>
          </div>
        </div>
      </div>

      {/* Observations Box */}
      <div className="rounded-lg border-l-4 border-interactive bg-pale/25 p-4 text-xs leading-relaxed text-foreground/85">
        <p className="font-semibold text-interactive font-mono uppercase tracking-wider">
          Geometric Interpretation &amp; Next Stage
        </p>
        <p className="mt-1.5">
          {covXY > 0.1
            ? "Because s₁₂ > 0, when X₁ increases, X₂ tends to increase as well—elongating the cloud upward."
            : covXY < -0.1
              ? "Because s₁₂ < 0, when X₁ increases, X₂ tends to decrease—elongating the cloud downward."
              : "Because s₁₂ ≈ 0, the features exhibit near-zero linear correlation."}
        </p>
        <p className="mt-2">
          Notice that whenever <InlineMath tex="s_{12} \neq 0" />, the coordinate axes carry
          redundant shared variance. In <strong>Stage 04 (Eigenvectors &amp; Eigenvalues)</strong>,
          we diagonalize <InlineMath tex="\boldsymbol{\Sigma}" /> to rotate into uncorrelated axes.
        </p>
      </div>
    </div>
  );
}
