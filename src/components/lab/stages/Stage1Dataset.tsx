import { RefreshCw, RotateCcw } from "lucide-react";
import type { LabState } from "../store";
import type { DatasetPreset } from "@/lib/pca-math";
import { Equation } from "@/components/site/MathBlock";

interface StageProps {
  state: LabState;
  actions: {
    setPreset: (preset: DatasetPreset) => void;
    updateParams: (updates: Partial<LabState["params"]>) => void;
    generateNew: () => void;
    resetExperiment: () => void;
    setSelectedPoint: (id: number | null) => void;
    updateToggles: (
      updates: Partial<Omit<LabState, "params" | "points" | "pca" | "preset">>,
    ) => void;
  };
}

export function Stage1Dataset({ state, actions }: StageProps) {
  const { params, preset, pca } = state;
  const correlation =
    pca.covariance.covXY / Math.sqrt(Math.max(1e-12, pca.covariance.varX * pca.covariance.varY));

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground">
          Stage 01: Understanding the Original Dataset
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Each observation forms a point in feature space measured across two continuous variables,{" "}
          <strong className="text-foreground">Feature X₁</strong> and{" "}
          <strong className="text-foreground">Feature X₂</strong>. Inspecting the raw scatter cloud
          and Pearson correlation reveals whether features carry redundant linear variation before
          applying PCA.
        </p>
      </div>

      <Equation
        label="Data Matrix & Sample Correlation"
        tex={String.raw`X \in \mathbb{R}^{n \times 2}, \quad r = \frac{s_{12}}{\sqrt{s_{11}\,s_{22}}}`}
        where={[
          {
            symbol: String.raw`X`,
            description: "Raw observation matrix with $n$ sample rows and $2$ feature columns.",
          },
          {
            symbol: String.raw`r`,
            description:
              "Sample Pearson correlation coefficient measuring linear association in $[-1, 1]$.",
          },
          {
            symbol: String.raw`s_{11}, s_{22}, s_{12}`,
            description: "Sample variances of $X_1$, $X_2$ and their sample covariance $s_{12}$.",
          },
        ]}
      />

      {/* Dataset Presets Picker */}
      <div className="rounded-lg border border-border bg-card p-4">
        <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
          Dataset Presets
        </label>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(
            [
              ["strong-positive", "Strong Positive (r > 0.9)"],
              ["strong-negative", "Strong Negative (r < -0.9)"],
              ["weak-correlation", "Weak Correlation (r ≈ 0.4)"],
              ["uncorrelated", "Uncorrelated (r ≈ 0)"],
              ["custom", "Custom Parameters"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => actions.setPreset(key)}
              className={`rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                preset === key
                  ? "border-interactive bg-interactive/15 text-foreground font-semibold"
                  : "border-border text-muted-foreground hover:border-interactive/60 hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Dataset Controls */}
      <div className="rounded-lg border border-border bg-card p-4 space-y-4">
        <div className="flex items-center justify-between">
          <label className="font-mono text-xs font-semibold uppercase tracking-wider text-interactive">
            Dataset Generator Parameters
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={actions.generateNew}
              className="flex items-center gap-1.5 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-interactive hover:text-white"
            >
              <RefreshCw className="h-3 w-3" /> Redraw Samples
            </button>
            <button
              type="button"
              onClick={actions.resetExperiment}
              className="flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>
        </div>

        {/* Sliders */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Sample Size (N):</span>
              <span className="font-mono font-semibold">{params.n} points</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              step="5"
              value={params.n}
              onChange={(e) => actions.updateParams({ n: Number(e.target.value) })}
              className="mt-1.5 w-full accent-interactive"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Target Correlation (r):</span>
              <span className="font-mono font-semibold">{params.correlation.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="-0.98"
              max="0.98"
              step="0.04"
              value={params.correlation}
              onChange={(e) => actions.updateParams({ correlation: Number(e.target.value) })}
              className="mt-1.5 w-full accent-interactive"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Spread X₁ (σ₁):</span>
              <span className="font-mono font-semibold">{params.spreadX.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.5"
              step="0.1"
              value={params.spreadX}
              onChange={(e) => actions.updateParams({ spreadX: Number(e.target.value) })}
              className="mt-1.5 w-full accent-interactive"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Spread X₂ (σ₂):</span>
              <span className="font-mono font-semibold">{params.spreadY.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.5"
              step="0.1"
              value={params.spreadY}
              onChange={(e) => actions.updateParams({ spreadY: Number(e.target.value) })}
              className="mt-1.5 w-full accent-interactive"
            />
          </div>
        </div>
      </div>

      {/* Observed Mathematical Statistics */}
      <div className="rounded-lg border border-border bg-pale/25 p-4 text-xs">
        <p className="font-mono font-semibold uppercase tracking-wider text-interactive">
          Empirical Sample Statistics
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono">
          <div className="rounded-md border border-border/60 bg-card p-2.5">
            <span className="text-muted-foreground block text-[10px]">Observations</span>
            <span className="text-base font-bold text-foreground">{pca.rawPoints.length}</span>
          </div>
          <div className="rounded-md border border-border/60 bg-card p-2.5">
            <span className="text-muted-foreground block text-[10px]">Sample Mean (μ)</span>
            <span className="text-sm font-semibold text-highlight">
              ({pca.mean.x.toFixed(2)}, {pca.mean.y.toFixed(2)})
            </span>
          </div>
          <div className="rounded-md border border-border/60 bg-card p-2.5">
            <span className="text-muted-foreground block text-[10px]">Sample Pearson r</span>
            <span className="text-base font-bold text-foreground">{correlation.toFixed(3)}</span>
          </div>
          <div className="rounded-md border border-border/60 bg-card p-2.5">
            <span className="text-muted-foreground block text-[10px]">Total Variance</span>
            <span className="text-base font-bold text-interactive">
              {pca.totalVariance.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-lg border-l-4 border-interactive bg-pale/25 p-4 text-xs leading-relaxed text-foreground/85">
        <p className="font-mono font-semibold uppercase tracking-wider text-interactive">
          Why This Matters &amp; Next Stage
        </p>
        <p className="mt-1.5">
          Notice the dataset is currently centered around{" "}
          <span className="font-mono font-semibold text-deep">
            μ = ({pca.mean.x.toFixed(2)}, {pca.mean.y.toFixed(2)})
          </span>{" "}
          rather than the origin (0, 0). In <strong>Stage 02 (Mean Centering)</strong>, we subtract{" "}
          μ from every point so PCA measures internal spread around the cloud center.
        </p>
      </div>
    </div>
  );
}
