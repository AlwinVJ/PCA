import type { LessonContent } from "../types";

export const module07Lessons: Record<string, LessonContent> = {
  "suitable-use-cases": {
    slug: "suitable-use-cases",
    title: "Suitable use cases",
    introduction:
      "Understanding when PCA delivers maximum value is key to effective machine learning architecture. PCA excels when continuous numerical features exhibit substantial linear correlation and high dimensionality.",
    objectives: [
      "Identify the core dataset characteristics that make PCA suitable.",
      "Understand the primary operational objectives: visualization, compression, and decorrelation.",
      "Recognize the domains best aligned with PCA assumptions.",
    ],
    sections: [
      {
        title: "Criteria for Suitable Use",
        paragraphs: [
          "PCA is most effective when your data meets four conditions:",
          "1. **Continuous Quantitative Variables**: Measured on continuous interval or ratio scales with meaningful Euclidean distances.",
          "2. **Substantial Collinearity**: Pairwise correlation coefficients $|r| > 0.4$ indicate redundant information that can be compressed onto fewer orthogonal axes.",
          "3. **High Ambient Dimensionality**: When $p > 10$, human visualization is blocked and computational costs begin to compound.",
          "4. **Acceptable Loss of Raw Feature Identity**: The task permits working with synthetic orthogonal components rather than named input variables.",
        ],
      },
    ],
    takeaways: [
      "Use PCA on continuous, high-dimensional datasets with strong inter-feature correlations.",
      "It is optimal for unsupervised exploration, visualization, and collinearity remediation.",
      "Verify that linear assumptions hold before applying.",
    ],
  },

  "when-pca-is-beneficial": {
    slug: "when-pca-is-beneficial",
    title: "When PCA is beneficial",
    introduction:
      "A strategic assessment of specific scenarios where PCA directly improves model robustness, convergence speed, and interpretability of data structures.",
    objectives: [
      "Analyze the concrete performance benefits of applying PCA.",
      "Understand variance stabilization and conditioning of design matrices.",
      "Identify speedups in clustering and distance-based estimators.",
    ],
    sections: [
      {
        title: "Key Algorithmic Benefits",
        paragraphs: [
          "• **Condition Number Improvement**: Severe multicollinearity creates near-singular matrices with condition numbers $\\kappa(X^\\top X) > 10^5$. PCA orthogonalizes columns such that $\\kappa(Z^\\top Z) = \\lambda_1 / \\lambda_k$, stabilizing matrix inversions in linear and logistic regression.",
          "• **Acceleration of k-Means and KNN**: Computing Euclidean distances in $k = 10$ dimensions instead of $p = 500$ dimensions reduces distance calculation latency by $98\\%$.",
          "• **Overfitting Mitigation**: Dropping noisy trailing components acts as an implicit shrinkage regularizer, reducing model variance without adding penalty terms.",
        ],
      },
    ],
    takeaways: [
      "PCA improves matrix conditioning and numerical stability in regression estimators.",
      "It accelerates distance computations in clustering and nearest-neighbor algorithms.",
      "Truncating trailing components provides implicit regularization against overfitting.",
    ],
  },

  "high-dimensional-datasets": {
    slug: "high-dimensional-datasets",
    title: "High-dimensional datasets",
    introduction:
      "Modern data science routinely encounters datasets where features far outnumber observations (p >> n), such as gene microarrays, text document vectors, and hyperspectral imaging. PCA provides the mathematical foundation to resolve this dimensionality trap.",
    objectives: [
      "Analyze the mathematical challenge of p >> n datasets.",
      "Understand why the covariance matrix has rank at most n - 1.",
      "Learn the dual 'Gram matrix' trick for computing PCA when p >> n.",
    ],
    sections: [
      {
        title: "The p >> n Setting and the Dual Gram Matrix Trick",
        paragraphs: [
          "When $p = 20{,}000$ and $n = 100$, computing the $p \\times p$ covariance matrix $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$ requires storing a $20{,}000 \\times 20{,}000$ matrix ($400$ million entries) and running an $\\mathcal{O}(p^3)$ eigen-decomposition.",
          "However, the rank of $X_c$ is at most $n - 1 = 99$. There are at most $n - 1$ non-zero eigenvalues!",
          "Instead of decomposing the massive $p \\times p$ matrix $X_c^\\top X_c$, we decompose the small $n \\times n$ **Gram matrix** $K = X_c X_c^\\top$:",
        ],
        equations: [
          {
            label: "Dual Gram Matrix Trick",
            tex: String.raw`X_c X_c^\top \mathbf{u}_j = \gamma_j \mathbf{u}_j \implies X_c^\top (X_c X_c^\top \mathbf{u}_j) = \gamma_j (X_c^\top \mathbf{u}_j) \implies (X_c^\top X_c) (X_c^\top \mathbf{u}_j) = \gamma_j (X_c^\top \mathbf{u}_j)`,
            caption:
              "The eigenvectors of the massive covariance matrix are simply \\mathbf{w}_j = \\frac{1}{\\sqrt{\\gamma_j}} X_c^\\top \\mathbf{u}_j, obtained with negligible computational cost.",
          },
        ],
      },
    ],
    takeaways: [
      "When p >> n, the intrinsic rank of the dataset is bounded by n - 1.",
      "The dual Gram matrix trick computes PCA via an n x n matrix rather than a p x p matrix.",
      "This enables efficient PCA on genomic, spectrometry, and text datasets with tens of thousands of features.",
    ],
  },

  multicollinearity: {
    slug: "multicollinearity",
    title: "Multicollinearity",
    introduction:
      "Multicollinearity occurs when multiple predictors in a regression model are highly linearly correlated, inflating standard errors and rendering individual coefficient estimates unreliable. PCA eliminates multicollinearity completely.",
    objectives: [
      "Understand Variance Inflation Factor (VIF) and the symptoms of severe collinearity.",
      "Prove mathematically that principal components have zero correlation.",
      "Implement Principal Component Regression (PCR) to stabilize regression models.",
    ],
    sections: [
      {
        title: "Eliminating Variance Inflation",
        paragraphs: [
          "When features are correlated, the Variance Inflation Factor for feature $j$ is $\\text{VIF}_j = \\frac{1}{1 - R_j^2}$. A VIF exceeding 5 to 10 indicates severe multicollinearity.",
          "Because PCA projects data onto orthogonal eigenvectors $W$, the covariance matrix of the transformed scores $Z = X_c W$ is strictly diagonal:",
          "$$\\operatorname{Cov}(Z_j, Z_m) = 0 \\quad \\text{for all } j \\neq m$$",
          "Every transformed feature has a VIF of exactly 1.0. Regressing target $y$ on the principal components (Principal Component Regression - PCR) completely eliminates coefficient variance inflation.",
        ],
      },
    ],
    takeaways: [
      "Multicollinearity destabilizes regression models by inflating standard errors.",
      "Principal component scores have exactly zero pairwise correlation (VIF = 1.0).",
      "Principal Component Regression provides stable, well-conditioned coefficient estimates.",
    ],
  },

  "data-visualization": {
    slug: "data-visualization",
    title: "Data visualization",
    introduction:
      "Visual exploration is the primary step of exploratory data analysis. PCA provides the mathematically optimal 2D and 3D linear projection for inspecting high-dimensional sample distributions.",
    objectives: [
      "Understand why 2D PCA plots preserve maximal pairwise Euclidean distance.",
      "Identify clusters, outliers, and batch effects in visual scatter plots.",
      "Construct biplots combining sample projections with feature loading vectors.",
    ],
    sections: [
      {
        title: "Optimal 2D Projection Geometry",
        paragraphs: [
          "By the Eckart-Young-Mirsky theorem, projecting data onto the first two principal components ($z_1, z_2$) minimizes the sum of squared distances between original points and their projected shadows among all possible 2D linear planes.",
          "This ensures that if two clusters are cleanly separated in the original 50-dimensional space, they are as likely as possible to remain visibly separated in the 2D PCA projection.",
        ],
      },
    ],
    takeaways: [
      "PCA provides the best linear 2D shadow of high-dimensional data.",
      "It enables visual detection of natural clusters, outliers, and data collection artifacts.",
      "Always inspect explained variance ratios of PC1 and PC2 to evaluate visualization fidelity.",
    ],
  },

  "noise-reduction": {
    slug: "noise-reduction",
    title: "Noise reduction",
    introduction:
      "Empirical measurements inevitably contain random noise. Because random noise disperses isotropically across all dimensions, PCA isolates structured signal in high-eigenvalue components and relegates noise to trailing components.",
    objectives: [
      "Understand the signal-plus-noise model: X = Signal + Noise.",
      "Explain why isotropic white noise spreads equally across all orthogonal axes.",
      "Use low-rank reconstruction as an optimal linear filter.",
    ],
    sections: [
      {
        title: "Filtering via Low-Rank Truncation",
        paragraphs: [
          "Suppose true signal is concentrated in a $k$-dimensional subspace with high variance $\\sigma_{\\text{signal}}^2$, while isotropic sensor noise with small variance $\\sigma_{\\text{noise}}^2$ is present across all $p$ features.",
          "The first $k$ eigenvalues capture both signal and noise ($\\lambda_j \\approx \\sigma_{\\text{signal}, j}^2 + \\sigma_{\\text{noise}}^2$), whereas the remaining $p - k$ eigenvalues capture pure noise ($\\lambda_m \\approx \\sigma_{\\text{noise}}^2$).",
          "Projecting onto $W_k$ and reconstructing $\\hat{X} = Z W_k^\\top + \\boldsymbol{\\mu}^\\top$ completely filters out the noise contained in the trailing $p - k$ orthogonal directions.",
        ],
      },
    ],
    takeaways: [
      "Structured signal concentrates along leading principal components.",
      "Random isotropic noise spreads evenly across all dimensions.",
      "Truncated reconstruction filters out high-frequency noise from trailing components.",
    ],
  },

  "computational-efficiency": {
    slug: "computational-efficiency",
    title: "Computational efficiency",
    introduction:
      "Training complex downstream machine learning models on hundreds or thousands of features is computationally expensive. PCA provides substantial speedups in memory, storage, and training time.",
    objectives: [
      "Quantify computational complexity reductions across standard estimators.",
      "Measure memory and cache footprint reductions.",
      "Evaluate trade-offs between preprocessing time and downstream training speedup.",
    ],
    sections: [
      {
        title: "Algorithmic Complexity Reductions",
        paragraphs: [
          "• **Support Vector Machines (SVMs)**: Kernel evaluations scale with feature dimension $p$. Reducing $p = 1{,}000$ to $k = 50$ speeds up quadratic programming solvers by up to $20\\times$.",
          "• **Tree-based Ensembles (Random Forest / GBDT)**: Finding split thresholds scales as $\\mathcal{O}(n \\cdot p \\log n)$. Replacing $p$ with $k$ cuts the number of candidate split evaluations proportionally.",
          "• **Clustering**: Pairwise distance calculations in $k$-means drop from $\\mathcal{O}(n \\cdot c \\cdot p)$ to $\\mathcal{O}(n \\cdot c \\cdot k)$ per iteration.",
        ],
      },
    ],
    takeaways: [
      "Dimensionality reduction drastically reduces downstream training and inference latency.",
      "It cuts memory usage and improves CPU cache locality.",
      "The one-time cost of SVD is quickly amortized over iterative training epochs.",
    ],
  },
};
