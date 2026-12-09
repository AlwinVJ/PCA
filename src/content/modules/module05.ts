import type { LessonContent } from "../types";

export const module05Lessons: Record<string, LessonContent> = {
  "principal-component": {
    slug: "principal-component",
    title: "Principal Component",
    introduction:
      "A principal component is a normalized linear combination of original features that defines a new coordinate axis maximizing variance while remaining orthogonal to all previously defined components.",
    objectives: [
      "Define principal component directions, loadings, and scores accurately.",
      "Distinguish between principal component directions ($V$), loadings ($L$), and scores ($T = X_c V$).",
      "Understand the linear combination formula: $z_j = v_{1j}x_1 + \\dots + v_{pj}x_p$.",
      "Recognize that principal component scores are uncorrelated ($\\operatorname{Cov}(Z_j, Z_m) = 0$), which implies statistical independence only under joint Gaussianity.",
    ],
    sections: [
      {
        title: "Principal Directions, Loadings, and Scores",
        paragraphs: [
          "In PCA terminology, three closely related objects must be kept distinct:",
          "• **Eigenvectors / Principal Directions ($V$)**: Unit-length column vectors $\\mathbf{v}_j \\in \\mathbb{R}^p$ ($\\|\\mathbf{v}_j\\|_2 = 1$) specifying the orthogonal projection axes.",
          "• **Loadings ($L = V \\Lambda^{1/2}$)**: Measure how strongly each original feature contributes to each component. On standardized data, $l_{mj} = \\sqrt{\\lambda_j}\\,v_{mj}$ is the correlation between feature $m$ and component $j$.",
          "• **Scores ($T = X_c V$)**: The projected coordinates of observations in the principal component space:",
        ],
        equations: [
          {
            label: "Principal Component Scores Equation",
            tex: String.raw`T = X_c V, \quad t_{ij} = \mathbf{v}_j^\top \mathbf{x}_{i,c} = \sum_{m=1}^p v_{mj} x_{im,c}`,
            where: [
              {
                symbol: String.raw`X_c`,
                description: "Mean-centered data matrix of shape $n \\times p$.",
              },
              {
                symbol: String.raw`V`,
                description:
                  "Matrix of selected orthonormal principal component directions (columns $\\mathbf{v}_j$) of shape $p \\times k$.",
              },
              {
                symbol: String.raw`T`,
                description:
                  "Transformed score matrix containing the projected observation coordinates of shape $n \\times k$.",
              },
            ],
          },
        ],
      },
    ],
    takeaways: [
      "Eigenvectors ($\\mathbf{v}_j$) are unit direction axes; loadings ($\\sqrt{\\lambda_j}\\mathbf{v}_j$) quantify feature contributions; scores ($T = X_c V$) are observation coordinates.",
      "Distinct principal component scores have zero sample covariance ($\\operatorname{Cov}(T_j, T_m) = 0$).",
      "Zero covariance means uncorrelatedness, not general statistical independence (unless jointly Gaussian).",
    ],
  },

  eigenvector: {
    slug: "eigenvector",
    title: "Eigenvector",
    introduction:
      "An eigenvector of a square matrix is a non-zero vector that does not change its spatial direction when multiplied by the matrix, undergoing only scalar stretching or shrinking by its eigenvalue.",
    objectives: [
      "Define eigenvectors algebraically: $\\Sigma \\mathbf{w} = \\lambda \\mathbf{w}$.",
      "Understand eigenvector uniqueness for distinct vs repeated eigenvalues.",
      "Appreciate why eigenvectors of symmetric matrices are orthogonal.",
      "Recognize that PCA eigenvectors define the directions of the principal axes.",
    ],
    sections: [
      {
        title: "Mathematical Definition",
        paragraphs: [
          "A non-zero vector $\\mathbf{w} \\in \\mathbb{R}^p$ is an eigenvector of matrix $\\Sigma \\in \\mathbb{R}^{p \\times p}$ if there exists a scalar $\\lambda \\in \\mathbb{R}$ such that:",
          "When eigenvalues are distinct, each unit eigenvector direction is unique up to sign ($\\pm \\mathbf{w}$). When eigenvalues repeat, individual eigenvectors within the shared eigenspace are non-unique even though the eigenspace itself is unique.",
        ],
        equations: [
          {
            label: "Eigenvector Condition",
            tex: String.raw`\Sigma \mathbf{w} = \lambda \mathbf{w}, \quad \mathbf{w} \neq \mathbf{0}`,
            caption:
              "Multiplying $\\Sigma$ by $\\mathbf{w}$ produces a vector collinear with $\\mathbf{w}$.",
          },
        ],
      },
    ],
    takeaways: [
      "Eigenvectors point in directions where the matrix transformation acts as pure scaling.",
      "In PCA, eigenvectors of the covariance matrix define the orientation of principal axes.",
      "Distinct eigenvalues yield unit eigenvectors unique up to sign; repeated eigenvalues span a unique eigenspace.",
    ],
  },

  eigenvalue: {
    slug: "eigenvalue",
    title: "Eigenvalue",
    introduction:
      "An eigenvalue is the scalar factor by which an eigenvector is scaled during a linear transformation. In PCA, the eigenvalue directly equals the variance captured along its corresponding principal axis.",
    objectives: [
      "Define eigenvalues via the characteristic equation $\\det(A - \\lambda I) = 0$.",
      "Understand the identity: $\\operatorname{Var}(Z_j) = \\lambda_j$.",
      "Relate eigenvalues to the lengths of the principal ellipsoid axes.",
      "Verify non-negativity: $\\lambda_j \\ge 0$ for positive semi-definite covariance matrices.",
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
              "Each eigenvalue $\\lambda_j$ exactly equals the empirical variance along principal component $j$.",
          },
        ],
      },
    ],
    takeaways: [
      "Eigenvalues quantify the magnitude of variance captured by each principal axis.",
      "They are non-negative real numbers for sample covariance matrices.",
      "Larger eigenvalues correspond to higher-variance principal components (though not always higher predictive power).",
    ],
  },

  variance: {
    slug: "variance",
    title: "Variance",
    introduction:
      "Variance measures the statistical dispersion of a dataset around its mean. In PCA, variance is used as an unsupervised quantitative measure of geometric spread.",
    objectives: [
      "Define sample variance and Bessel's correction: $s^2 = \\frac{1}{n-1} \\sum_{i=1}^n (x_i - \\bar{x})^2$.",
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
            caption:
              "Variance is the sample-degree-adjusted sum of squared deviations from the mean.",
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
      "Covariance measures the joint linear variability of two random variables: $\\operatorname{Cov}(X, Y) = \\mathbb{E}[(X - \\mathbb{E}[X])(Y - \\mathbb{E}[Y])]$.",
    objectives: [
      "Define population and sample covariance: $\\operatorname{Cov}(X, Y) = \\frac{1}{n-1} \\sum (x_i - \\bar{x})(y_i - \\bar{y})$.",
      "Distinguish between covariance and correlation.",
      "Understand that zero covariance means linear uncorrelatedness, not general statistical independence.",
      "Connect covariance to matrix inner products: $\\frac{1}{n-1} \\mathbf{x}_c^\\top \\mathbf{y}_c$.",
    ],
    sections: [
      {
        title: "Mathematical Expression",
        paragraphs: [
          "For two centered sample vectors $\\mathbf{x}_c, \\mathbf{y}_c \\in \\mathbb{R}^n$, sample covariance is:",
          "While $\\operatorname{Cov}(X, Y) = 0$ indicates uncorrelated variables, it does **not** generally imply statistical independence unless $(X, Y)$ are jointly Gaussian.",
        ],
        equations: [
          {
            label: "Sample Covariance Formula",
            tex: String.raw`\operatorname{Cov}(X, Y) = \frac{1}{n-1} \mathbf{x}_c^\top \mathbf{y}_c = \frac{1}{n-1} \sum_{i=1}^n x_{ic} y_{ic}`,
            caption:
              "Covariance is the inner product of two mean-centered vectors divided by degrees of freedom $n - 1$.",
          },
        ],
      },
    ],
    takeaways: [
      "Covariance measures joint linear association between two variables.",
      "Zero covariance implies linear uncorrelatedness, not statistical independence in general.",
      "PCA rotates axes to make pairwise sample covariances between component scores equal to zero.",
    ],
  },

  "covariance-matrix": {
    slug: "covariance-matrix",
    title: "Covariance Matrix",
    introduction:
      "The covariance matrix organizes all pairwise variances and covariances of a multivariate dataset into a square, symmetric, positive semi-definite matrix.",
    objectives: [
      "Define $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$.",
      "Understand matrix shape $p \\times p$ and symmetric structure.",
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
            caption: "$\\Sigma$ is real, symmetric, and positive semi-definite.",
          },
        ],
      },
    ],
    takeaways: [
      "The covariance matrix captures all second-order linear statistical relationships.",
      "Its symmetry guarantees real eigenvalues and orthogonal eigenvectors.",
      "Diagonalization of $\\Sigma$ is the central mechanical step of PCA.",
    ],
  },

  "explained-variance": {
    slug: "explained-variance",
    title: "Explained Variance",
    introduction:
      "Explained variance denotes the absolute amount of variance retained by a given principal component, equal to its eigenvalue.",
    objectives: [
      "Define explained variance as $\\lambda_j$.",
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
      "Explained variance equals the eigenvalue $\\lambda_j$.",
      "Total variance is conserved across the orthogonal transformation.",
      "Components are ranked in descending order of explained variance.",
    ],
  },

  "explained-variance-ratio": {
    slug: "explained-variance-ratio",
    title: "Explained Variance Ratio",
    introduction:
      "Explained Variance Ratio (EVR) is the fraction of total variance accounted for by an individual principal component or a cumulative subset of components.",
    objectives: [
      "Calculate individual EVR: $\\operatorname{EVR}_i = \\lambda_i / \\sum_j \\lambda_j$.",
      "Calculate cumulative EVR: $\\operatorname{Cumulative\\ EVR}(k) = \\sum_{i=1}^k \\operatorname{EVR}_i$.",
      "Use EVR alongside reconstruction error to guide component selection decisions.",
    ],
    sections: [
      {
        title: "Formula and Properties",
        paragraphs: [
          "The individual Explained Variance Ratio $\\operatorname{EVR}_i$ and Cumulative Explained Variance Ratio $\\operatorname{Cumulative\\ EVR}(k)$ satisfy:",
        ],
        equations: [
          {
            label: "Explained Variance Ratio Formula",
            tex: String.raw`\operatorname{EVR}_i = \frac{\lambda_i}{\sum_{j=1}^p \lambda_j} \in [0, 1], \quad \operatorname{Cumulative\ EVR}(k) = \sum_{i=1}^k \operatorname{EVR}_i`,
            caption: "$\\operatorname{EVR}_i$ sums to $1.0$ ($100\\%$) across all $p$ components.",
          },
        ],
      },
    ],
    takeaways: [
      "EVR normalizes eigenvalues by total variance to yield dimensionless fractions.",
      "Cumulative EVR sums individual ratios to measure total preserved variance for $k$ components.",
      "Unlike reconstruction error ($\\|X_c - \\hat{X}_c\\|_F^2$), EVR is unitless and invariant to global rescaling.",
    ],
  },

  "dimensionality-reduction": {
    slug: "dimensionality-reduction",
    title: "Dimensionality Reduction",
    introduction:
      "Dimensionality reduction is the mathematical transformation of high-dimensional vectors into a lower-dimensional space while preserving essential structural information.",
    objectives: [
      "Contrast dimensionality reduction with raw feature dropping.",
      "Understand linear subspace mapping: $\\mathbb{R}^p \\to \\mathbb{R}^k$ where $k < p$.",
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
      "Dimensionality reduction maps data from $\\mathbb{R}^p$ to $\\mathbb{R}^k$.",
      "PCA performs linear dimensionality reduction via orthogonal projection.",
      "It compresses representations while maximizing retained variance.",
    ],
  },

  projection: {
    slug: "projection",
    title: "Projection",
    introduction:
      "Projection is the linear geometric operation of mapping a vector onto a subspace by dropping a perpendicular line from the point onto the subspace.",
    objectives: [
      "Define orthogonal projection mathematically.",
      "Understand projection operators: $P_k = W_k W_k^\\top$.",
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
            caption: "$P_k$ is a symmetric idempotent projection matrix.",
          },
        ],
      },
    ],
    takeaways: [
      "Projection maps points orthogonally onto a lower-dimensional subspace.",
      "The projection operator $P_k = W_k W_k^\\top$ is symmetric and idempotent.",
      "Orthogonal projection guarantees minimum Euclidean reconstruction error.",
    ],
  },

  orthogonality: {
    slug: "orthogonality",
    title: "Orthogonality",
    introduction:
      "Orthogonality means perpendicularity in vector spaces. Two vectors are orthogonal if their dot product is zero, ensuring that principal axes define perpendicular coordinate directions.",
    objectives: [
      "Define orthogonality: $\\mathbf{u}^\\top \\mathbf{v} = 0$.",
      "Understand why orthogonal components guarantee zero linear correlation.",
      "Connect orthogonality to the Spectral Theorem for symmetric matrices.",
    ],
    sections: [
      {
        title: "Mathematical Meaning in PCA",
        paragraphs: [
          "Principal direction vectors satisfy $\\mathbf{w}_i^\\top \\mathbf{w}_j = 0$ for all $i \\neq j$. This guarantees that the covariance matrix of the transformed scores $Z$ is strictly diagonal ($\\operatorname{Cov}(Z_i, Z_j) = 0$).",
        ],
      },
    ],
    takeaways: [
      "Orthogonal vectors have dot product zero: $\\mathbf{u}^\\top \\mathbf{v} = 0$.",
      "Orthogonality ensures principal component scores are linearly uncorrelated.",
      "The transformed coordinate axes are mutually perpendicular.",
    ],
  },

  "feature-scaling": {
    slug: "feature-scaling",
    title: "Feature Scaling",
    introduction:
      "Feature scaling standardizes the ranges of independent variables. In PCA, Z-score scaling prevents variables with arbitrary large measurement units from dominating the principal components.",
    objectives: [
      "Understand why PCA is sensitive to measurement scales.",
      "Apply Z-score standardization: $z = (x - \\mu) / \\sigma$.",
      "Differentiate between covariance-based (mean-centered) and correlation-based (standardized) PCA.",
    ],
    sections: [
      {
        title: "Standardization Requirement",
        paragraphs: [
          "Because covariance-based PCA maximizes raw sample variance, measuring a feature in millimeters instead of meters multiplies its variance by $1{,}000^2 = 1{,}000{,}000$. Z-score scaling converts each variable to unit variance ($s^2 = 1$). When all features share identical meaningful units, mean centering alone preserves relative physical scales.",
        ],
      },
    ],
    takeaways: [
      "Feature scaling is essential whenever features have different physical units.",
      "Z-score scaling standardizes each feature to mean $0$ and standard deviation $1$.",
      "PCA on standardized features decomposes the correlation matrix; mean-centered PCA decomposes the covariance matrix.",
    ],
  },

  "mean-centering": {
    slug: "mean-centering",
    title: "Mean Centering",
    introduction:
      "Mean centering subtracts the average value of each feature from every observation, shifting the coordinate origin to the centroid of the data cloud.",
    objectives: [
      "Define mean centering: $X_c = X - \\mathbf{1}_n \\boldsymbol{\\mu}^\\top$.",
      "Understand why mean centering is required before computing $\\frac{1}{n-1}X_c^\\top X_c$.",
      "Observe that the first principal component must pass through the data centroid.",
    ],
    sections: [
      {
        title: "Why Centering is Essential",
        paragraphs: [
          "If data is not centered, the sample covariance matrix cannot be written as $\\frac{1}{n-1} X^\\top X$. Furthermore, the first principal component would point from the origin toward the overall mean rather than capturing internal spread around the centroid.",
        ],
      },
    ],
    takeaways: [
      "Mean centering subtracts column means so that all features have mean zero.",
      "It ensures the first principal component aligns with maximal variance rather than the origin-to-centroid vector.",
      "Centering is automatically performed internally by `sklearn.decomposition.PCA`.",
    ],
  },

  "singular-value-decomposition": {
    slug: "singular-value-decomposition",
    title: "Singular Value Decomposition (SVD)",
    introduction:
      "Singular Value Decomposition factorizes the mean-centered data matrix directly as $X_{\\text{centered}} = U \\Sigma_{\\text{svd}} V^\\top$. It is the standard numerical method used by modern libraries to compute PCA.",
    objectives: [
      "Define SVD: $X_{\\text{centered}} = U \\Sigma_{\\text{svd}} V^\\top$.",
      "Identify right singular vectors $V$ as principal component directions.",
      "Connect singular values $\\sigma_i$ to eigenvalues: $\\lambda_i = \\sigma_i^2 / (n - 1)$.",
      "Understand why SVD outperforms explicit covariance eigendecomposition numerically.",
    ],
    sections: [
      {
        title: "SVD Factors & Covariance Equivalence",
        paragraphs: [
          "For a mean-centered data matrix $X_{\\text{centered}} \\in \\mathbb{R}^{n \\times p}$, decomposing $X_{\\text{centered}} = U \\Sigma_{\\text{svd}} V^\\top$ yields sample covariance $\\Sigma = V \\left(\\frac{\\Sigma_{\\text{svd}}^2}{n-1}\\right) V^\\top$:",
        ],
        equations: [
          {
            label: "Singular Value Decomposition Formula",
            tex: String.raw`X_{\text{centered}} = U \Sigma_{\text{svd}} V^\top \implies \lambda_i = \frac{\sigma_i^2}{n - 1}`,
            where: [
              {
                symbol: String.raw`U`,
                description: "Left singular vectors ($n \\times n$ orthogonal matrix).",
              },
              {
                symbol: String.raw`\Sigma_{\text{svd}}`,
                description: "Diagonal matrix of singular values $\\sigma_i \\ge 0$.",
              },
              {
                symbol: String.raw`V`,
                description:
                  "Right singular vectors ($p \\times p$ orthogonal matrix equal to PCA eigenvectors).",
              },
            ],
          },
        ],
        tables: [
          {
            headers: ["Approach", "Description"],
            rows: [
              [
                "Covariance Eigendecomposition",
                "Explicitly forms and decomposes the $p \\times p$ covariance matrix $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$.",
              ],
              [
                "SVD",
                "Directly decomposes the centered data matrix $X_c = U \\Sigma_{\\text{svd}} V^\\top$ with superior numerical conditioning.",
              ],
            ],
          },
        ],
      },
    ],
    takeaways: [
      "SVD decomposes $X_{\\text{centered}} = U \\Sigma_{\\text{svd}} V^\\top$ without squaring the condition number.",
      "Right singular vectors $V$ match principal directions, and left singular vectors $U$ give normalized scores.",
      "Sample covariance eigenvalues relate to singular values via $\\lambda_i = \\sigma_i^2 / (n - 1)$.",
    ],
  },

  "reconstruction-error": {
    slug: "reconstruction-error",
    title: "Reconstruction Error",
    introduction:
      "Reconstruction error quantifies the squared Frobenius distance $\\|X_c - \\hat{X}_c\\|_F^2$ between centered original data and its $k$-component approximation.",
    objectives: [
      "Define total squared Frobenius reconstruction error: $\\|X_c - \\hat{X}_c\\|_F^2$.",
      "Relate reconstruction error to discarded eigenvalues: $(n-1)\\sum_{j=k+1}^p \\lambda_j$.",
      "Understand why minimizing reconstruction error is equivalent to maximizing variance.",
    ],
    sections: [
      {
        title: "Mathematical Formulation",
        paragraphs: [
          "For centered data $X_c$ reconstructed via $k$ components as $\\hat{X}_c = X_c V_k V_k^\\top$:",
        ],
        equations: [
          {
            label: "Frobenius Reconstruction Error Identity",
            tex: String.raw`\|X_c - \hat{X}_c\|_F^2 = \sum_{i=1}^n \|\mathbf{x}_{i,c} - \hat{\mathbf{x}}_{i,c}\|_2^2 = (n - 1) \sum_{j=k+1}^p \lambda_j`,
            caption:
              "Total squared reconstruction error decreases monotonically as $k$ increases and vanishes at $k = p$.",
          },
        ],
      },
    ],
    takeaways: [
      "Reconstruction error measures total geometric distortion $\\|X_c - \\hat{X}_c\\|_F^2$ in original squared feature units.",
      "The error vector for every point is orthogonal to the retained principal subspace.",
      "Minimizing reconstruction error directly minimizes the sum of discarded eigenvalues.",
    ],
  },

  "information-loss": {
    slug: "information-loss",
    title: "Information Loss",
    introduction:
      "Information loss quantifies the proportion of total dataset variance that is discarded when truncating to $k$ principal components.",
    objectives: [
      "Calculate information loss: $1 - \\operatorname{Cumulative\\ EVR}(k)$.",
      "Connect information loss to residual subspace dimensions.",
      "Evaluate the trade-off between compression and accuracy.",
    ],
    sections: [
      {
        title: "Formula and Quantification",
        paragraphs: [
          "Information loss is defined as:",
          "$$\\text{Loss} = 1 - \\operatorname{Cumulative\\ EVR}(k) = \\frac{\\sum_{j=k+1}^p \\lambda_j}{\\sum_{i=1}^p \\lambda_i}$$",
          "When reducing from $p = 100$ features to $k = 10$ components with $\\operatorname{Cumulative\\ EVR}(10) = 0.92$, the discarded variance proportion is $8\\%$.",
        ],
      },
    ],
    takeaways: [
      "Information loss equals $1$ minus the cumulative explained variance ratio.",
      "It measures the fraction of variance discarded in the trailing $p - k$ components.",
      "A $90\\%$ cumulative EVR corresponds to a $10\\%$ discarded variance share.",
    ],
  },

  "scree-plot": {
    slug: "scree-plot",
    title: "Scree Plot",
    introduction:
      "A scree plot graphs eigenvalues (or explained variance ratios) against component index $1, \\dots, p$, helping diagnose where dominant variance drops off into a flatter tail.",
    objectives: [
      "Construct and interpret a scree plot of eigenvalues $\\lambda_j$.",
      "Locate the candidate elbow point and understand why the elbow heuristic is subjective.",
      "Combine scree plots with cumulative explained variance on a concrete numerical example.",
    ],
    sections: [
      {
        title: "Visual Interpretation, Subjectivity, and Example",
        paragraphs: [
          "Coined by Raymond Cattell in 1966 after rocky debris ('scree') at a cliff base, a scree plot shows $\\lambda_j$ (or $\\operatorname{EVR}_j$) vs component index $j$. The elbow marks where steep signal decay flattens into a gentle tail.",
          "**Why the Elbow Method Is Subjective**: Unlike ideal textbook curves with a $90^\\circ$ bend, real covariance matrices frequently exhibit gradual exponential decay or two subtle bends. Visual judgment alone depends on axis scaling and subjective interpretation.",
          "**Numerical Example ($p = 4$ standardized features, total variance $= 4.00$)**: Given eigenvalues $\\lambda = [2.40, 1.04, 0.36, 0.20]$, the individual EVRs are $60\\%, 26\\%, 9\\%, 5\\%$. Notice the sharp drop from $\\lambda_1 = 2.40$ to $\\lambda_2 = 1.04$ to $\\lambda_3 = 0.36$, where $k = 2$ yields cumulative EVR $= 86\\%$, while reaching $> 90\\%$ cumulative EVR requires $k = 3$ ($95\\%$).",
        ],
      },
    ],
    takeaways: [
      "A scree plot graphs sorted eigenvalues against component index $j$.",
      "Visual elbows are inherently subjective on smoothly decaying eigenvalue spectra.",
      "Combine scree plots with cumulative EVR thresholds and task validation to select $k$ reliably.",
    ],
  },
};
