import { describe, expect, it } from "vitest";
import { computePca, generateDataset, PRESET_CONFIGS } from "@/lib/pca-math";

describe("PCA Mathematical Engine (pca-math)", () => {
  it("generates deterministic dataset with correct size and mean centering", () => {
    const params = { ...PRESET_CONFIGS["strong-positive"], seed: 42 };
    const points = generateDataset(params);
    expect(points.length).toBe(params.n);

    const pca = computePca(points);
    expect(pca.rawPoints.length).toBe(params.n);
    expect(pca.centeredPoints.length).toBe(params.n);

    // Sum of centered coordinates should be ~0
    const sumCx = pca.centeredPoints.reduce((acc, p) => acc + p.x, 0);
    const sumCy = pca.centeredPoints.reduce((acc, p) => acc + p.y, 0);
    expect(Math.abs(sumCx)).toBeLessThan(1e-10);
    expect(Math.abs(sumCy)).toBeLessThan(1e-10);
  });

  it("calculates symmetric covariance matrix with Bessel's correction (n - 1)", () => {
    const points = [
      { id: 1, x: 2.5, y: 2.4 },
      { id: 2, x: 0.5, y: 0.7 },
      { id: 3, x: 2.2, y: 2.9 },
      { id: 4, x: 1.9, y: 2.2 },
      { id: 5, x: 3.1, y: 3.0 },
    ];
    const pca = computePca(points);

    expect(pca.covariance.denominator).toBe(4);
    // Symmetry: cov(X, Y) === cov(Y, X)
    expect(pca.covariance.matrix[0][1]).toBe(pca.covariance.matrix[1][0]);
    expect(pca.covariance.varX).toBeGreaterThan(0);
    expect(pca.covariance.varY).toBeGreaterThan(0);
  });

  it("produces strictly orthonormal eigenvectors: normalized and perpendicular", () => {
    const presets: Array<keyof typeof PRESET_CONFIGS> = [
      "strong-positive",
      "strong-negative",
      "weak-correlation",
      "uncorrelated",
    ];

    for (const preset of presets) {
      const points = generateDataset({ ...PRESET_CONFIGS[preset], seed: 123 });
      const pca = computePca(points);
      const [v1, v2] = pca.eigenvectors;

      // Norm of v1 and v2 is 1
      const norm1 = Math.hypot(v1.x, v1.y);
      const norm2 = Math.hypot(v2.x, v2.y);
      expect(norm1).toBeCloseTo(1.0, 6);
      expect(norm2).toBeCloseTo(1.0, 6);

      // Dot product v1 · v2 is 0
      const dot = v1.x * v2.x + v1.y * v2.y;
      expect(Math.abs(dot)).toBeLessThan(1e-6);
    }
  });

  it("satisfies the eigenvalue equation: Sigma * v = lambda * v", () => {
    const points = generateDataset({ ...PRESET_CONFIGS["strong-positive"], seed: 99 });
    const pca = computePca(points);
    const [[s11, s12], [, s22]] = pca.covariance.matrix;
    const [v1, v2] = pca.eigenvectors;
    const [l1, l2] = pca.eigenvalues;

    // Sigma * v1
    const sv1X = s11 * v1.x + s12 * v1.y;
    const sv1Y = s12 * v1.x + s22 * v1.y;
    expect(sv1X).toBeCloseTo(l1 * v1.x, 5);
    expect(sv1Y).toBeCloseTo(l1 * v1.y, 5);

    // Sigma * v2
    const sv2X = s11 * v2.x + s12 * v2.y;
    const sv2Y = s12 * v2.x + s22 * v2.y;
    expect(sv2X).toBeCloseTo(l2 * v2.x, 5);
    expect(sv2Y).toBeCloseTo(l2 * v2.y, 5);
  });

  it("preserves trace and total variance: lambda1 + lambda2 === varX + varY", () => {
    const points = generateDataset({ ...PRESET_CONFIGS["weak-correlation"], seed: 777 });
    const pca = computePca(points);
    const trace = pca.covariance.varX + pca.covariance.varY;
    const sumEig = pca.eigenvalues[0] + pca.eigenvalues[1];

    expect(sumEig).toBeCloseTo(trace, 6);
    expect(pca.explainedVarianceRatios[0] + pca.explainedVarianceRatios[1]).toBeCloseTo(1.0, 6);
  });

  it("perfectly reconstructs original points with 2 components (k=2 MSE === 0)", () => {
    const points = generateDataset({ ...PRESET_CONFIGS["strong-negative"], seed: 456 });
    const pca = computePca(points);

    expect(pca.reconstructionError2D).toBeLessThan(1e-12);

    for (let i = 0; i < points.length; i++) {
      const raw = points[i]!;
      const recon = pca.reconstructedPoints[i]!;
      expect(recon.recon2X).toBeCloseTo(raw.x, 6);
      expect(recon.recon2Y).toBeCloseTo(raw.y, 6);
    }
  });

  it("reconstructs with 1 component with MSE matching theoretical lambda2", () => {
    const points = generateDataset({ ...PRESET_CONFIGS["strong-positive"], seed: 321 });
    const pca = computePca(points);

    // Theoretical MSE for 1 component: ((n - 1) / n) * lambda2
    const n = points.length;
    const theoreticalMse = ((n - 1) / n) * pca.eigenvalues[1];

    expect(pca.reconstructionError1D).toBeCloseTo(theoreticalMse, 4);
    expect(pca.reconstructionError1D).toBeGreaterThan(0);
  });

  it("handles uncorrelated axis-aligned data correctly", () => {
    const uncorrelatedPoints = [
      { id: 1, x: -2, y: 0 },
      { id: 2, x: 2, y: 0 },
      { id: 3, x: 0, y: -1 },
      { id: 4, x: 0, y: 1 },
    ];
    const pca = computePca(uncorrelatedPoints);

    expect(pca.covariance.covXY).toBeCloseTo(0, 8);
    // Principal direction should be horizontal (along X)
    expect(Math.abs(pca.eigenvectors[0].x)).toBeCloseTo(1, 6);
    expect(Math.abs(pca.eigenvectors[0].y)).toBeCloseTo(0, 6);
  });
});
