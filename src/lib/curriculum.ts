export type Topic = { slug: string; title: string };
export type Module = {
  num: string;
  slug: string;
  title: string;
  short: string;
  category: string;
  topics: Topic[];
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const t = (titles: string[]): Topic[] => titles.map((title) => ({ slug: slugify(title), title }));

export const projects = [
  {
    slug: "iris-dimensionality-reduction",
    title: "Iris Dataset Dimensionality Reduction",
    tag: "4D → 2D",
    level: "Beginner",
  },
  {
    slug: "visualizing-high-dimensional-data",
    title: "Visualizing High-Dimensional Data",
    tag: "nD → 2D",
    level: "Beginner",
  },
  {
    slug: "customer-segmentation",
    title: "Customer Segmentation Using PCA",
    tag: "Clustering",
    level: "Intermediate",
  },
  {
    slug: "image-compression",
    title: "Image Compression Using PCA",
    tag: "Reconstruction",
    level: "Intermediate",
  },
  {
    slug: "feature-reduction-classification",
    title: "PCA for Feature Reduction Before Classification",
    tag: "Pipelines",
    level: "Advanced",
  },
];

export const projectSections = [
  "Problem statement",
  "Dataset",
  "Project objectives",
  "Mathematical concepts involved",
  "Implementation",
  "Results and visualizations",
  "Key takeaways",
];

export const modules: Module[] = [
  {
    num: "01",
    slug: "introduction",
    title: "Introduction",
    short: "Fundamentals",
    category: "Foundations",
    topics: t([
      "What is PCA?",
      "Why do we need PCA?",
      "What problem does PCA solve?",
      "Type of Machine Learning Algorithm",
      "Supervised vs Unsupervised Learning",
      "Dimensionality Reduction",
      "Real-world applications",
      "When should we use PCA?",
    ]),
  },
  {
    num: "02",
    slug: "mathematical-foundations",
    title: "Mathematical Foundations",
    short: "Mathematics",
    category: "Linear Algebra & Statistics",
    topics: t([
      "Understanding vectors",
      "Scalars and matrices",
      "Vector operations",
      "Dot product",
      "Vector magnitude",
      "Vector projection",
      "Linear transformations",
      "Matrix multiplication",
      "Identity matrix",
      "Transpose of a matrix",
      "Mean and variance",
      "Covariance",
      "Covariance matrix",
      "Standardization and normalization",
      "Eigenvalues",
      "Eigenvectors",
      "Matrix decomposition",
      "Orthogonality",
      "Basis and coordinate systems",
    ]),
  },
  {
    num: "03",
    slug: "intuition",
    title: "Understanding PCA Intuitively",
    short: "Intuition",
    category: "Geometry",
    topics: t([
      "The intuition behind PCA",
      "Understanding dimensionality reduction visually",
      "Why maximizing variance matters",
      "Principal components",
      "Finding directions of maximum variance",
      "Understanding orthogonal directions",
      "Geometric interpretation of PCA",
      "Projection of data points",
      "Information loss during dimensionality reduction",
      "Explained variance",
      "Explained variance ratio",
      "Choosing the number of components",
    ]),
  },
  {
    num: "04",
    slug: "algorithm",
    title: "PCA Algorithm — Step by Step",
    short: "Algorithm",
    category: "Procedure",
    topics: t([
      "Dataset preparation",
      "Feature standardization",
      "Mean centering",
      "Covariance matrix calculation",
      "Eigenvalue and eigenvector calculation",
      "Sorting eigenvalues",
      "Selecting principal components",
      "Constructing the projection matrix",
      "Transforming the original dataset",
      "Evaluating explained variance",
    ]),
  },
  {
    num: "05",
    slug: "terminology",
    title: "Important Terminologies",
    short: "Glossary",
    category: "Reference",
    topics: t([
      "Principal Component",
      "Eigenvector",
      "Eigenvalue",
      "Variance",
      "Covariance",
      "Covariance Matrix",
      "Explained Variance",
      "Explained Variance Ratio",
      "Dimensionality Reduction",
      "Projection",
      "Orthogonality",
      "Feature Scaling",
      "Mean Centering",
      "Singular Value Decomposition (SVD)",
      "Reconstruction Error",
      "Information Loss",
      "Scree Plot",
    ]),
  },
  {
    num: "06",
    slug: "implementation",
    title: "Implementation",
    short: "Implementation",
    category: "Python",
    topics: t([
      "PCA from scratch using NumPy",
      "Step-by-step mathematical implementation",
      "PCA using Scikit-learn",
      "StandardScaler",
      "PCA class",
      "fit() and transform()",
      "fit_transform()",
      "inverse_transform()",
      "Explained variance analysis",
      "Visualizing principal components",
      "Comparing original and reduced datasets",
    ]),
  },
  {
    num: "07",
    slug: "when-to-use",
    title: "When to Use PCA",
    short: "Use cases",
    category: "Practice",
    topics: t([
      "Suitable use cases",
      "When PCA is beneficial",
      "High-dimensional datasets",
      "Multicollinearity",
      "Data visualization",
      "Noise reduction",
      "Computational efficiency",
    ]),
  },
  {
    num: "08",
    slug: "when-not-to-use",
    title: "When NOT to Use PCA",
    short: "Limitations",
    category: "Practice",
    topics: t([
      "Interpretability requirements",
      "Nonlinear relationships",
      "Important low-variance features",
      "Categorical data without appropriate encoding",
      "Small datasets",
      "Situations where dimensionality reduction is unnecessary",
    ]),
  },
  {
    num: "09",
    slug: "projects",
    title: "Practical Projects",
    short: "Projects",
    category: "Applied",
    topics: projects.map(({ slug, title }) => ({ slug, title })),
  },
  {
    num: "10",
    slug: "references",
    title: "References",
    short: "References",
    category: "Further Reading",
    topics: t([
      "Documentation",
      "Research papers",
      "Recommended articles",
      "External learning resources",
    ]),
  },
];

export const learnModules = modules.filter((m) => m.slug !== "projects");

export function findModule(slug: string) {
  return modules.find((m) => m.slug === slug);
}

/** Flat reading order across all lesson modules, used for previous/next navigation. */
export const readingOrder = learnModules.flatMap((m) =>
  m.topics.map((tp) => ({ module: m, topic: tp })),
);

export function neighbours(moduleSlug: string, topicSlug: string) {
  const i = readingOrder.findIndex(
    (e) => e.module.slug === moduleSlug && e.topic.slug === topicSlug,
  );
  return {
    prev: i > 0 ? readingOrder[i - 1] : undefined,
    next: i >= 0 ? readingOrder[i + 1] : undefined,
  };
}

export type LabStage = {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  tag: string;
  description: string;
  relatedLesson: {
    module: string;
    topic: string;
    label: string;
  };
};

export const labStages: LabStage[] = [
  {
    id: 1,
    slug: "dataset-exploration",
    title: "Dataset Exploration",
    shortTitle: "Dataset",
    tag: "Stage 01",
    description: "Inspect observations, feature spreads, and target correlation distributions.",
    relatedLesson: {
      module: "introduction",
      topic: "dimensionality-reduction",
      label: "Dimensionality Reduction",
    },
  },
  {
    id: 2,
    slug: "mean-centering",
    title: "Mean Centering",
    shortTitle: "Mean Centering",
    tag: "Stage 02",
    description: "Shift the dataset so its center of mass lies at the origin: X_c = X - μ.",
    relatedLesson: {
      module: "algorithm",
      topic: "mean-centering",
      label: "Mean Centering",
    },
  },
  {
    id: 3,
    slug: "covariance",
    title: "Covariance Matrix",
    shortTitle: "Covariance",
    tag: "Stage 03",
    description: "Measure feature variances and pairwise covariances in a dynamic 2×2 matrix.",
    relatedLesson: {
      module: "mathematical-foundations",
      topic: "covariance-matrix",
      label: "Covariance Matrix",
    },
  },
  {
    id: 4,
    slug: "eigenvectors-and-eigenvalues",
    title: "Eigenvectors & Eigenvalues",
    shortTitle: "Eigendecomposition",
    tag: "Stage 04",
    description: "Discover principal directions of scaling and their variance magnitudes.",
    relatedLesson: {
      module: "mathematical-foundations",
      topic: "eigenvalues",
      label: "Eigenvalues & Eigenvectors",
    },
  },
  {
    id: 5,
    slug: "principal-components",
    title: "Principal Components",
    shortTitle: "Principal Components",
    tag: "Stage 05",
    description: "Observe orthogonal axes PC1 and PC2 capturing maximum successive variances.",
    relatedLesson: {
      module: "intuition",
      topic: "principal-components",
      label: "Principal Components",
    },
  },
  {
    id: 6,
    slug: "data-projection",
    title: "Data Projection",
    shortTitle: "Projection",
    tag: "Stage 06",
    description: "Project 2D observations onto the 1D PC1 subspace: Z = X_c W.",
    relatedLesson: {
      module: "algorithm",
      topic: "transforming-the-original-dataset",
      label: "Transforming the Original Dataset",
    },
  },
  {
    id: 7,
    slug: "explained-variance",
    title: "Explained Variance",
    shortTitle: "Explained Variance",
    tag: "Stage 07",
    description: "Evaluate eigenvalues and explained variance ratios on an interactive Scree plot.",
    relatedLesson: {
      module: "intuition",
      topic: "explained-variance-ratio",
      label: "Explained Variance Ratio",
    },
  },
  {
    id: 8,
    slug: "reconstruction",
    title: "Reconstruction & Information Loss",
    shortTitle: "Reconstruction",
    tag: "Stage 08",
    description:
      "Reconstruct original observations from reduced coordinates and quantify Frobenius loss.",
    relatedLesson: {
      module: "intuition",
      topic: "information-loss-during-dimensionality-reduction",
      label: "Information Loss During Dimensionality Reduction",
    },
  },
];

export function findLabStage(slug: string) {
  return labStages.find((s) => s.slug === slug);
}
