/**
 * Rigorous PCA Mathematical Engine
 *
 * Implements exact analytical and numerical PCA routines for 2D educational datasets:
 * - Deterministic / seeded bivariate normal generation with target covariance
 * - Mean calculation and sample mean-centering
 * - Unbiased sample covariance matrix (using n - 1 denominator)
 * - Closed-form analytical symmetric eigen-decomposition (characteristic equation)
 * - Orthonormal eigenvector calculation with deterministic sign convention
 * - Subspace projection (1D and 2D)
 * - Data reconstruction and Frobenius reconstruction MSE error
 */

export interface Point2D {
  id: number;
  x: number;
  y: number;
}

export type DatasetPreset =
  "strong-positive" | "strong-negative" | "weak-correlation" | "uncorrelated" | "custom";

export interface DatasetParams {
  n: number;
  correlation: number;
  spreadX: number;
  spreadY: number;
  noise: number;
  meanX: number;
  meanY: number;
  seed: number;
}

export interface Vector2D {
  x: number;
  y: number;
}

export interface ProjectedPoint {
  id: number;
  rawX: number;
  rawY: number;
  centeredX: number;
  centeredY: number;
  score1: number;
  score2: number;
  proj1X: number;
  proj1Y: number;
  proj2X: number;
  proj2Y: number;
}

export interface ReconstructedPoint {
  id: number;
  rawX: number;
  rawY: number;
  recon1X: number;
  recon1Y: number;
  recon2X: number;
  recon2Y: number;
  error1: number; // Euclidean distance to recon1
  error2: number; // Euclidean distance to recon2
}

export interface PcaResults {
  rawPoints: Point2D[];
  mean: Vector2D;
  centeredPoints: Point2D[];
  covariance: {
    varX: number;
    varY: number;
    covXY: number;
    matrix: [[number, number], [number, number]];
    denominator: number;
  };
  eigenvalues: [number, number];
  eigenvectors: [Vector2D, Vector2D];
  orthogonalityDot: number;
  totalVariance: number;
  explainedVarianceRatios: [number, number];
  cumulativeVariance: [number, number];
  projectedPoints: ProjectedPoint[];
  reconstructedPoints: ReconstructedPoint[];
  reconstructionError1D: number; // MSE for k=1
  reconstructionError2D: number; // MSE for k=2
}

export const PRESET_CONFIGS: Record<DatasetPreset, Omit<DatasetParams, "seed">> = {
  "strong-positive": {
    n: 45,
    correlation: 0.92,
    spreadX: 2.2,
    spreadY: 1.8,
    noise: 0.15,
    meanX: 4.0,
    meanY: 4.5,
  },
  "strong-negative": {
    n: 45,
    correlation: -0.9,
    spreadX: 2.4,
    spreadY: 2.0,
    noise: 0.15,
    meanX: 5.0,
    meanY: 3.5,
  },
  "weak-correlation": {
    n: 45,
    correlation: 0.38,
    spreadX: 2.0,
    spreadY: 1.5,
    noise: 0.3,
    meanX: 3.5,
    meanY: 4.0,
  },
  uncorrelated: {
    n: 45,
    correlation: 0.02,
    spreadX: 1.9,
    spreadY: 1.9,
    noise: 0.25,
    meanX: 4.0,
    meanY: 4.0,
  },
  custom: {
    n: 45,
    correlation: 0.75,
    spreadX: 2.0,
    spreadY: 1.6,
    noise: 0.2,
    meanX: 4.0,
    meanY: 4.0,
  },
};

/**
 * Seeded pseudo-random number generator (Mulberry32)
 */
