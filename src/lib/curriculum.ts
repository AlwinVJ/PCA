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
