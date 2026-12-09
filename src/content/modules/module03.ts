import type { LessonContent } from "../types";

export const module03Lessons: Record<string, LessonContent> = {
  "the-intuition-behind-pca": {
    slug: "the-intuition-behind-pca",
    title: "The intuition behind PCA",
    introduction:
      "Before diving into formulas, understanding PCA geometrically provides the foundation for everything else. Intuitively, PCA is like finding the most revealing angle from which to photograph a complex three-dimensional object onto a two-dimensional photograph.",
    objectives: [
      "Understand PCA through the camera angle and shadow projection analogy.",
      "Visualize rotating coordinate axes to match the natural tilt of the data.",
      "Grasp how PCA separates true variation from noise.",
      "Appreciate why linear orthogonal axes decouple correlated variables.",
    ],
    sections: [
      {
        title: "The Photography Metaphor",
        paragraphs: [
          "Imagine you are holding a 3D model of an airplane. If you photograph it directly from the front (head-on), the wings and fuselage collapse into a small cross shape, hiding its length and wing shape.",
          "If you tilt the camera to photograph the airplane from above and slightly to the side, you capture both its length and wingspan in a single 2D picture. You have chosen the angle of **maximum spread** (maximum variance), preserving the most recognizable geometry while discarding the least informative thickness dimension.",
          "PCA automates this exact process mathematically for any number of dimensions $p$.",
        ],
      },
      {
        title: "Rotating the Coordinate Grid",
        paragraphs: [
          "In a standard scatter plot with two correlated features (e.g., shoe size and foot length), the points form a tilted oval. The traditional $x$ and $y$ axes are not aligned with this oval.",
          "PCA leaves the data points exactly where they are and instead rotates the coordinate grid:",
          "• The new horizontal axis ($z_1$) is laid down right along the longest spine of the oval.",
          "• The new vertical axis ($z_2$) is placed perpendicular to $z_1$, capturing the narrow width of the oval.",
        ],
      },
    ],
    takeaways: [
      "PCA finds the perspective that captures the widest spread of points.",
      "It rotates coordinate axes to align directly with the major and minor axes of the data cloud.",
      "The longest axis becomes PC1, the perpendicular width becomes PC2, and so forth.",
    ],
  },

  "understanding-dimensionality-reduction-visually": {
    slug: "understanding-dimensionality-reduction-visually",
    title: "Understanding dimensionality reduction visually",
    introduction:
      "Dimensionality reduction compresses information by dropping dimensions that contribute the least to separating points. Visualizing this process across 3D to 2D and 2D to 1D clarifies the geometry of projection.",
    objectives: [
      "Visualize orthogonal projection from 2D onto a 1D line.",
      "Observe how different projection angles preserve or collapse point separation.",
      "Trace the projection from 3D ambient space onto a 2D optimal plane.",
      "Understand why perpendicular projection minimizes distortion.",
    ],
    sections: [
      {
        title: "2D to 1D Projection",
        paragraphs: [
          "Consider ten points scattered along a diagonal line $y \\approx 2x$ in 2D space. If we project each point orthogonally onto the best-fit line:",
          "• Each point drops like a plumb line perpendicularly onto the axis.",
          "• The distances between points along the line remain large and distinct.",
          "• If we had instead projected onto the perpendicular axis, all ten points would clump together near the origin, destroying their distinct identities.",
        ],
      },
      {
        title: "3D to 2D Subspace Projection",
        paragraphs: [
          "In three dimensions ($x_1, x_2, x_3$), points may lie predominantly on a flat sheet tilted in space (like a piece of paper held at an angle).",
          "PCA identifies the two vectors $\\mathbf{w}_1$ and $\\mathbf{w}_2$ that span this tilted sheet. By projecting all points onto this 2D sheet, we capture virtually all data variation while dropping the third perpendicular coordinate, reducing 3 coordinates to 2 without losing meaningful structure.",
        ],
      },
    ],
    takeaways: [
      "Dimensionality reduction drops perpendiculars from points onto an optimal lower-dimensional subspace.",
      "Projecting onto high-variance directions preserves sample distinctness.",
      "Projecting onto low-variance directions collapses samples into indistinguishable clumps.",
    ],
  },

  "why-maximizing-variance-matters": {
    slug: "why-maximizing-variance-matters",
    title: "Why maximizing variance matters",
    introduction:
      "A core tenet of PCA is that variance equals information. Understanding why maximizing variance is a mathematically sound surrogate for preserving structure is fundamental to understanding the algorithm.",
    objectives: [
      "Understand why high variance captures statistical spread, not necessarily target relevance.",
      "Distinguish maximum-variance subspace optimality from pairwise-distance or neighborhood preservation.",
      "Learn the information-theoretic justification under Gaussian assumptions.",
      "Recognize with a practical classification example how low-variance features can carry critical signal.",
    ],
    sections: [
      {
        title: "Variance as a Spread Criterion (Not Predictive Importance)",
        paragraphs: [
          "If all observations share the exact same value for a feature (variance $\\sigma^2 = 0$), that feature has zero variation across samples. Conversely, high variance indicates wide numerical spread along a direction.",
          "However, **high variance does not automatically indicate high predictive importance**. Because PCA is strictly unsupervised and ignores any target label $y$, a high-variance direction may simply reflect uninformative measurement variation or confounders, whereas a subtle low-variance direction may cleanly separate classes.",
          "For example, consider predicting whether tumors are malignant ($y=1$) or benign ($y=0$) from two measurements: cell diameter variation across healthy demographics ($\\operatorname{Var}(X_1) = 100$, unrelated to malignancy) and a specialized nuclear enzyme ratio ($\\operatorname{Var}(X_2) = 0.04$, where benign cells cluster around $0.1$ and malignant cells cluster around $0.5$). Unsupervised PCA assigns $99.96\\%$ of total variance to $X_1$ and discards $X_2$ if truncated to $k = 1$, destroying classification accuracy.",
          "Under a multivariate Gaussian assumption $\\mathcal{N}(\\boldsymbol{\\mu}, \\Sigma)$, differential entropy is proportional to $\\ln \\det(\\Sigma)$, so retaining the top eigenvalues maximizes retained Gaussian differential entropy:",
        ],
        equations: [
          {
            label: "Differential Entropy of Multivariate Gaussian",
            tex: String.raw`H(X) = \frac{1}{2} \ln \left( (2\pi e)^p \det(\Sigma) \right) = \frac{1}{2} \sum_{j=1}^p \ln(\lambda_j) + \text{constant}`,
            caption:
              "Under Gaussian assumptions, retaining the largest eigenvalues $\\lambda_j$ maximizes retained differential entropy.",
          },
        ],
      },
      {
        title: "Subspace Optimality vs Pairwise Distance Preservation",
        paragraphs: [
          "By the **Eckart–Young–Mirsky theorem**, projecting centered data onto the top $k$ principal eigenvectors solves two equivalent optimization problems simultaneously: it **maximizes total retained variance** $\\operatorname{Tr}(W_k^\\top \\Sigma W_k)$ and **minimizes total squared reconstruction error** $\\|X_c - \\hat{X}_c\\|_F^2$ among all $k$-dimensional linear subspaces.",
          "Notice the critical distinction: PCA does **not** directly optimize the preservation of individual pairwise Euclidean distances or local neighborhoods. Algorithms designed explicitly for pairwise distances or neighborhood preservation—such as **Multidimensional Scaling (MDS)** (which minimizes pairwise distance stress), **t-SNE**, or **UMAP**—solve fundamentally different optimization objectives.",
        ],
        callout: {
          type: "misconception",
          title: "Variance ≠ Predictive Signal",
          text: "Always evaluate whether discarded low-variance components carry supervised predictive signal before dropping them in classification or regression pipelines.",
        },
      },
    ],
    takeaways: [
      "PCA maximizes retained variance and minimizes total squared reconstruction error $\\|X_c - \\hat{X}_c\\|_F^2$.",
      "High variance measures data spread, not supervised predictive relevance—low-variance features can be vital for classification.",
      "PCA finds the optimal linear subspace under the squared reconstruction-error criterion, rather than optimizing local neighborhoods or pairwise-distance stress like t-SNE, UMAP, or MDS.",
    ],
  },

  "principal-components": {
    slug: "principal-components",
    title: "Principal components",
    introduction:
      "The terminology surrounding 'principal components' is frequently confused in practice. It is essential to distinguish between the direction vector (eigenvector), the linear combination weights (loadings), and the transformed data coordinates (scores).",
    objectives: [
      "Define principal components formally and rigorously.",
      "Distinguish between principal component directions, loadings, and scores.",
      "Understand the sequential ordering: PC1 > PC2 > ... > PCp.",
      "Verify the zero-correlation property between distinct components.",
    ],
    sections: [
      {
        title: "Clarifying Terms: Directions, Loadings, and Scores",
        paragraphs: [
          "The terms **eigenvectors**, **loadings**, and **scores** refer to distinct mathematical objects and should not be used interchangeably:",
          "• **Principal Component Directions (Unit Eigenvectors $V$ / $\\mathbf{v}_j$)**: Unit-length vectors ($\\|\\mathbf{v}_j\\|_2 = 1$) in the original feature space $\\mathbb{R}^p$ defining the orthogonal principal axes. Each entry $v_{mj}$ measures the weight of feature $m$ on direction $j$.",
          "• **PCA Loadings ($L = V \\Lambda^{1/2}$ / $\\mathbf{l}_j = \\sqrt{\\lambda_j}\\mathbf{v}_j$)**: Describe how original features contribute to and correlate with principal components. When data is standardized (correlation PCA), $l_{mj} = \\sqrt{\\lambda_j}\\,v_{mj}$ equals the exact Pearson correlation between feature $m$ and principal component $j$. (Note: some texts refer to raw eigenvector entries $v_{mj}$ as 'unscaled loadings'—always check normalization.)",
          "• **PCA Scores ($T = X_c V$)**: The transformed coordinates of observations after projecting centered data $X_c \\in \\mathbb{R}^{n \\times p}$ onto the selected principal component directions $V_k \\in \\mathbb{R}^{p \\times k}$: $T = X_c V_k \\in \\mathbb{R}^{n \\times k}$.",
        ],
        equations: [
          {
            label: "Scores Transformation Matrix",
            tex: String.raw`T = X_c V_k`,
            where: [
              {
                symbol: String.raw`T \in \mathbb{R}^{n \times k}`,
                description:
                  "Matrix of principal component scores (coordinates of the $n$ projected observations).",
              },
              {
                symbol: String.raw`X_c \in \mathbb{R}^{n \times p}`,
                description: "Mean-centered data matrix.",
              },
              {
                symbol: String.raw`V_k \in \mathbb{R}^{p \times k}`,
                description:
                  "Matrix whose columns are the top $k$ orthonormal principal component directions (eigenvectors).",
              },
            ],
          },
        ],
      },
      {
        title: "Sequential Construction and Uncorrelatedness",
        paragraphs: [
          "Principal components are ordered strictly by the variance they capture:",
          "$$\\operatorname{Var}(Z_1) = \\lambda_1 \\ge \\operatorname{Var}(Z_2) = \\lambda_2 \\ge \\dots \\ge \\operatorname{Var}(Z_p) = \\lambda_p \\ge 0$$",
          "Every component score vector $Z_j$ is linearly uncorrelated with all other components $Z_m$ ($j \\neq m$), meaning $\\operatorname{Cov}(Z_j, Z_m) = 0$. Note that zero covariance guarantees **uncorrelatedness**, not general **statistical independence**, unless the variables are jointly Gaussian.",
        ],
      },
    ],
    takeaways: [
      "Principal directions are unit eigenvectors $\\mathbf{v}_j$ ($\\|\\mathbf{v}_j\\|_2 = 1$).",
      "Loadings describe feature contributions ($\\mathbf{l}_j = \\sqrt{\\lambda_j}\\mathbf{v}_j$ for standardized correlation-scale loadings).",
      "Scores $T = X_c V_k$ are the projected coordinates of observations in the principal component space.",
      "Component scores are linearly uncorrelated ($\\operatorname{Cov}(Z_j, Z_m) = 0$), which implies statistical independence only under joint Gaussianity.",
    ],
  },

  "finding-directions-of-maximum-variance": {
    slug: "finding-directions-of-maximum-variance",
    title: "Finding directions of maximum variance",
    introduction:
      "How do we mathematically find the first principal component? We formulate it as a constrained optimization problem and solve it using Lagrange multipliers, deriving the fundamental eigenvalue problem from first principles.",
    objectives: [
      "Formulate the variance of projected data as a quadratic form: $\\mathbf{w}^\\top \\Sigma \\mathbf{w}$.",
      "Set up the constrained optimization problem with unit norm constraint $\\|\\mathbf{w}\\|_2^2 = 1$.",
      "Construct the Lagrangian function $\\mathcal{L}(\\mathbf{w}, \\lambda)$.",
      "Solve for the stationary point to prove that $\\mathbf{w}$ must be an eigenvector of $\\Sigma$.",
    ],
    sections: [
      {
        title: "Step-by-Step Mathematical Derivation",
        paragraphs: [
          "Let $X_c \\in \\mathbb{R}^{n \\times p}$ be the mean-centered data matrix, and let $\\mathbf{w} \\in \\mathbb{R}^p$ be a unit direction vector ($\\mathbf{w}^\\top \\mathbf{w} = 1$).",
          "The projected coordinate vector is $\\mathbf{z} = X_c \\mathbf{w}$. Because $X_c$ has mean zero, the projected mean is also zero: $\\bar{z} = \\frac{1}{n} \\mathbf{1}^\\top X_c \\mathbf{w} = 0$.",
          "The sample variance of the projected data is the quadratic form governed by $\\Sigma$.",
          "To find $\\mathbf{w}$ that maximizes $\\mathbf{w}^\\top \\Sigma \\mathbf{w}$ subject to $\\mathbf{w}^\\top \\mathbf{w} = 1$, we construct the Lagrangian function with multiplier $\\lambda$.",
          "Differentiating $\\mathcal{L}$ with respect to $\\mathbf{w}$ using matrix calculus identities ($\\nabla_\\mathbf{w} (\\mathbf{w}^\\top \\Sigma \\mathbf{w}) = 2\\Sigma \\mathbf{w}$ and $\\nabla_\\mathbf{w} (\\mathbf{w}^\\top \\mathbf{w}) = 2\\mathbf{w}$) gives $2\\Sigma \\mathbf{w} - 2\\lambda \\mathbf{w} = \\mathbf{0}$, which simplifies to $\\Sigma \\mathbf{w} = \\lambda \\mathbf{w}$.",
          "To determine which eigenvector maximizes variance, substitute $\\Sigma \\mathbf{w} = \\lambda \\mathbf{w}$ back into the variance expression: $\\operatorname{Var}(\\mathbf{z}) = \\mathbf{w}^\\top \\Sigma \\mathbf{w} = \\lambda (\\mathbf{w}^\\top \\mathbf{w}) = \\lambda$. Therefore, the maximum possible projected variance equals $\\lambda_1$, the largest eigenvalue.",
        ],
        equations: [
          {
            label: "Variance as a Quadratic Form",
            tex: String.raw`\operatorname{Var}(\mathbf{z}) = \frac{1}{n-1} \mathbf{z}^\top \mathbf{z} = \frac{1}{n-1} (X_c \mathbf{w})^\top (X_c \mathbf{w}) = \mathbf{w}^\top \left( \frac{1}{n-1} X_c^\top X_c \right) \mathbf{w} = \mathbf{w}^\top \Sigma \mathbf{w}`,
            caption:
              "The projected variance is a quadratic form governed by the sample covariance matrix $\\Sigma$.",
          },
          {
            label: "The Lagrangian Function",
            tex: String.raw`\mathcal{L}(\mathbf{w}, \lambda) = \mathbf{w}^\top \Sigma \mathbf{w} - \lambda (\mathbf{w}^\top \mathbf{w} - 1)`,
            caption: "$\\lambda$ is the Lagrange multiplier enforcing the unit-length constraint.",
          },
          {
            label: "Stationary Point Eigen-System",
            tex: String.raw`\Sigma \mathbf{w} = \lambda \mathbf{w}`,
            caption:
              "This proves that any stationary direction $\\mathbf{w}$ must be an eigenvector of the covariance matrix $\\Sigma$.",
          },
        ],
      },
    ],
    takeaways: [
      "Projected variance is expressed as the quadratic form $\\mathbf{w}^\\top \\Sigma \\mathbf{w}$.",
      "The Lagrange multiplier derivation proves that stationary points are eigenvectors of $\\Sigma$.",
      "The captured variance directly equals the eigenvalue: $\\operatorname{Var}(\\mathbf{z}) = \\lambda$.",
      "PC1 aligns with the eigenvector associated with the maximum eigenvalue $\\lambda_1$.",
    ],
  },

  "understanding-orthogonal-directions": {
    slug: "understanding-orthogonal-directions",
    title: "Understanding orthogonal directions",
    introduction:
      "Once the first principal component is established, subsequent components must be chosen to capture maximal remaining variance while remaining strictly orthogonal to all prior components.",
    objectives: [
      "Derive the second principal component using two constraints: unit norm and orthogonality to PC1.",
      "Formulate the augmented Lagrangian with multiple multipliers.",
      "Prove that PC2 is the eigenvector corresponding to the second largest eigenvalue.",
      "Understand why orthogonality prevents informational redundancy.",
    ],
    sections: [
      {
        title: "Derivation of PC2 with Orthogonality Constraint",
        paragraphs: [
          "To find the second principal direction $\\mathbf{w}_2$, we maximize $\\mathbf{w}_2^\\top \\Sigma \\mathbf{w}_2$ subject to two constraints:",
          "1. Unit norm: $\\mathbf{w}_2^\\top \\mathbf{w}_2 = 1$",
          "2. Orthogonality to $\\mathbf{w}_1$: $\\mathbf{w}_2^\\top \\mathbf{w}_1 = 0$",
          "The Lagrangian with multipliers $\\lambda$ and $\\phi$ is:",
          "$$\\mathcal{L}(\\mathbf{w}_2, \\lambda, \\phi) = \\mathbf{w}_2^\\top \\Sigma \\mathbf{w}_2 - \\lambda (\\mathbf{w}_2^\\top \\mathbf{w}_2 - 1) - \\phi (\\mathbf{w}_2^\\top \\mathbf{w}_1)$$",
          "Taking the gradient with respect to $\\mathbf{w}_2$ and setting to zero:",
          "$$2\\Sigma \\mathbf{w}_2 - 2\\lambda \\mathbf{w}_2 - \\phi \\mathbf{w}_1 = \\mathbf{0}$$",
        ],
      },
      {
        title: "Proving the Orthogonality Multiplier Vanishes",
        paragraphs: [
          "Pre-multiply the gradient equation by $\\mathbf{w}_1^\\top$:",
          "$$2\\mathbf{w}_1^\\top \\Sigma \\mathbf{w}_2 - 2\\lambda (\\mathbf{w}_1^\\top \\mathbf{w}_2) - \\phi (\\mathbf{w}_1^\\top \\mathbf{w}_1) = 0$$",
          "Since $\\mathbf{w}_1^\\top \\mathbf{w}_2 = 0$ and $\\mathbf{w}_1^\\top \\mathbf{w}_1 = 1$:",
          "$$2\\mathbf{w}_1^\\top \\Sigma \\mathbf{w}_2 - \\phi = 0 \\implies \\phi = 2\\mathbf{w}_1^\\top \\Sigma \\mathbf{w}_2$$",
          "Because $\\Sigma$ is symmetric and $\\Sigma \\mathbf{w}_1 = \\lambda_1 \\mathbf{w}_1$:",
          "$$\\mathbf{w}_1^\\top \\Sigma \\mathbf{w}_2 = (\\Sigma \\mathbf{w}_1)^\\top \\mathbf{w}_2 = (\\lambda_1 \\mathbf{w}_1)^\\top \\mathbf{w}_2 = \\lambda_1 (\\mathbf{w}_1^\\top \\mathbf{w}_2) = 0$$",
          "Therefore $\\phi = 0$! The gradient equation reduces to:",
          "$$\\Sigma \\mathbf{w}_2 = \\lambda \\mathbf{w}_2$$",
          "Thus $\\mathbf{w}_2$ is also an eigenvector of $\\Sigma$. To maximize variance, we choose the eigenvector corresponding to the second largest eigenvalue $\\lambda_2$.",
        ],
      },
    ],
    takeaways: [
      "PC2 is constrained to be orthogonal to PC1: $\\mathbf{w}_2^\\top \\mathbf{w}_1 = 0$.",
      "The Lagrange multiplier for orthogonality naturally vanishes ($\\phi = 0$).",
      "All principal components are orthogonal eigenvectors of $\\Sigma$ ordered by eigenvalues.",
    ],
  },

  "geometric-interpretation-of-pca": {
    slug: "geometric-interpretation-of-pca",
    title: "Geometric interpretation of PCA",
    introduction:
      "Geometrically, the covariance matrix defines a hyper-ellipsoid of constant Mahalanobis distance. PCA fits this ellipsoid to the data point cloud, with eigenvectors pointing along the principal axes and eigenvalues determining their squared lengths.",
    objectives: [
      "Visualize covariance contours as multi-dimensional hyper-ellipsoids.",
      "Connect eigenvalues to the lengths of the semi-major and semi-minor axes.",
      "Interpret Mahalanobis distance in the principal coordinate system.",
      "Visualize the whitening transformation.",
    ],
    sections: [
      {
        title: "The Covariance Ellipsoid",
        paragraphs: [
          "For a multivariate normal distribution $\\mathcal{N}(\\boldsymbol{\\mu}, \\Sigma)$, contours of constant probability density form a hyper-ellipsoid centered at $\\boldsymbol{\\mu}$.",
          "The geometry of this ellipsoid is entirely governed by the eigen-decomposition $\\Sigma = W \\Lambda W^\\top$:",
          "• The principal axes of the ellipsoid point precisely in the directions of eigenvectors $\\mathbf{w}_1, \\mathbf{w}_2, \\dots, \\mathbf{w}_p$.",
          "• The half-lengths of the principal axes are proportional to the standard deviations $\\sqrt{\\lambda_1}, \\sqrt{\\lambda_2}, \\dots, \\sqrt{\\lambda_p}$.",
        ],
        equations: [
          {
            label: "Mahalanobis Distance Ellipsoid Equation",
            tex: String.raw`(\mathbf{x} - \boldsymbol{\mu})^\top \Sigma^{-1} (\mathbf{x} - \boldsymbol{\mu}) = c^2`,
            caption: "This equation defines a hyper-ellipsoid centered at $\\boldsymbol{\\mu}$.",
          },
        ],
      },
      {
        title: "PCA Whitening",
        paragraphs: [
          "A related geometric transformation is **PCA Whitening**. After projecting data onto the principal components $Z = X_c W$, we divide each component by its standard deviation $\\sqrt{\\lambda_j}$:",
          "$$Z_{\\text{white}} = X_c W \\Lambda^{-1/2}$$",
          "This scales the ellipsoid into a sphere whose sample covariance matrix is the identity matrix $I$. Every direction now has unit variance and zero linear correlation.",
        ],
      },
    ],
    takeaways: [
      "Data covariance forms a hyper-ellipsoid in $p$-dimensional space.",
      "Eigenvectors give the directions of the semi-axes; $\\sqrt{\\lambda_j}$ determine the semi-axis lengths.",
      "Whitening rescales components by $1 / \\sqrt{\\lambda_j}$, giving each component unit sample variance.",
    ],
  },

  "projection-of-data-points": {
    slug: "projection-of-data-points",
    title: "Projection of data points",
    introduction:
      "Projection translates geometric concepts into concrete numerical coordinates. Understanding how individual data points are projected onto principal axes and how reconstruction works clarifies the reversible nature of PCA.",
    objectives: [
      "Compute projected coordinates (scores) for specific numerical observations.",
      "Understand the projection matrix $P_k = W_k W_k^\\top$.",
      "Compute reconstructed points $\\hat{\\mathbf{x}}$ in original feature space.",
      "Calculate the residual error vector $\\mathbf{e} = \\mathbf{x} - \\hat{\\mathbf{x}}$.",
    ],
    sections: [
      {
        title: "Projection Matrix Formulation",
        paragraphs: [
          "When projecting a centered sample $\\mathbf{x}_c \\in \\mathbb{R}^p$ onto a $k$-dimensional subspace spanned by orthonormal eigenvectors $W_k = [\\mathbf{w}_1, \\dots, \\mathbf{w}_k]$:",
          "1. The $k$-dimensional coordinate vector is $\\mathbf{z} = W_k^\\top \\mathbf{x}_c \\in \\mathbb{R}^k$.",
          "2. The reconstructed point back in original $p$-dimensional space is:",
          "$$\\hat{\\mathbf{x}}_c = W_k \\mathbf{z} = W_k (W_k^\\top \\mathbf{x}_c) = (W_k W_k^\\top) \\mathbf{x}_c = P_k \\mathbf{x}_c$$",
        ],
        equations: [
          {
            label: "Subspace Projection Operator",
            tex: String.raw`P_k = W_k W_k^\top \in \mathbb{R}^{p \times p}`,
            caption:
              "$P_k$ is a symmetric, idempotent matrix ($P_k^2 = P_k$) that projects any vector in $\\mathbb{R}^p$ onto the $k$-dimensional principal subspace.",
          },
        ],
      },
      {
        title: "Numerical Example",
        paragraphs: [
          "Suppose a centered 2D point is $\\mathbf{x}_c = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$, and the first principal unit eigenvector is $\\mathbf{w}_1 = \\begin{pmatrix} 0.8 \\\\ 0.6 \\end{pmatrix}$.",
          "• The 1D score is: $z_1 = \\mathbf{w}_1^\\top \\mathbf{x}_c = (0.8)(2) + (0.6)(1) = 1.6 + 0.6 = 2.2$.",
          "• The reconstructed 2D point is: $\\hat{\\mathbf{x}}_c = z_1 \\mathbf{w}_1 = 2.2 \\begin{pmatrix} 0.8 \\\\ 0.6 \\end{pmatrix} = \\begin{pmatrix} 1.76 \\\\ 1.32 \\end{pmatrix}$.",
          "• The residual error vector is: $\\mathbf{e} = \\mathbf{x}_c - \\hat{\\mathbf{x}}_c = \\begin{pmatrix} 2 - 1.76 \\\\ 1 - 1.32 \\end{pmatrix} = \\begin{pmatrix} 0.24 \\\\ -0.32 \\end{pmatrix}$.",
          "Notice $\\mathbf{w}_1^\\top \\mathbf{e} = (0.8)(0.24) + (0.6)(-0.32) = 0.192 - 0.192 = 0$. The reconstruction error is strictly perpendicular to the projection line!",
        ],
      },
    ],
    takeaways: [
      "Forward score: $\\mathbf{z} = W_k^\\top \\mathbf{x}_c$. Backward reconstruction: $\\hat{\\mathbf{x}}_c = W_k \\mathbf{z}$.",
      "$P_k = W_k W_k^\\top$ is the orthogonal projection operator onto the principal subspace.",
      "The reconstruction error vector $\\mathbf{e} = \\mathbf{x}_c - \\hat{\\mathbf{x}}_c$ is guaranteed to be orthogonal to the projection subspace.",
    ],
  },

  "information-loss-during-dimensionality-reduction": {
    slug: "information-loss-during-dimensionality-reduction",
    title: "Information loss during dimensionality reduction",
    introduction:
      "When we discard $p - k$ principal components, we discard the variance associated with those axes. Quantifying this information loss via explained variance and Frobenius reconstruction error allows engineers to balance data compression against signal fidelity.",
    objectives: [
      "Quantify information loss in terms of discarded eigenvalues.",
      "Distinguish Explained Variance Ratio (relative share) from Reconstruction Error ($\\|X_c - \\hat{X}_c\\|_F^2$).",
      "Prove that Frobenius reconstruction error equals $(n - 1)$ times the sum of discarded eigenvalues.",
      "Analyze how reducing $k$ affects both retained variance and reconstruction quality.",
    ],
    sections: [
      {
        title: "Explained Variance vs Information Loss",
        paragraphs: [
          "Let the total variance of the dataset be $V_{\\text{total}} = \\sum_{j=1}^p \\lambda_j = \\operatorname{tr}(\\Sigma)$. When retaining the top $k$ components, the retained variance share is $\\text{Cumulative EVR}(k) = \\frac{\\sum_{j=1}^k \\lambda_j}{\\sum_{j=1}^p \\lambda_j}$, and the discarded variance fraction is:",
        ],
        equations: [
          {
            label: "Information Loss Proportion",
            tex: String.raw`\text{Loss} = 1 - \sum_{i=1}^k \operatorname{EVR}_i = \frac{\sum_{j=k+1}^p \lambda_j}{\sum_{j=1}^p \lambda_j}`,
            caption:
              "Information loss is the ratio of discarded eigenvalues to the total sum of all eigenvalues.",
          },
        ],
      },
      {
        title: "Reconstruction Error Equivalence",
        paragraphs: [
          "Whereas **Explained Variance Ratio** is a dimensionless normalized proportion in $[0, 1]$, **Reconstruction Error** measures absolute geometric discrepancy in original squared feature units using the squared Frobenius norm $\\|X_c - \\hat{X}_c\\|_F^2$:",
          "$$\\|X_c - \\hat{X}_c\\|_F^2 = \\sum_{i=1}^n \\|\\mathbf{x}_{i,c} - \\hat{\\mathbf{x}}_{i,c}\\|_2^2 = (n - 1) \\sum_{j=k+1}^p \\lambda_j$$",
          "Equivalently, dividing by $n - 1$ recovers the sum of discarded eigenvalues ($\\sum_{j=k+1}^p \\lambda_j$), and dividing by $n$ gives the sample Mean Squared Error ($\\text{MSE} = \\frac{n-1}{n}\\sum_{j=k+1}^p \\lambda_j$). Reducing $k$ monotonically decreases $\\text{Cumulative EVR}(k)$ and increases reconstruction error, until $k = p$ yields exact zero reconstruction error.",
        ],
      },
    ],
    takeaways: [
      "Discarded variance proportion equals $1 - \\operatorname{Cumulative\\ EVR}(k) = \\frac{\\sum_{j=k+1}^p \\lambda_j}{\\sum_{i=1}^p \\lambda_i}$.",
      "Total squared reconstruction error is $\\|X_c - \\hat{X}_c\\|_F^2 = (n - 1)\\sum_{j=k+1}^p \\lambda_j$.",
      "Maximizing retained variance and minimizing Frobenius reconstruction error are mathematically equivalent.",
    ],
  },

  "explained-variance": {
    slug: "explained-variance",
    title: "Explained variance",
    introduction:
      "Explained variance measures the absolute amount of variance captured by each principal component. It is measured in the squared units of the feature space and equals the corresponding eigenvalue.",
    objectives: [
      "Define explained variance mathematically.",
      "Understand the equality between explained variance and eigenvalue: $\\operatorname{Var}(Z_j) = \\lambda_j$.",
      "Verify the conservation of total variance: sum of eigenvalues equals trace of covariance matrix.",
      "Interpret explained variance across unscaled vs standardized datasets.",
    ],
    sections: [
      {
        title: "Definition and Conservation of Total Variance",
        paragraphs: [
          "For the $j$-th principal component $\\mathbf{z}_j = X_c \\mathbf{w}_j$, its sample variance is:",
          "$$\\operatorname{Var}(Z_j) = \\frac{1}{n-1} \\mathbf{z}_j^\\top \\mathbf{z}_j = \\mathbf{w}_j^\\top \\Sigma \\mathbf{w}_j = \\lambda_j$$",
          "Because the trace of a matrix is invariant under cyclic permutations and orthogonal similarity transformations:",
        ],
        equations: [
          {
            label: "Conservation of Total Variance",
            tex: String.raw`\operatorname{tr}(\Sigma) = \sum_{j=1}^p \operatorname{Var}(X_j) = \operatorname{tr}(W \Lambda W^\top) = \operatorname{tr}(\Lambda W^\top W) = \operatorname{tr}(\Lambda) = \sum_{j=1}^p \lambda_j`,
            caption:
              "The total variance in the original features is completely conserved across all $p$ principal components. PCA redistributes variance; it does not create or destroy it.",
          },
        ],
      },
    ],
    takeaways: [
      "Explained variance of component $j$ equals eigenvalue $\\lambda_j$.",
      "Total variance is conserved: $\\sum \\operatorname{Var}(X_j) = \\sum \\lambda_j$.",
      "For standardized data, each original feature has variance $1$, so total variance equals $p$.",
    ],
  },

  "explained-variance-ratio": {
    slug: "explained-variance-ratio",
    title: "Explained variance ratio",
    introduction:
      "The Explained Variance Ratio (EVR) normalizes individual eigenvalues by total variance, expressing each component's contribution as a percentage between 0% and 100%.",
    objectives: [
      "Calculate individual Explained Variance Ratio (EVR).",
      "Calculate Cumulative Explained Variance Ratio.",
      "Interpret EVR in both tabular and graphical contexts.",
      "Use EVR to justify dimensionality reduction thresholds.",
    ],
    sections: [
      {
        title: "Formulas and Definitions",
        paragraphs: [
          "The individual Explained Variance Ratio for component $j$ measures its fractional contribution to total variance.",
          "The cumulative explained variance ratio for the first $k$ components indicates total preserved information.",
        ],
        equations: [
          {
            label: "Individual Explained Variance Ratio",
            tex: String.raw`\operatorname{EVR}_i = \frac{\lambda_i}{\sum_{j=1}^p \lambda_j} = \frac{\lambda_i}{\operatorname{tr}(\Sigma)} \in [0, 1]`,
            caption:
              "$\\operatorname{EVR}_i$ represents the fraction of total dataset variance captured by component $i$.",
          },
          {
            label: "Cumulative Explained Variance Ratio",
            tex: String.raw`\operatorname{Cumulative\_EVR}(k) = \sum_{i=1}^k \operatorname{EVR}_i = \frac{\sum_{i=1}^k \lambda_i}{\sum_{j=1}^p \lambda_j}`,
            caption:
              "Cumulative EVR indicates the total proportion of variance retained when reducing from $p$ dimensions to $k$ dimensions.",
          },
        ],
      },
      {
        title: "Example Calculation",
        paragraphs: [
          "Suppose a 4-feature dataset yields eigenvalues $\\lambda = [4.22, 0.24, 0.08, 0.02]$.",
          "• Total variance $= 4.22 + 0.24 + 0.08 + 0.02 = 4.56$.",
          "• $\\operatorname{EVR}_1 = 4.22 / 4.56 \\approx 0.9254$ ($92.54\\%$).",
          "• $\\operatorname{EVR}_2 = 0.24 / 4.56 \\approx 0.0526$ ($5.26\\%$).",
          "• $\\operatorname{Cumulative\\_EVR}(2) = (4.22 + 0.24) / 4.56 \\approx 0.9781$ ($97.81\\%$).",
          "By retaining just 2 components ($k = 2$), we preserve $97.81\\%$ of total variance while halving the feature dimension from $4$ to $2$.",
        ],
      },
    ],
    takeaways: [
      "EVR normalizes eigenvalues by total variance to represent percentage of variance captured.",
      "Cumulative EVR sums individual ratios to measure total preserved variance for $k$ components.",
      "EVR provides a quantitative basis for dimensionality reduction thresholds alongside downstream validation.",
    ],
  },

  "choosing-the-number-of-components": {
    slug: "choosing-the-number-of-components",
    title: "Choosing the number of components",
    introduction:
      "Selecting the number of principal components $k$ is one of the most critical decisions when applying PCA. We examine four systematic criteria—including Scree Plots, Cumulative EVR, Kaiser–Guttman, and Cross-Validation—and explain why visual elbow heuristics require caution.",
    objectives: [
      "Construct and interpret a Scree Plot to locate candidate elbow points.",
      "Understand why the elbow method is subjective when eigenvalue decay is smooth.",
      "Apply cumulative explained variance thresholds (e.g., $90\\%$ or $95\\%$) and the Kaiser–Guttman rule.",
      "Use downstream model cross-validation to select $k$ empirically for supervised tasks.",
    ],
    sections: [
      {
        title: "The Four Standard Selection Criteria",
        paragraphs: [
          "1. **The Scree Plot (Elbow Method)**: Plot the eigenvalues $\\lambda_j$ (or $\\operatorname{EVR}_j$) in descending order against component index $j$. Look for an 'elbow' where a sharp drop transitions into a flat tail ('scree'). **Subjectivity warning:** Real-world datasets often display a smooth exponential decay with no sharp bend, or multiple subtle bends, causing different analysts to disagree on the cutoff.",
          "2. **Cumulative Explained Variance Threshold**: Set a target variance retention bound (commonly $80\\%$, $90\\%$, or $95\\%$). Choose the smallest integer $k$ satisfying $\\operatorname{Cumulative\\ EVR}(k) \\ge \\text{Threshold}$.",
          "3. **Kaiser–Guttman Rule**: Strictly for standardized correlation-based PCA, each feature has unit variance ($1.0$). The Kaiser rule retains components with $\\lambda_j > 1$, reasoning they explain more variance than a single raw standardized variable.",
          "4. **Downstream Cross-Validation**: When PCA precedes a supervised model (e.g., Logistic Regression or Ridge), treat $k$ as a hyperparameter and optimize out-of-fold validation error directly.",
        ],
      },
      {
        title: "Worked Scree Numerical Example",
        paragraphs: [
          "Consider a standardized 5-feature survey ($p = 5$, total variance $= 5.00$) yielding sorted eigenvalues $\\lambda = [2.65, 1.35, 0.55, 0.28, 0.17]$:",
        ],
        tables: [
          {
            caption:
              "Scree eigenvalues, individual EVR, and cumulative EVR for the 5-feature example.",
            headers: [
              "Component",
              "Eigenvalue ($\\lambda_i$)",
              "Individual EVR",
              "Cumulative EVR",
              "Criterion Assessment",
            ],
            rows: [
              ["PC1", "2.65", "53.0%", "53.0%", "Dominant factor ($\\lambda_1 > 1$)"],
              [
                "PC2",
                "1.35",
                "27.0%",
                "80.0%",
                "Second strong factor ($\\lambda_2 > 1$, clear $80\\%$ cutoff)",
              ],
              [
                "PC3",
                "0.55",
                "11.0%",
                "91.0%",
                "Moderate drop—needed to reach $90\\%$ cumulative EVR",
              ],
              ["PC4", "0.28", "5.6%", "96.6%", "Shallow tail—needed for $95\\%$ cumulative EVR"],
              ["PC5", "0.17", "3.4%", "100.0%", "Residual minor variance"],
            ],
          },
        ],
        callout: {
          type: "note",
          title: "Why Criteria Can Disagree",
          text: "Both the Kaiser rule ($\\lambda > 1$) and an $80\\%$ cumulative threshold suggest $k = 2$, whereas a $90\\%$ cumulative threshold requires $k = 3$ and visually inspecting the curve reveals drops at both $j=2$ and $j=3$. Combine cumulative EVR with cross-validation whenever downstream prediction accuracy matters.",
        },
      },
    ],
    takeaways: [
      "Scree plots visualize eigenvalue decay; the elbow marks where slopes flatten, though gradual curves make elbow selection subjective.",
      "Cumulative variance thresholds (e.g., $90\\%$–$95\\%$) give transparent retention guarantees.",
      "Kaiser–Guttman ($\\lambda_j > 1$) applies only to correlation-based (standardized) PCA.",
      "Cross-validation is the gold standard for choosing $k$ when feeding a supervised predictor.",
    ],
  },
};
