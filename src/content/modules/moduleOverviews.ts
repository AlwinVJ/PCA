import type { ModuleOverview } from "../types";

export const moduleOverviews: Record<string, ModuleOverview> = {
  introduction: {
    slug: "introduction",
    num: "01",
    title: "Introduction",
    summary:
      "Explore the motivation, machine learning classification, and fundamental concepts of Principal Component Analysis.",
    detailedOverview: [
      "Principal Component Analysis is the cornerstone of unsupervised representation learning. In an era where datasets routinely collect hundreds or thousands of features, high-dimensional spaces introduce severe geometric distortions, computational bottlenecks, and multicollinearity.",
      "This module establishes the foundational taxonomy of PCA: why it is an unsupervised, linear, deterministic feature extraction technique, how it differs from supervised methods like Linear Discriminant Analysis (LDA), and how it resolves the Curse of Dimensionality across real-world scientific and industrial domains.",
    ],
    prerequisites: [
      "Basic algebra and arithmetic",
      "Familiarity with tabular dataset concepts (rows as observations, columns as features)",
      "High-level understanding of machine learning concepts",
    ],
    whatYouWillLearn: [
      "Understand what PCA is and what problems it solves in modern machine learning.",
      "Distinguish between supervised class discrimination and unsupervised variance maximization.",
      "Differentiate between feature selection and feature extraction.",
      "Identify the Curse of Dimensionality and examine how PCA mitigates it.",
      "Survey real-world applications in genomics, computer vision, and quantitative finance.",
    ],
  },

  "mathematical-foundations": {
    slug: "mathematical-foundations",
    num: "02",
    title: "Mathematical Foundations",
    summary:
      "Build the rigorous linear algebra and statistical foundations required to understand and derive PCA from first principles.",
    detailedOverview: [
      "PCA cannot be mastered as a black box. Its elegance and power stem directly from the interplay between linear algebra and multivariate statistics.",
      "This module takes you step-by-step from elementary scalars and vectors to matrix transposes, dot products, vector projections, sample variance, covariance matrices, and the Spectral Theorem for symmetric matrices. Every concept is accompanied by explicit formulas, geometric interpretations, and worked numerical examples.",
    ],
    prerequisites: [
      "High school algebra and coordinate geometry",
      "Willingness to learn linear algebra concepts sequentially",
    ],
    whatYouWillLearn: [
      "Master vector representations, magnitudes, norms, and unit normalization.",
      "Calculate algebraic and geometric dot products and understand orthogonality.",
      "Derive orthogonal vector projections and projection operators.",
      "Construct sample covariance matrices using matrix products.",
      "Solve the characteristic polynomial equation to extract eigenvalues and eigenvectors.",
      "Understand the Spectral Theorem and Singular Value Decomposition (SVD).",
    ],
  },

  intuition: {
    slug: "intuition",
    num: "03",
    title: "Understanding PCA Intuitively",
    summary:
      "Develop deep geometric intuition for coordinate rotations, variance maximization, and reconstruction error minimization.",
    detailedOverview: [
      "Beyond the raw algebra, PCA has a profound geometric meaning: rotating the coordinate axes to align directly with the natural spread of the data cloud.",
      "This module explores the dual perspectives of PCA: proving that maximizing variance along an axis is mathematically identical to minimizing perpendicular reconstruction error. You will explore covariance ellipsoids, examine how information loss is quantified through discarded eigenvalues, and learn how to construct and interpret scree plots.",
    ],
    prerequisites: [
      "Module 02: Mathematical Foundations",
      "Familiarity with Cartesian coordinate systems and basic 2D/3D geometry",
    ],
    whatYouWillLearn: [
      "Visualize PCA as finding the optimal camera angle to project high-dimensional data.",
      "Understand the constrained optimization derivation using Lagrange multipliers.",
      "Prove that maximizing projected variance minimizes mean squared reconstruction error.",
      "Interpret data covariance contours as hyper-ellipsoids.",
      "Calculate Explained Variance Ratio (EVR) and cumulative variance.",
      "Apply scree plots, the elbow method, and the Kaiser-Guttman rule.",
    ],
  },

  algorithm: {
    slug: "algorithm",
    num: "04",
    title: "PCA Algorithm — Step by Step",
    summary:
      "A complete 10-step algorithmic walkthrough tracing a concrete numerical dataset from raw input to final low-rank reconstruction.",
    detailedOverview: [
      "This module provides a complete, uninterrupted algorithmic roadmap for Principal Component Analysis. Beginning with raw continuous data, we trace each of the 10 sequential steps: data preparation, feature standardization, mean centering, covariance calculation, eigen-decomposition, sorting, component selection, projection matrix construction, dataset transformation, and error evaluation.",
      "Every step is calculated by hand on an actual 5x2 numerical dataset so that you can verify the exact numerical values at each stage.",
    ],
    prerequisites: [
      "Module 02: Mathematical Foundations",
      "Module 03: Understanding PCA Intuitively",
    ],
    whatYouWillLearn: [
      "Execute all 10 steps of the PCA algorithm in correct chronological sequence.",
      "Standardize features and perform mean centering to guarantee centroid alignment.",
      "Calculate sample covariance matrices using matrix multiplication.",
      "Extract and sort eigenvalues and unit eigenvectors.",
      "Construct the projection matrix W_k and compute component scores Z.",
      "Reconstruct approximations and verify error equality with discarded eigenvalues.",
    ],
  },

  terminology: {
    slug: "terminology",
    num: "05",
    title: "Important Terminologies",
    summary:
      "A comprehensive technical reference glossary defining the core concepts, symbols, formulas, and terminology of PCA.",
    detailedOverview: [
      "Machine learning literature frequently uses terms like eigenvectors, loadings, scores, and principal components interchangeably, creating confusion for practitioners.",
      "This module serves as an authoritative glossary. Each term is defined with formal mathematical rigor, intuitive plain-language explanations, exact LaTeX equations, and clear distinction between easily confused concepts.",
    ],
    prerequisites: [
      "None; designed as an ongoing technical reference throughout your learning journey",
    ],
    whatYouWillLearn: [
      "Clearly distinguish between principal directions (eigenvectors), loadings, and scores.",
      "Reference formal definitions and formulas for variance, covariance, and EVR.",
      "Understand the mechanics of SVD, whitening, and reconstruction error.",
      "Master the technical vocabulary necessary to read scientific literature and API documentation.",
    ],
  },

  implementation: {
    slug: "implementation",
    num: "06",
    title: "Implementation",
    summary:
      "Write production-grade PCA code from scratch in pure NumPy and master professional Scikit-learn workflows.",
    detailedOverview: [
      "True technical mastery requires turning equations into working code. This module provides both from-scratch and production library implementations.",
      "First, we build a fully featured `ScratchPCA` class using pure NumPy, explaining why `np.linalg.eigh` ensures numerical stability on symmetric matrices. Second, we explore the industry-standard `sklearn.decomposition.PCA` workflow, constructing pipelines with `StandardScaler` to prevent data leakage, analyzing explained variance programmatically, and building PCA biplots.",
    ],
    prerequisites: [
      "Basic Python programming (functions, classes, NumPy array slicing)",
      "Module 04: PCA Algorithm Step-by-Step",
    ],
    whatYouWillLearn: [
      "Implement an object-oriented ScratchPCA class adhering to the Scikit-learn API.",
      "Select between np.linalg.eigh and np.linalg.eig for numerical stability.",
      "Construct Scikit-learn Pipelines combining StandardScaler and PCA.",
      "Inspect fitted attributes: components_, explained_variance_, and explained_variance_ratio_.",
      "Implement inverse_transform to reconstruct compressed datasets.",
      "Build diagnostic visualizations: scree plots, 2D score scatters, and biplots.",
    ],
  },

  "when-to-use": {
    slug: "when-to-use",
    num: "07",
    title: "When to Use PCA",
    summary:
      "Identify the ideal conditions, dataset characteristics, and business problems where PCA delivers maximum performance and utility.",
    detailedOverview: [
      "Knowing when to apply PCA is just as crucial as knowing how to compute it. PCA is not an arbitrary preprocessing step to throw at every tabular dataset.",
      "This module details the scenarios where PCA shines: high-dimensional continuous datasets, severe multicollinearity in linear models, visual exploration of multi-attribute distributions, noise filtering, and computational speedups for downstream distance-based models like k-Means and SVMs.",
    ],
    prerequisites: ["Module 01: Introduction", "Module 03: Understanding PCA Intuitively"],
    whatYouWillLearn: [
      "Evaluate datasets against a systematic checklist for PCA suitability.",
      "Resolve severe multicollinearity using Principal Component Regression (PCR).",
      "Apply the dual Gram matrix trick for massive p >> n datasets.",
      "Leverage PCA as an optimal linear noise filter.",
      "Quantify training speedups and memory reductions for downstream models.",
    ],
  },

  "when-not-to-use": {
    slug: "when-not-to-use",
    num: "08",
    title: "When NOT to Use PCA",
    summary:
      "Recognize critical failure modes, architectural limitations, and scenarios where PCA impairs model performance or interpretability.",
    detailedOverview: [
      "Every machine learning algorithm has boundaries. Blindly applying PCA can destroy model accuracy, obscure vital business insights, or fail completely when foundational assumptions are violated.",
      "This module covers the primary failure modes of PCA: situations requiring direct physical feature interpretability (e.g. credit underwriting), nonlinear manifolds (where Kernel PCA, t-SNE, or UMAP is needed), low-variance features that carry crucial class discrimination signal, categorical or binary data, and scenarios where modern models like gradient boosted trees handle raw features natively.",
    ],
    prerequisites: ["Module 01: Introduction", "Module 07: When to Use PCA"],
    whatYouWillLearn: [
      "Recognize regulatory and interpretability hurdles that preclude PCA.",
      "Understand why linear PCA fails on curved manifolds like the Swiss Roll.",
      "Identify the low-variance separability paradox in supervised classification.",
      "Avoid applying PCA to categorical variables and explore MCA alternatives.",
      "Determine when gradient boosted trees or Lasso regularization eliminate the need for PCA.",
    ],
  },

  projects: {
    slug: "projects",
    num: "09",
    title: "Practical Projects",
    summary:
      "Five complete end-to-end practical projects applying PCA to real datasets across diverse machine learning domains.",
    detailedOverview: [
      "Theory becomes intuition through hands-on implementation on real-world datasets. This module features five comprehensive projects spanning beginner to advanced machine learning challenges.",
      "From classical 4D to 2D Iris reduction and high-dimensional visualization to customer segmentation, facial image compression, and supervised classification pipelines, each project provides a complete problem statement, dataset profiling, mathematical formulation, reproducible Python script, and detailed results analysis.",
    ],
    prerequisites: [
      "Modules 01 through 08",
      "Working Python environment with NumPy, Pandas, Scikit-learn, and Matplotlib",
    ],
    whatYouWillLearn: [
      "Project P01: Iris Dataset 4D to 2D dimensionality reduction and cluster separation.",
      "Project P02: Visualizing high-dimensional datasets with scree plots and biplots.",
      "Project P03: Customer segmentation using PCA followed by K-Means clustering.",
      "Project P04: Grayscale image compression and reconstruction error evaluation.",
      "Project P05: PCA for feature reduction before classification in leak-free pipelines.",
    ],
  },

  references: {
    slug: "references",
    num: "10",
    title: "References",
    summary:
      "Curated bibliography of foundational research papers, premier textbooks, official documentation, and external learning resources.",
    detailedOverview: [
      "PCA has a rich intellectual history spanning over a century of mathematics, statistics, and computer science. This module curates the most authoritative and influential resources for lifelong study.",
      "Access original research papers by Pearson, Hotelling, and Eckart & Young; consult premier textbooks by Gilbert Strang, Christopher Bishop, and Trevor Hastie; and explore official API documentation for NumPy, SciPy, and Scikit-learn.",
    ],
    prerequisites: ["None"],
    whatYouWillLearn: [
      "Explore seminal historical and modern breakthrough papers in dimensionality reduction.",
      "Reference authoritative textbooks by Gilbert Strang, Christopher Bishop, and Hastie et al.",
      "Access official documentation for LAPACK, NumPy, SciPy, and Scikit-learn.",
      "Discover interactive tutorials and university lecture archives.",
    ],
  },
};
