import type { LessonContent } from "../types";

export const module10Lessons: Record<string, LessonContent> = {
  documentation: {
    slug: "documentation",
    title: "Documentation",
    introduction:
      "Official documentation, API references, and open-source implementation guides for Principal Component Analysis across standard scientific computing ecosystems.",
    objectives: [
      "Access authoritative documentation for Scikit-learn PCA, IncrementalPCA, KernelPCA, and SparsePCA.",
      "Explore NumPy and SciPy linear algebra routines (np.linalg.eigh, scipy.sparse.linalg.svds).",
      "Consult LAPACK documentation for the underlying gesdd and gesvd driver routines.",
    ],
    sections: [
      {
        title: "Key Documentation Portals",
        paragraphs: [
          "• **Scikit-learn PCA Reference**: The official documentation for `sklearn.decomposition.PCA`, including mathematical formulations, algorithmic solvers, and usage examples. Covers parameters such as `n_components`, `svd_solver`, and `whiten`.",
          "• **NumPy Linear Algebra (numpy.linalg)**: Guides for `np.linalg.eigh`, `np.linalg.eig`, and `np.linalg.svd`. Details Hermitian matrix assumptions, eigenvector sign conventions, and precision standards.",
          "• **SciPy Sparse Linear Algebra (scipy.sparse.linalg)**: Documentation for truncated SVD and ARPACK eigenvalue solvers used for large sparse matrix decompositions.",
          "• **LAPACK Drivers**: Technical specifications for the underlying Fortran/C LAPACK drivers `DGESDD` (divide-and-conquer SVD) and `DSYEVR` (symmetric eigen-decomposition).",
        ],
      },
    ],
    takeaways: [
      "Consult Scikit-learn documentation for high-level pipeline and estimator usage.",
      "Refer to NumPy and SciPy docs for low-level numerical stability and solver details.",
      "Understanding LAPACK drivers explains performance characteristics on large matrices.",
    ],
  },

  "research-papers": {
    slug: "research-papers",
    title: "Research papers",
    introduction:
      "A curated bibliography of the landmark academic papers that founded and shaped Principal Component Analysis, from classical derivations to modern randomized algorithms.",
    objectives: [
      "Review the seminal historical papers by Karl Pearson (1901) and Harold Hotelling (1933).",
      "Study the Eckart-Young-Mirsky matrix approximation theorem (1936).",
      "Explore modern breakthroughs: Eigenfaces (1991), Kernel PCA (1998), and Randomized SVD (2011).",
    ],
    sections: [
      {
        title: "Foundational Papers",
        paragraphs: [
          "• **Pearson, K. (1901)**: *On Lines and Planes of Closest Fit to Systems of Points in Space*. Philosophical Magazine, 2(11), 559–572. The original paper proposing best-fit hyperplanes that minimize perpendicular distances.",
          "• **Hotelling, H. (1933)**: *Analysis of a Complex of Statistical Variables into Principal Components*. Journal of Educational Psychology, 24(6), 417–441. Formulated PCA from the variance maximization perspective.",
          "• **Eckart, C., & Young, G. (1936)**: *The Approximation of One Matrix by Another of Lower Rank*. Psychometrika, 1(3), 211–218. Established the low-rank SVD approximation theorem.",
        ],
      },
      {
        title: "Modern Innovations",
        paragraphs: [
          "• **Turk, M., & Pentland, A. (1991)**: *Eigenfaces for Recognition*. Journal of Cognitive Neuroscience, 3(1), 71–86. Pioneer of PCA in computer vision.",
          "• **Schölkopf, B., Smola, A., & Müller, K. R. (1998)**: *Nonlinear Component Analysis as a Kernel Eigenvalue Problem*. Neural Computation, 10(5), 1299–1319. Introduced Kernel PCA.",
          "• **Halko, N., Martinsson, P. G., & Tropp, J. A. (2011)**: *Finding Structure with Randomness: Probabilistic Algorithms for Constructing Approximate Matrix Decompositions*. SIAM Review, 53(2), 217–288. Basis for sklearn's randomized SVD.",
        ],
      },
    ],
    takeaways: [
      "Pearson (1901) and Hotelling (1933) founded the minimum distance and maximum variance formulations.",
      "Eckart and Young (1936) proved that SVD yields the optimal rank-k approximation.",
      "Halko et al. (2011) revolutionized modern high-performance PCA via randomized linear algebra.",
    ],
  },

  "recommended-articles": {
    slug: "recommended-articles",
    title: "Recommended articles",
    introduction:
      "A selection of pedagogical articles, visual essays, and tutorials providing intuitive perspectives on Principal Component Analysis.",
    objectives: [
      "Explore visual geometric tutorials on PCA and coordinate rotations.",
      "Read in-depth comparisons between PCA, Factor Analysis, and SVD.",
      "Study applied case studies in quantitative finance and bioinformatics.",
    ],
    sections: [
      {
        title: "Pedagogical Articles and Guides",
        paragraphs: [
          "• **A Tutorial on Principal Component Analysis** (Jonathon Shlens, Google Research): A classic, accessible derivation connecting linear algebra, statistics, and variance optimization.",
          "• **Principal Component Analysis Explained Visually** (Victor Powell & Lewis Lehe): An interactive visual exploration of coordinate rotations and variance capture.",
          "• **Making Sense of Principal Component Analysis, Eigenvectors & Eigenvalues** (CrossValidated / Amoeba): A highly acclaimed, multi-perspective community deep-dive into the intuition behind PCA.",
        ],
      },
    ],
    takeaways: [
      "Shlens's tutorial provides one of the cleanest mathematical bridges from vectors to SVD.",
      "Interactive visual essays clarify orthogonal projection faster than static text alone.",
      "Cross-disciplinary articles connect theoretical linear algebra to real-world data pipelines.",
    ],
  },

  "external-learning-resources": {
    slug: "external-learning-resources",
    title: "External learning resources",
    introduction:
      "Authoritative university lecture series, textbooks, and interactive online courses for learners seeking deeper mastery of linear algebra and dimensionality reduction.",
    objectives: [
      "Identify premier textbook references: Strang, Bishop, Hastie/Tibshirani/Friedman.",
      "Access MIT OpenCourseWare lectures on eigenvalues and SVD.",
      "Find code repositories and hands-on laboratory exercises.",
    ],
    sections: [
      {
        title: "Authoritative Textbooks",
        paragraphs: [
          "• **Gilbert Strang**: *Linear Algebra and Learning from Data* (Wellesley-Cambridge Press). Covers the singular value decomposition, low-rank approximations, and the geometry of high-dimensional data.",
          "• **Christopher M. Bishop**: *Pattern Recognition and Machine Learning* (Springer, Chapter 12: Continuous Latent Variables). Rigorous treatment of maximum variance, minimum reconstruction error, and Probabilistic PCA.",
          "• **Trevor Hastie, Robert Tibshirani, & Jerome Friedman**: *The Elements of Statistical Learning* (Springer, Chapter 14: Unsupervised Learning). In-depth coverage of PCA, Principal Curves, and SVD.",
        ],
      },
      {
        title: "Video Lectures",
        paragraphs: [
          "• **MIT 18.06 / 18.065 (Prof. Gilbert Strang)**: OpenCourseWare lectures on Eigenvalues, Eigenvectors, and the Singular Value Decomposition.",
          "• **Stanford CS229 (Machine Learning)**: Andrew Ng's lectures on Factor Analysis and Principal Component Analysis.",
        ],
      },
    ],
    takeaways: [
      "Strang's Linear Algebra and Learning from Data is the definitive textbook reference.",
      "Bishop's PRML provides the standard Bayesian and probabilistic formulation of PCA.",
      "Hastie, Tibshirani, and Friedman's ESL covers statistical trade-offs and regularization.",
    ],
  },
};
