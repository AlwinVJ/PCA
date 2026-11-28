import type { LessonContent } from "../types";

export const module05Lessons: Record<string, LessonContent> = {
  "principal-component": {
    slug: "principal-component",
    title: "Principal Component",
    introduction:
      "A principal component is a normalized linear combination of original features that defines a new coordinate axis maximizing variance while remaining orthogonal to all previously defined components.",
    objectives: [
      "Define principal component rigorously.",
      "Distinguish between principal component axes (eigenvectors) and scores (projected coordinates).",
      "Understand the linear combination formula: z_j = w_{1j}x_1 + ... + w_{pj}x_p.",
      "Recognize the independence property: Cov(Z_j, Z_m) = 0 for j \\neq m.",
    ],
    sections: [
      {
        title: "Formal Definition and Mathematical Expression",
        paragraphs: [
          "For a centered data vector $\\mathbf{x} \\in \\mathbb{R}^p$, the $j$-th principal component score $z_j$ is given by the inner product with the $j$-th unit eigenvector $\\mathbf{w}_j$:",
        ],
        equations: [
          {
            label: "Principal Component Score Equation",
            tex: String.raw`z_j = \mathbf{w}_j^\top \mathbf{x} = \sum_{m=1}^p w_{mj} x_m, \quad \text{subject to } \|\mathbf{w}_j\|_2 = 1`,
            caption: "w_{mj} represents the loading of feature m on principal component j.",
          },
        ],
      },
    ],
    takeaways: [
      "A principal component is a synthetic feature created as a linear combination of all original features.",
      "The coefficients w_{mj} are entries of the j-th eigenvector.",
      "Distinct principal components have zero sample covariance.",
    ],
  },

  eigenvector: {
    slug: "eigenvector",
    title: "Eigenvector",
    introduction:
      "An eigenvector of a square matrix is a non-zero vector that does not change its spatial direction when multiplied by the matrix, undergoing only scalar stretching or shrinking by its eigenvalue.",
    objectives: [
      "Define eigenvectors algebraically: \\Sigma w = \\lambda w.",
      "Understand the geometric meaning of direction invariance.",
      "Appreciate why eigenvectors of symmetric matrices are orthogonal.",
      "Recognize that PCA eigenvectors define the directions of the principal axes.",
    ],
    sections: [
      {
        title: "Mathematical Definition",
        paragraphs: [
          "A non-zero vector $\\mathbf{w} \\in \\mathbb{R}^p$ is an eigenvector of matrix $\\Sigma \\in \\mathbb{R}^{p \\times p}$ if there exists a scalar $\\lambda \\in \\mathbb{R}$ such that:",
        ],
        equations: [
          {
            label: "Eigenvector Condition",
            tex: String.raw`\Sigma \mathbf{w} = \lambda \mathbf{w}, \quad \mathbf{w} \neq \mathbf{0}`,
            caption:
              "Multiplying \\Sigma by \\mathbf{w} produces a vector collinear with \\mathbf{w}.",
          },
        ],
      },
    ],
    takeaways: [
      "Eigenvectors point in directions where the matrix transformation acts as pure scaling.",
      "In PCA, eigenvectors of the covariance matrix define the orientation of principal axes.",
      "Eigenvectors are typically normalized to unit length: ||w|| = 1.",
    ],
  },

  eigenvalue: {
    slug: "eigenvalue",
    title: "Eigenvalue",
    introduction:
      "An eigenvalue is the scalar factor by which an eigenvector is scaled during a linear transformation. In PCA, the eigenvalue directly equals the variance captured along its corresponding principal axis.",
    objectives: [
      "Define eigenvalues via the characteristic equation det(A - \\lambda I) = 0.",
      "Understand the identity: Var(Z_j) = \\lambda_j.",
      "Relate eigenvalues to the lengths of the principal ellipsoid axes.",
      "Verify non-negativity: \\lambda_j >= 0 for positive semi-definite covariance matrices.",
    ],
    sections: [
      {
        title: "Mathematical Expression and Variance Equivalence",
        paragraphs: [
          "Eigenvalues $\\lambda$ are roots of the characteristic polynomial $p(\\lambda) = \\det(\\Sigma - \\lambda I) = 0$.",
          "In PCA, projecting mean-centered data $X_c$ onto unit eigenvector $\\mathbf{w}_j$ yields scores $\\mathbf{z}_j = X_c \\mathbf{w}_j$. The sample variance of these scores is:",
        ],
        equations: [
          {
            label: "Variance Equivalence",
            tex: String.raw`\operatorname{Var}(\mathbf{z}_j) = \mathbf{w}_j^\top \Sigma \mathbf{w}_j = \mathbf{w}_j^\top (\lambda_j \mathbf{w}_j) = \lambda_j \|\mathbf{w}_j\|_2^2 = \lambda_j`,
            caption:
              "Each eigenvalue \\lambda_j exactly equals the empirical variance along principal component j.",
          },
        ],
      },
    ],
    takeaways: [
      "Eigenvalues quantify the magnitude of variance captured by each principal axis.",
      "They are non-negative real numbers for sample covariance matrices.",
      "Larger eigenvalues correspond to more informative principal components.",
    ],
  },

  variance: {
    slug: "variance",
    title: "Variance",
    introduction:
      "Variance measures the statistical dispersion of a dataset around its mean. In PCA, variance is treated as the quantitative surrogate for informational signal.",
    objectives: [
      "Define sample variance and Bessel's correction: s^2 = \\frac{1}{n-1} \\sum (x_i - \\bar{x})^2.",
      "Understand why PCA prioritizes directions of maximum variance.",
      "Differentiate between raw feature variance and projected component variance.",
      "Analyze the units of variance (squared original units).",
    ],
    sections: [
      {
        title: "Definition and Computation",
        paragraphs: [
          "For a feature vector $\\mathbf{x} \\in \\mathbb{R}^n$, sample variance is defined as:",
        ],
        equations: [
          {
            label: "Sample Variance",
            tex: String.raw`s^2 = \frac{1}{n-1} \sum_{i=1}^n (x_i - \bar{x})^2 = \frac{1}{n-1} \|\mathbf{x}_c\|_2^2`,
            caption: "Variance is the average squared Euclidean distance of samples from the mean.",
          },
        ],
      },
    ],
    takeaways: [
      "Variance quantifies sample spread and dispersion.",
      "PCA seeks directions that maximize the variance of projected coordinates.",
      "Units of variance are the square of original measurement units.",
    ],
  },

  covariance: {
    slug: "covariance",
    title: "Covariance",
    introduction:
      "Covariance measures the joint linear variability of two random variables. If variables tend to rise and fall together, their covariance is positive; if they move inversely, it is negative.",
    objectives: [
      "Define sample covariance: Cov(X, Y) = \\frac{1}{n-1} \\sum (x_i - \\bar{x})(y_i - \\bar{y}).",
      "Distinguish between covariance and correlation.",
      "Understand zero covariance as linear independence.",
      "Connect covariance to matrix inner products: \\frac{1}{n-1} x_c^T y_c.",
    ],
    sections: [
      {
        title: "Mathematical Expression",
        paragraphs: [
          "For two centered vectors $\\mathbf{x}_c, \\mathbf{y}_c \\in \\mathbb{R}^n$, sample covariance is:",
        ],
        equations: [
          {
            label: "Sample Covariance Formula",
            tex: String.raw`\operatorname{Cov}(X, Y) = \frac{1}{n-1} \mathbf{x}_c^\top \mathbf{y}_c = \frac{1}{n-1} \sum_{i=1}^n x_{ic} y_{ic}`,
            caption:
              "Covariance is the inner product of two mean-centered vectors divided by degrees of freedom n - 1.",
          },
        ],
      },
    ],
    takeaways: [
      "Covariance measures joint linear association between two variables.",
      "Unlike correlation, covariance is not bounded between -1 and +1 and depends on feature scale.",
      "PCA rotates axes to eliminate all pairwise covariances.",
    ],
  },

  "covariance-matrix": {
    slug: "covariance-matrix",
    title: "Covariance Matrix",
    introduction:
      "The covariance matrix organizes all pairwise variances and covariances of a multivariate dataset into a square, symmetric, positive semi-definite matrix.",
    objectives: [
      "Define \\Sigma = \\frac{1}{n-1} X_c^T X_c.",
      "Understand matrix shape p x p and symmetric structure.",
      "Recognize variances on the diagonal and covariances on the off-diagonals.",
      "Understand the spectral decomposition of the covariance matrix.",
    ],
    sections: [
      {
        title: "Matrix Structure and Compact Representation",
        paragraphs: [
          "For a dataset with $p$ features, the covariance matrix $\\Sigma \\in \\mathbb{R}^{p \\times p}$ is:",
        ],
        equations: [
          {
            label: "Covariance Matrix Formula",
            tex: String.raw`\Sigma = \frac{1}{n-1} X_c^\top X_c, \quad \Sigma = \Sigma^\top, \quad \mathbf{v}^\top \Sigma \mathbf{v} \ge 0`,
            caption: "\\Sigma is real, symmetric, and positive semi-definite.",
          },
        ],
      },
    ],
    takeaways: [
      "The covariance matrix captures all second-order linear statistical relationships.",
      "Its symmetry guarantees real eigenvalues and orthogonal eigenvectors.",
      "Diagonalization of \\Sigma is the central mechanical step of PCA.",
    ],
  },

  "explained-variance": {
    slug: "explained-variance",
    title: "Explained Variance",
    introduction:
      "Explained variance denotes the absolute amount of variance retained by a given principal component, equal to its eigenvalue.",
    objectives: [
      "Define explained variance as \\lambda_j.",
      "Verify conservation of total variance: sum of explained variances equals sum of feature variances.",
      "Compare explained variance across components.",
    ],
    sections: [
      {
        title: "Definition and Conservation",
        paragraphs: [
          "The explained variance of the $j$-th principal component is simply its eigenvalue $\\lambda_j$. The total explained variance across all $p$ components satisfies:",
          "$$\\sum_{j=1}^p \\lambda_j = \\operatorname{tr}(\\Sigma) = \\sum_{m=1}^p \\operatorname{Var}(X_m)$$",
        ],
      },
    ],
    takeaways: [
      "Explained variance equals the eigenvalue \\lambda_j.",
      "Total variance is conserved across the transformation.",
      "Components are ranked in descending order of explained variance.",
    ],
  },

  "explained-variance-ratio": {
    slug: "explained-variance-ratio",
    title: "Explained Variance Ratio",
    introduction:
      "Explained Variance Ratio (EVR) is the percentage of total variance accounted for by an individual principal component or a cumulative subset of components.",
    objectives: [
      "Calculate individual EVR: \\lambda_j / \\sum \\lambda_i.",
      "Calculate cumulative EVR: \\sum_{j=1}^k \\lambda_j / \\sum \\lambda_i.",
      "Use EVR to guide component selection decisions.",
    ],
    sections: [
      {
        title: "Formula and Properties",
        paragraphs: ["The individual Explained Variance Ratio for component $j$ is:"],
        equations: [
          {
            label: "Explained Variance Ratio Formula",
            tex: String.raw`\operatorname{EVR}_j = \frac{\lambda_j}{\sum_{i=1}^p \lambda_i} \in [0, 1], \quad \sum_{j=1}^p \operatorname{EVR}_j = 1`,
            caption: "EVR sums to exactly 1.0 (100%) across all p components.",
          },
        ],
      },
    ],
    takeaways: [
      "EVR normalizes eigenvalues by total variance to yield percentages.",
      "Cumulative EVR indicates total preserved information for k components.",
      "Common thresholds for cumulative EVR are 80%, 90%, and 95%.",
    ],
  },

  "dimensionality-reduction": {
    slug: "dimensionality-reduction",
    title: "Dimensionality Reduction",
    introduction:
      "Dimensionality reduction is the mathematical transformation of high-dimensional vectors into a lower-dimensional space while preserving essential structural information.",
    objectives: [
      "Contrast dimensionality reduction with raw feature dropping.",
      "Understand linear subspace mapping: R^p -> R^k where k < p.",
      "Analyze the benefits: visualization, noise reduction, storage, and speed.",
    ],
    sections: [
      {
        title: "Mathematical Mapping",
        paragraphs: [
          "Dimensionality reduction applies a projection operator $T: \\mathbb{R}^p \\to \\mathbb{R}^k$ ($k < p$) such that $\\mathbf{z} = T(\\mathbf{x})$. In PCA, this operator is linear: $\\mathbf{z} = W_k^\\top (\\mathbf{x} - \\boldsymbol{\\mu})$.",
        ],
      },
    ],
    takeaways: [
      "Dimensionality reduction maps data from \\mathbb{R}^p to \\mathbb{R}^k.",
      "PCA performs linear dimensionality reduction via orthogonal projection.",
      "It compresses representations while retaining maximal variance.",
    ],
  },

  projection: {
    slug: "projection",
    title: "Projection",
    introduction:
      "Projection is the linear geometric operation of mapping a vector onto a subspace by dropping a perpendicular line from the point onto the subspace.",
    objectives: [
      "Define orthogonal projection mathematically.",
      "Understand projection operators: P = W W^T.",
      "Calculate projection coordinates (scores) and reconstructed vectors.",
    ],
    sections: [
      {
        title: "Projection Operator",
        paragraphs: [
          "Projecting a centered vector $\\mathbf{x}_c \\in \\mathbb{R}^p$ onto a subspace spanned by orthonormal columns $W_k$ yields:",
        ],
        equations: [
          {
            label: "Orthogonal Projection Operator",
            tex: String.raw`\hat{\mathbf{x}}_c = P_k \mathbf{x}_c = (W_k W_k^\top) \mathbf{x}_c, \quad P_k = P_k^\top, \quad P_k^2 = P_k`,
            caption: "P_k is a symmetric idempotent projection matrix.",
          },
        ],
      },
    ],
    takeaways: [
      "Projection maps points orthogonally onto a lower-dimensional subspace.",
      "The projection operator P_k = W_k W_k^T is symmetric and idempotent.",
      "Orthogonal projection guarantees minimum Euclidean reconstruction error.",
    ],
  },

  orthogonality: {
    slug: "orthogonality",
    title: "Orthogonality",
    introduction:
      "Orthogonality means perpendicularity in vector spaces. Two vectors are orthogonal if their dot product is zero, ensuring that they share no overlapping linear information.",
    objectives: [
      "Define orthogonality: u^T v = 0.",
      "Understand why orthogonal components guarantee zero correlation.",
      "Connect orthogonality to the Spectral Theorem for symmetric matrices.",
    ],
    sections: [
      {
        title: "Mathematical Meaning in PCA",
        paragraphs: [
          "Principal direction vectors satisfy $\\mathbf{w}_i^\\top \\mathbf{w}_j = 0$ for all $i \\neq j$. This guarantees that the covariance matrix of the transformed scores $Z$ is strictly diagonal, eliminating all linear multicollinearity.",
        ],
      },
    ],
    takeaways: [
      "Orthogonal vectors have dot product zero: u^T v = 0.",
      "Orthogonality ensures principal components capture non-overlapping information.",
      "The transformed coordinate axes are mutually perpendicular.",
    ],
  },

  "feature-scaling": {
    slug: "feature-scaling",
    title: "Feature Scaling",
    introduction:
      "Feature scaling standardizes the ranges of independent variables. In PCA, scaling prevents variables with large arbitrary units from dominating the principal components.",
    objectives: [
      "Understand why PCA is sensitive to measurement scales.",
      "Apply Z-score standardization: (x - \\mu) / \\sigma.",
      "Differentiate between covariance-based and correlation-based PCA.",
    ],
    sections: [
      {
        title: "Standardization Requirement",
        paragraphs: [
          "Because PCA maximizes sample variance, measuring a feature in millimeters instead of meters multiplies its variance by $1{,}000^2 = 1{,}000{,}000$, causing it to dominate PC1 purely due to unit choice. Z-score scaling puts every variable on unit variance ($s^2 = 1$).",
        ],
      },
    ],
    takeaways: [
      "Feature scaling is mandatory whenever features have different physical units.",
      "Z-score scaling standardizes each feature to mean 0 and standard deviation 1.",
      "PCA on standardized features is equivalent to eigen-decomposing the correlation matrix.",
    ],
  },

  "mean-centering": {
    slug: "mean-centering",
    title: "Mean Centering",
    introduction:
      "Mean centering subtracts the average value of each feature from every observation, shifting the coordinate origin to the centroid of the data cloud.",
    objectives: [
      "Define mean centering: X_c = X - 1 \\mu^T.",
      "Understand why mean centering is required before computing X^T X.",
      "Observe that the first principal component must pass through the data centroid.",
    ],
    sections: [
      {
        title: "Why Centering is Essential",
        paragraphs: [
          "If data is not centered, the sample covariance matrix cannot be calculated as $\\frac{1}{n-1} X^\\top X$. Furthermore, the first principal component would point toward the overall mean rather than capturing the internal spread of the points.",
        ],
      },
    ],
    takeaways: [
      "Mean centering subtracts column means so that all features have mean zero.",
      "It ensures the first principal component aligns with maximal variance rather than the origin-to-centroid vector.",
      "Centering is automatically performed by Scikit-learn's PCA class.",
    ],
  },

  "singular-value-decomposition": {
    slug: "singular-value-decomposition",
    title: "Singular Value Decomposition (SVD)",
    introduction:
      "Singular Value Decomposition factorizes any real matrix into $X_c = U S V^\\top$. SVD is the primary computational engine used by numerical packages to perform PCA efficiently and stably.",
    objectives: [
      "Define SVD: X_c = U S V^T.",
      "Identify right singular vectors V as principal component directions W.",
      "Connect singular values s_j to eigenvalues: \\lambda_j = s_j^2 / (n - 1).",
      "Understand why SVD avoids computing X_c^T X_c directly.",
    ],
    sections: [
      {
        title: "The SVD Connection to PCA",
        paragraphs: ["For a mean-centered data matrix $X_c \\in \\mathbb{R}^{n \\times p}$:"],
        equations: [
          {
            label: "Singular Value Decomposition Formula",
            tex: String.raw`X_c = U S V^\top \implies \Sigma = \frac{1}{n-1} X_c^\top X_c = V \left( \frac{S^2}{n-1} \right) V^\top`,
            caption:
              "V contains the principal component eigenvectors, and the diagonal entries of S^2 / (n - 1) are the eigenvalues.",
          },
        ],
      },
    ],
    takeaways: [
      "SVD decomposes X_c directly into U S V^T without forming the covariance matrix.",
      "Right singular vectors V equal principal directions W.",
      "Singular values s_j satisfy \\lambda_j = s_j^2 / (n - 1).",
    ],
  },

  "reconstruction-error": {
    slug: "reconstruction-error",
    title: "Reconstruction Error",
    introduction:
      "Reconstruction error measures the discrepancy between original data points and their lower-dimensional approximations when projected back into the original feature space.",
    objectives: [
      "Define reconstruction error: ||x - \\hat{x}||^2.",
      "Relate reconstruction error to discarded eigenvalues.",
      "Understand why minimizing reconstruction error is equivalent to maximizing variance.",
    ],
    sections: [
      {
        title: "Mathematical Formulation",
        paragraphs: [
          "For an observation $\\mathbf{x}_i$, the reconstruction error is:",
          "$$\\mathbf{e}_i = \\mathbf{x}_{i,c} - \\hat{\\mathbf{x}}_{i,c} = (I - P_k) \\mathbf{x}_{i,c}$$",
          "The Mean Squared Reconstruction Error across the dataset equals the sum of the discarded eigenvalues: $\\text{MSRE} = \\sum_{j=k+1}^p \\lambda_j$.",
        ],
      },
    ],
    takeaways: [
      "Reconstruction error measures the Euclidean distance from original points to their subspace projections.",
      "The error vector is strictly orthogonal to the projection subspace.",
      "Average squared reconstruction error equals the sum of discarded eigenvalues.",
    ],
  },

  "information-loss": {
    slug: "information-loss",
    title: "Information Loss",
    introduction:
      "Information loss quantifies the proportion of total dataset variance that is discarded when truncating to $k$ principal components.",
    objectives: [
      "Calculate information loss: 1 - Cumulative EVR.",
      "Connect information loss to residual subspace dimensions.",
      "Evaluate the trade-off between compression and accuracy.",
    ],
    sections: [
      {
        title: "Formula and Quantification",
        paragraphs: [
          "Information loss is defined as:",
          "$$\\text{Loss} = 1 - \\operatorname{Cumulative\\_EVR}_k = \\frac{\\sum_{j=k+1}^p \\lambda_j}{\\sum_{i=1}^p \\lambda_i}$$",
          "When reducing from $p = 100$ features to $k = 10$ components with $\\text{Cumulative\\_EVR} = 0.92$, the information loss is exactly $8\\%$.",
        ],
      },
    ],
    takeaways: [
      "Information loss equals 1 minus the cumulative explained variance ratio.",
      "It measures the fraction of variance discarded in the trailing p - k components.",
      "A 90% cumulative EVR corresponds to a 10% information loss.",
    ],
  },

  "scree-plot": {
    slug: "scree-plot",
    title: "Scree Plot",
    introduction:
      "A scree plot is a diagnostic line chart plotting eigenvalues against component index, used in conjunction with the elbow method to determine the optimal number of components.",
    objectives: [
      "Construct a scree plot of eigenvalues and explained variance ratios.",
      "Identify the elbow point where eigenvalue magnitude levels off.",
      "Distinguish between dominant signal components and the flat noise scree.",
    ],
    sections: [
      {
        title: "Visual Interpretation and the Elbow Method",
        paragraphs: [
          "Coined by Raymond Cattell in 1966 after the geological rubble ('scree') at the base of a cliff, a scree plot graphs $\\lambda_j$ on the y-axis against $j \\in \\{1, 2, \\dots, p\\}$ on the x-axis.",
          "The steep initial drop corresponds to meaningful structured signal. The point where the curve bends into a gentle horizontal slope is the 'elbow'. Components beyond the elbow capture predominantly isotropic noise and should be discarded.",
        ],
      },
    ],
    takeaways: [
      "A scree plot graphs eigenvalues in descending order against component index.",
      "The elbow indicates the transition point from structured signal to random noise.",
      "Components preceding the elbow should be retained.",
    ],
  },
};
