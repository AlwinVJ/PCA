import type { LessonContent } from "../types";

export const module08Lessons: Record<string, LessonContent> = {
  "interpretability-requirements": {
    slug: "interpretability-requirements",
    title: "Interpretability requirements",
    introduction:
      "One of the biggest trade-offs in Principal Component Analysis is the total loss of direct feature interpretability. In domains where stakeholders, regulators, or clinicians must trace predictions to specific physical measurements, PCA can be a serious liability.",
    objectives: [
      "Understand why principal components obscure physical feature meaning.",
      "Analyze regulatory constraints in credit scoring, medicine, and legal compliance.",
      "Evaluate alternatives: Sparse PCA, Lasso regression, and feature selection.",
    ],
    sections: [
      {
        title: "The Loss of Physical Meaning",
        paragraphs: [
          "In an original dataset, features have clear, intuitive meanings: `blood_glucose = 120 mg/dL`, `annual_income = $85,000`, `age = 42 years`.",
          "After applying PCA, the features become abstract mathematical mixtures:",
          "$$z_1 = 0.38 \\cdot \\text{age} - 0.45 \\cdot \\text{income} + 0.52 \\cdot \\text{glucose} + \\dots$$",
          "If a credit applicant is denied a loan based on $z_1 < -1.8$, you cannot give an adverse action notice stating 'your linear combination of 30 variables was too low'. Regulatory bodies (such as the Equal Credit Opportunity Act) mandate explicit, actionable reasons for adverse decisions.",
        ],
      },
      {
        title: "Interpretable Alternatives",
        paragraphs: [
          "When direct interpretability is mandatory, prefer:",
          "• **L1 Regularization (Lasso)**: Drives unimportant feature coefficients strictly to zero, performing automatic feature selection while keeping original feature identities.",
          "• **Sparse PCA**: Adds an L1 penalty on the loading vectors $\\mathbf{w}$, forcing each principal component to be a linear combination of only 2 or 3 original features.",
        ],
      },
    ],
    takeaways: [
      "Principal components are linear combinations of all original features, destroying individual feature interpretability.",
      "Avoid standard PCA when regulatory or business rules mandate explanations based on raw physical attributes.",
      "Consider Lasso regularization or Sparse PCA when interpretability is paramount.",
    ],
  },

  "nonlinear-relationships": {
    slug: "nonlinear-relationships",
    title: "Nonlinear relationships",
    introduction:
      "PCA is an inherently linear algorithm. It projects data onto flat hyperplanes. When the underlying data structure forms a curved or twisted nonlinear manifold (like a Swiss Roll or concentric rings), linear PCA fails completely.",
    objectives: [
      "Understand the linearity constraint of standard PCA.",
      "Observe failure cases: Swiss Roll, concentric circles, and polynomial curves.",
      "Explore nonlinear alternatives: Kernel PCA, t-SNE, and UMAP.",
    ],
    sections: [
      {
        title: "Linear Hyperplanes vs Curved Manifolds",
        paragraphs: [
          "Consider the classic **Swiss Roll** dataset: a 2D sheet rolled up tightly in 3D space. The intrinsic dimensionality is 2, but the manifold is curved.",
          "Because standard PCA can only fit a flat 2D plane through the 3D space, it slices through the multiple spiral layers of the roll, projecting points from different coils on top of one another. The intrinsic geometric neighborhood structure is destroyed.",
        ],
      },
      {
        title: "Nonlinear Dimensionality Reduction Alternatives",
        paragraphs: [
          "When nonlinear relationships dominate:",
          "• **Kernel PCA**: Uses the kernel trick (e.g. RBF kernel $k(\\mathbf{x}, \\mathbf{y}) = \\exp(-\\gamma \\|\\mathbf{x} - \\mathbf{y}\\|^2)$) to map data into an infinite-dimensional reproducing kernel Hilbert space where linear PCA can unroll the manifold.",
          "• **t-SNE (t-Distributed Stochastic Neighbor Embedding)**: Preserves local neighborhood probabilities, exceptional for cluster visualization.",
          "• **UMAP (Uniform Manifold Approximation and Projection)**: Preserves both local and global topological structure with superior computational scalability.",
        ],
      },
    ],
    takeaways: [
      "Standard PCA fits only flat linear hyperplanes and cannot unroll nonlinear manifolds.",
      "On curved geometries (like Swiss Roll or concentric rings), linear PCA collapses distinct structures.",
      "Use Kernel PCA, t-SNE, or UMAP when nonlinear manifold structure is present.",
    ],
  },

  "important-low-variance-features": {
    slug: "important-low-variance-features",
    title: "Important low-variance features",
    introduction:
      "A dangerous misconception is that high variance always implies high predictive value. Because PCA is completely unsupervised, it blindly discards low-variance directions that may contain the vital discriminative signal for a target class.",
    objectives: [
      "Analyze the fundamental assumption: variance = signal.",
      "Understand how low-variance features can separate classes perfectly.",
      "Compare unsupervised PCA with supervised Linear Discriminant Analysis (LDA).",
    ],
    sections: [
      {
        title: "The Low-Variance Separability Paradox",
        paragraphs: [
          "Imagine a medical diagnostic task with two features:",
          "• Feature 1 ($x_1$): Patient Height (variance $\\sigma_1^2 = 100$). Height varies widely across the population but has zero correlation with the disease.",
          "• Feature 2 ($x_2$): Biomarker Concentration (variance $\\sigma_2^2 = 0.5$). Healthy patients have $x_2 \\approx 1.0$, while diseased patients have $x_2 \\approx 1.8$.",
          "If we apply PCA to reduce 2D to 1D, PCA will align PC1 almost entirely with Patient Height ($99.5\\%$ of variance) and discard the biomarker feature entirely. The downstream diagnostic classifier will fail completely.",
        ],
      },
    ],
    takeaways: [
      "Variance measures spread, not correlation with a supervised target.",
      "A feature with tiny variance can be the single most important predictor of a disease or class label.",
      "When labels are available, evaluate supervised alternatives like LDA or Partial Least Squares (PLS).",
    ],
  },

  "categorical-data-without-appropriate-encoding": {
    slug: "categorical-data-without-appropriate-encoding",
    title: "Categorical data without appropriate encoding",
    introduction:
      "PCA is grounded in Euclidean vector spaces, continuous derivatives, and Gaussian distributions. Applying PCA directly to categorical, binary, or ordinal data violates these mathematical assumptions.",
    objectives: [
      "Understand why Euclidean distances are invalid for categorical features.",
      "Examine the pitfalls of applying PCA to one-hot encoded binary matrices.",
      "Learn the proper categorical alternative: Multiple Correspondence Analysis (MCA).",
    ],
    sections: [
      {
        title: "Why PCA Fails on Categorical Data",
        paragraphs: [
          "Categorical variables (e.g. `hair_color = {black, brown, blonde, red}`) have no continuous numerical order. If you arbitrarily map them to integers $(1, 2, 3, 4)$, you artificially impose Euclidean distance: claiming that `red (4)` is twice as far from `black (1)` as `brown (2)` is.",
          "If you one-hot encode them into binary vectors $(0, 1)$, the data forms vertices of a hypercube rather than a continuous multivariate normal ellipsoid. Binary variables have bounded variances ($p(1-p) \\le 0.25$), causing PCA to distort the true associations.",
        ],
      },
      {
        title: "The Correct Alternative: MCA",
        paragraphs: [
          "For categorical datasets, use **Multiple Correspondence Analysis (MCA)** or **Factor Analysis of Mixed Data (FAMD)**. MCA operates on the Burt matrix or indicator matrix using Chi-squared distances rather than Euclidean distances, correctly respecting categorical frequency distributions.",
        ],
      },
    ],
    takeaways: [
      "PCA assumes continuous numeric features with meaningful Euclidean distances.",
      "Arbitrary integer encoding of nominal categories creates fake geometric relationships.",
      "Use Multiple Correspondence Analysis (MCA) for categorical data and FAMD for mixed data.",
    ],
  },

  "small-datasets": {
    slug: "small-datasets",
    title: "Small datasets",
    introduction:
      "When a dataset has very few samples ($n < 30$) or very few features ($p \\le 4$), applying PCA is usually unnecessary and introduces sample estimation error without meaningful compression benefits.",
    objectives: [
      "Understand sample covariance estimation error with small n.",
      "Recognize why low p (< 5) datasets do not require dimensionality reduction.",
      "Identify the risk of overfitting the PCA projection matrix on tiny samples.",
    ],
    sections: [
      {
        title: "Sample Covariance Instability",
        paragraphs: [
          "The sample covariance matrix $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$ is an empirical estimator. For small sample sizes ($n < 20$), sample covariance estimates exhibit massive sampling variance.",
          "Eigen-decomposing an unstable covariance matrix produces noisy eigenvectors that overfit the tiny sample and fail to generalize to new observations. In small datasets, working directly with original features is almost always more robust.",
        ],
      },
    ],
    takeaways: [
      "Sample covariance estimates are unstable when sample size n is small.",
      "When p is small (p <= 4), modern models handle all features natively without dimensional compression.",
      "Avoid PCA on small sample sizes where estimation noise exceeds compression value.",
    ],
  },

  "situations-where-dimensionality-reduction-is-unnecessary": {
    slug: "situations-where-dimensionality-reduction-is-unnecessary",
    title: "Situations where dimensionality reduction is unnecessary",
    introduction:
      "Modern machine learning algorithms are increasingly equipped with built-in regularization and feature selection mechanisms that handle high-dimensional data natively without requiring PCA.",
    objectives: [
      "Identify models with native high-dimensional handling (L1 regularized linear models, tree ensembles).",
      "Understand when raw feature space is already sparse and orthogonal.",
      "Evaluate when PCA adds architectural complexity without performance gain.",
    ],
    sections: [
      {
        title: "Models That Handle High Dimensions Naturally",
        paragraphs: [
          "• **Tree-based Ensembles (XGBoost, LightGBM, Random Forest)**: Decision trees evaluate split criteria feature-by-feature. They are invariant to monotonic transformations and naturally ignore uninformative or collinear features without needing PCA.",
          "• **L1 Regularized Models (Lasso, ElasticNet)**: Perform embedded feature selection directly aligned with the supervised target, discarding irrelevant predictors without creating uninterpretable linear mixtures.",
          "• **Text and Bag-of-Words (High-Dimensional Sparse Data)**: Sparse text matrices ($p = 50{,}000$) are handled natively by linear SVMs and Logistic Regression using sparse matrix solvers. PCA densifies sparse matrices, turning $99\\%$ zeros into dense floats and causing massive memory explosion.",
        ],
      },
    ],
    takeaways: [
      "Gradient boosted trees and Random Forests handle high-dimensional correlated features natively.",
      "Do not apply standard PCA to large sparse matrices (like text Bag-of-Words) because it destroys sparsity.",
      "Avoid introducing PCA into machine learning pipelines unless a clear empirical need is proven.",
    ],
  },
};