function createRng(seed: number) {
  let s = Math.floor(seed) >>> 0;
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Box-Muller transform for standard normal random variables
 */
function gaussianPair(rng: () => number): [number, number] {
  let u1 = rng();
  const u2 = rng();
  while (u1 <= 1e-15) u1 = rng();
  const r = Math.sqrt(-2.0 * Math.log(u1));
  const theta = 2.0 * Math.PI * u2;
  return [r * Math.cos(theta), r * Math.sin(theta)];
}

/**
 * Generates a synthetic 2D bivariate normal dataset matching desired parameters.
 */
export function generateDataset(params: DatasetParams): Point2D[] {
  const rng = createRng(params.seed);
  const n = Math.max(10, Math.min(200, Math.round(params.n)));
  const r = Math.max(-0.99, Math.min(0.99, params.correlation));
  const sx = Math.max(0.1, params.spreadX);
  const sy = Math.max(0.1, params.spreadY);
  const noise = Math.max(0, params.noise);

  // Cholesky factor of target correlation matrix [1, r; r, 1]
  // L = [1, 0; r, sqrt(1 - r^2)]
  const l21 = r;
  const l22 = Math.sqrt(Math.max(0, 1.0 - r * r));

  const points: Point2D[] = [];
  for (let i = 0; i < n; i++) {
    const [z1, z2] = gaussianPair(rng);
    const [noise1, noise2] = gaussianPair(rng);

    const xStd = z1 + noise1 * noise;
    const yStd = l21 * z1 + l22 * z2 + noise2 * noise;

    const x = params.meanX + xStd * sx;
    const y = params.meanY + yStd * sy;

    points.push({
      id: i + 1,
      x: Number(x.toFixed(4)),
      y: Number(y.toFixed(4)),
    });
  }

  return points;
}

/**
 * Calculates complete PCA results from a set of 2D data points.
 */
export function computePca(points: Point2D[]): PcaResults {
  const n = points.length;
  if (n < 2) {
    throw new Error("PCA requires at least 2 observations.");
  }

  // 1. Mean calculation
  let sumX = 0;
  let sumY = 0;
  for (let i = 0; i < n; i++) {
    sumX += points[i]!.x;
    sumY += points[i]!.y;
  }
  const meanX = sumX / n;
  const meanY = sumY / n;
  const mean: Vector2D = { x: meanX, y: meanY };

  // 2. Mean centering
  const centeredPoints: Point2D[] = points.map((p) => ({
    id: p.id,
    x: p.x - meanX,
    y: p.y - meanY,
  }));

  // 3. Sample Covariance Matrix (denominator = n - 1)
  let s11 = 0;
  let s22 = 0;
  let s12 = 0;
  for (let i = 0; i < n; i++) {
    const cx = centeredPoints[i]!.x;
    const cy = centeredPoints[i]!.y;
    s11 += cx * cx;
    s22 += cy * cy;
    s12 += cx * cy;
  }
  const denom = n - 1;
  s11 /= denom;
  s22 /= denom;
  s12 /= denom;

  // 4. Closed-form Eigenvalues of symmetric 2x2 matrix
  // Characteristic equation: det([s11 - λ, s12; s12, s22 - λ]) = 0
  // λ^2 - (s11 + s22)λ + (s11*s22 - s12^2) = 0
  const trace = s11 + s22;
  const halfDiff = (s11 - s22) / 2.0;
  const disc = Math.sqrt(Math.max(0, halfDiff * halfDiff + s12 * s12));

  let lambda1 = trace / 2.0 + disc;
  let lambda2 = trace / 2.0 - disc;

  // Numerical safeguard: eigenvalues of covariance matrix cannot be negative
  lambda1 = Math.max(0, lambda1);
  lambda2 = Math.max(0, lambda2);

  // 5. Orthonormal Eigenvectors
  let v1: Vector2D;

  if (Math.abs(s12) > 1e-10) {
    // Solve (Sigma - lambda1 * I) v1 = 0
    // [s11 - lambda1] v1x + s12 v1y = 0  => v1 proportional to [s12, lambda1 - s11]
    const vx = s12;
    const vy = lambda1 - s11;
    const norm = Math.hypot(vx, vy);
    v1 = { x: vx / norm, y: vy / norm };
  } else {
    // Already diagonal: standard basis vectors
    if (s11 >= s22) {
      v1 = { x: 1, y: 0 };
    } else {
      v1 = { x: 0, y: 1 };
    }
  }

  // Deterministic sign convention: make the primary component coordinate positive
  if (Math.abs(v1.x) >= Math.abs(v1.y)) {
    if (v1.x < 0) {
      v1 = { x: -v1.x, y: -v1.y };
    }
  } else {
    if (v1.y < 0) {
      v1 = { x: -v1.x, y: -v1.y };
    }
  }

  // Second eigenvector is orthogonal: [-v1.y, v1.x]
  const v2: Vector2D = { x: -v1.y, y: v1.x };

  // Orthogonality check: v1 · v2
  const orthogonalityDot = v1.x * v2.x + v1.y * v2.y;

  // 6. Variance analysis
  const totalVariance = Math.max(1e-12, lambda1 + lambda2);
  const evr1 = lambda1 / totalVariance;
  const evr2 = lambda2 / totalVariance;

  // 7. Projections and Reconstructions
  const projectedPoints: ProjectedPoint[] = [];
  const reconstructedPoints: ReconstructedPoint[] = [];

  let sumSqErr1 = 0;
  let sumSqErr2 = 0;

  for (let i = 0; i < n; i++) {
    const rawP = points[i]!;
    const cP = centeredPoints[i]!;

    // Scores (coordinates along principal axes): z = x_c · v
    const score1 = cP.x * v1.x + cP.y * v1.y;
    const score2 = cP.x * v2.x + cP.y * v2.y;

    // Projected position in 2D centered space
    const proj1CenterX = score1 * v1.x;
    const proj1CenterY = score1 * v1.y;

    const proj2CenterX = score2 * v2.x;
    const proj2CenterY = score2 * v2.y;

    projectedPoints.push({
      id: rawP.id,
      rawX: rawP.x,
      rawY: rawP.y,
      centeredX: cP.x,
      centeredY: cP.y,
      score1,
      score2,
      proj1X: proj1CenterX + meanX,
      proj1Y: proj1CenterY + meanY,
      proj2X: proj2CenterX + meanX,
      proj2Y: proj2CenterY + meanY,
    });

    // Reconstructed points in original coordinates
    // k = 1: x_tilde = score1 * v1 + mu
    const recon1X = proj1CenterX + meanX;
    const recon1Y = proj1CenterY + meanY;

    // k = 2: x_tilde = score1 * v1 + score2 * v2 + mu (exact recovery)
    const recon2X = proj1CenterX + proj2CenterX + meanX;
    const recon2Y = proj1CenterY + proj2CenterY + meanY;

    const diff1X = rawP.x - recon1X;
    const diff1Y = rawP.y - recon1Y;
    const err1Sq = diff1X * diff1X + diff1Y * diff1Y;
    sumSqErr1 += err1Sq;

    const diff2X = rawP.x - recon2X;
    const diff2Y = rawP.y - recon2Y;
    const err2Sq = diff2X * diff2X + diff2Y * diff2Y;
    sumSqErr2 += err2Sq;

    reconstructedPoints.push({
      id: rawP.id,
      rawX: rawP.x,
      rawY: rawP.y,
      recon1X,
      recon1Y,
      recon2X,
      recon2Y,
      error1: Math.sqrt(err1Sq),
      error2: Math.sqrt(err2Sq),
    });
  }

  const mse1 = sumSqErr1 / n;
  const mse2 = sumSqErr2 / n;

  return {
    rawPoints: points,
    mean,
    centeredPoints,
    covariance: {
      varX: s11,
      varY: s22,
      covXY: s12,
      matrix: [
        [s11, s12],
        [s12, s22],
      ],
      denominator: denom,
    },
    eigenvalues: [lambda1, lambda2],
    eigenvectors: [v1, v2],
    orthogonalityDot,
    totalVariance,
    explainedVarianceRatios: [evr1, evr2],
    cumulativeVariance: [evr1, 1.0],
    projectedPoints,
    reconstructedPoints,
    reconstructionError1D: mse1,
    reconstructionError2D: mse2,
  };
}
