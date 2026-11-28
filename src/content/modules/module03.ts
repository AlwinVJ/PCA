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
      "Examine the relationship between variance and information content.",
      "Understand how maximizing variance preserves relative pairwise distances.",
      "Learn the information-theoretic justification for variance preservation.",
      "Recognize the fundamental limitation: variance is not always predictive of external labels.",
    ],
    sections: [
      {
        title: "Variance as Information Capacity",
        paragraphs: [
          "If all observations have the exact same value for a feature (e.g., every patient has blood oxygen $= 98\\%$), that feature has variance $\\sigma^2 = 0$. It communicates zero bits of differential information.",
          "Conversely, when a feature exhibits high variance, observations are widely separated, allowing us to discriminate between different individuals.",
          "Under a Gaussian distribution assumption $\\mathcal{N}(\\boldsymbol{\\mu}, \\Sigma)$, the differential entropy (information content) is directly proportional to the logarithm of the determinant of the covariance matrix:",
        ],
        equations: [
          {
            label: "Differential Entropy of Multivariate Gaussian",
            tex: String.raw`H(X) = \frac{1}{2} \ln \left( (2\pi e)^p \det(\Sigma) \right) = \frac{1}{2} \sum_{j=1}^p \ln(\lambda_j) + \text{constant}`,
            caption:
              "Maximizing captured eigenvalues \\lambda_j directly maximizes the entropy (information content) retained in the projection.",
          },
        ],
      },
      {
        title: "Preserving Pairwise Euclidean Distances",
        paragraphs: [
          "By the Eckart-Young-Mirsky theorem, projecting data onto the subspace spanned by the top $k$ principal components provides the best possible rank-$k$ approximation of the original pairwise distance matrix in the Frobenius norm.",
        ],
      },
    ],
    takeaways: [
      "Features with zero variance convey zero discriminatory information.",
      "Under Gaussian assumptions, maximizing captured variance maximizes information entropy.",
      "PCA preserves original pairwise Euclidean distances better than any other linear rank-k projection.",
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
          "• **Principal Direction (Eigenvector $\\mathbf{w}_j$)**: A unit vector in $\\mathbb{R}^p$ defining the $j$-th axis in the original feature space: $\\|\\mathbf{w}_j\\|_2 = 1$.",
          "• **Component Loadings ($\\mathbf{l}_j$)**: The eigenvector scaled by the standard deviation of that component: $\\mathbf{l}_j = \\sqrt{\\lambda_j} \\mathbf{w}_j$. Loadings equal the Pearson correlation between original features and the component (for standardized data).",
          "• **Component Scores ($\\mathbf{z}_j$)**: The actual coordinates of the data points along the new axis: $\\mathbf{z}_j = X_c \\mathbf{w}_j \\in \\mathbb{R}^n$.",
        ],
      },
      {
        title: "Sequential Construction",
        paragraphs: [
          "Principal components are ordered strictly by the variance they capture:",
          "$$\\operatorname{Var}(Z_1) = \\lambda_1 \\ge \\operatorname{Var}(Z_2) = \\lambda_2 \\ge \\dots \\ge \\operatorname{Var}(Z_p) = \\lambda_p \\ge 0$$",
          "Every component $Z_j$ is completely uncorrelated with all other components $Z_m$ ($j \\neq m$), meaning $\\operatorname{Cov}(Z_j, Z_m) = 0$.",
        ],
      },
    ],
    takeaways: [
      "Principal directions are unit eigenvectors w_j.",
      "Loadings represent correlations between features and components: l_j = \\sqrt{\\lambda_j} w_j.",
      "Scores are the new projected data coordinates: z = X_c w.",
      "Components are ranked in descending order of explained variance.",
    ],
  },

  "finding-directions-of-maximum-variance": {
    slug: "finding-directions-of-maximum-variance",
    title: "Finding directions of maximum variance",
    introduction:
      "How do we mathematically find the first principal component? We formulate it as a constrained optimization problem and solve it using Lagrange multipliers, deriving the fundamental eigenvalue problem from first principles.",
    objectives: [
      "Formulate the variance of projected data as a quadratic form: w^T \\Sigma w.",
      "Set up the constrained optimization problem with unit norm constraint ||w||^2 = 1.",
      "Construct the Lagrangian function L(w, \\lambda).",
      "Solve for the stationary point to prove that w must be an eigenvector of \\Sigma.",
    ],
    sections: [
      {
        title: "Step-by-Step Mathematical Derivation",
        paragraphs: [
          "Let $X_c \\in \\mathbb{R}^{n \\times p}$ be the mean-centered data matrix, and let $\\mathbf{w} \\in \\mathbb{R}^p$ be a unit direction vector ($\\mathbf{w}^\\top \\mathbf{w} = 1$).",
          "The projected coordinate vector is $\\mathbf{z} = X_c \\mathbf{w}$. Because $X_c$ has mean zero, the projected mean is also zero: $\\bar{z} = \\frac{1}{n} \\mathbf{1}^\\top X_c \\mathbf{w} = 0$.",
          "The sample variance of the projected data is the quadratic form governed by \\Sigma.",
          "To find $\\mathbf{w}$ that maximizes $\\mathbf{w}^\\top \\Sigma \\mathbf{w}$ subject to $\\mathbf{w}^\\top \\mathbf{w} = 1$, we construct the Lagrangian function with multiplier $\\lambda$.",
          "Differentiating $\\mathcal{L}$ with respect to $\\mathbf{w}$ using matrix calculus identities ($\\nabla_\\mathbf{w} (\\mathbf{w}^\\top \\Sigma \\mathbf{w}) = 2\\Sigma \\mathbf{w}$ and $\\nabla_\\mathbf{w} (\\mathbf{w}^\\top \\mathbf{w}) = 2\\mathbf{w}$) gives $2\\Sigma \\mathbf{w} - 2\\lambda \\mathbf{w} = \\mathbf{0}$, which simplifies to $\\Sigma \\mathbf{w} = \\lambda \\mathbf{w}$.",
          "To determine which eigenvector maximizes variance, substitute $\\Sigma \\mathbf{w} = \\lambda \\mathbf{w}$ back into the variance expression: $\\operatorname{Var}(\\mathbf{z}) = \\mathbf{w}^\\top \\Sigma \\mathbf{w} = \\lambda (\\mathbf{w}^\\top \\mathbf{w}) = \\lambda$. Therefore, the maximum possible projected variance equals $\\lambda_1$, the largest eigenvalue.",
        ],
        equations: [
          {
            label: "Variance as a Quadratic Form",
            tex: String.raw`\operatorname{Var}(\mathbf{z}) = \frac{1}{n-1} \mathbf{z}^\top \mathbf{z} = \frac{1}{n-1} (X_c \mathbf{w})^\top (X_c \mathbf{w}) = \mathbf{w}^\top \left( \frac{1}{n-1} X_c^\top X_c \right) \mathbf{w} = \mathbf{w}^\top \Sigma \mathbf{w}`,
            caption:
              "The projected variance is a quadratic form governed by the sample covariance matrix \\Sigma.",
          },
          {
            label: "The Lagrangian Function",
            tex: String.raw`\mathcal{L}(\mathbf{w}, \lambda) = \mathbf{w}^\top \Sigma \mathbf{w} - \lambda (\mathbf{w}^\top \mathbf{w} - 1)`,
            caption: "\\lambda is the Lagrange multiplier enforcing the unit-length constraint.",
          },
          {
            label: "Stationary Point Eigen-System",
            tex: String.raw`\Sigma \mathbf{w} = \lambda \mathbf{w}`,
            caption:
              "This proves that any stationary direction w must be an eigenvector of the covariance matrix \\Sigma.",
          },
        ],
      },
    ],
    takeaways: [
      "Projected variance is expressed as the quadratic form w^T \\Sigma w.",
      "The Lagrange multiplier derivation proves that stationary points are eigenvectors of \\Sigma.",
      "The captured variance directly equals the eigenvalue: Var(z) = \\lambda.",
      "PC1 is the eigenvector associated with the maximum eigenvalue \\lambda_1.",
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
      "PC2 is constrained to be orthogonal to PC1: w_2^T w_1 = 0.",
      "The Lagrange multiplier for orthogonality naturally vanishes (\\phi = 0).",
      "All principal components are orthogonal eigenvectors of \\Sigma ordered by eigenvalues.",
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
            caption: "This equation defines a hyper-ellipsoid centered at \\boldsymbol{\\mu}.",
          },
        ],
      },
      {
        title: "PCA Whitening",
        paragraphs: [
          "A related geometric transformation is **PCA Whitening**. After projecting data onto the principal components $Z = X_c W$, we divide each component by its standard deviation $\\sqrt{\\lambda_j}$:",
          "$$Z_{\\text{white}} = X_c W \\Lambda^{-1/2}$$",
          "This scales the ellipsoid into a perfect sphere whose covariance matrix is the identity matrix $I$. Every direction now has variance 1 and zero correlation.",
        ],
      },
    ],
    takeaways: [
      "Data covariance forms a hyper-ellipsoid in p-dimensional space.",
      "Eigenvectors are the directions of the semi-axes; \\sqrt{\\lambda_j} are the semi-axis lengths.",
      "Whitening rescales components by 1 / \\sqrt{\\lambda_j}, turning the data ellipsoid into a unit sphere.",
    ],
  },

  "projection-of-data-points": {
    slug: "projection-of-data-points",
    title: "Projection of data points",
    introduction:
      "Projection translates geometric concepts into concrete numerical coordinates. Understanding how individual data points are projected onto principal axes and how reconstruction works clarifies the reversible nature of PCA.",
    objectives: [
      "Compute projected coordinates (scores) for specific numerical observations.",
      "Understand the projection matrix P_k = W_k W_k^T.",
      "Compute reconstructed points \\hat{x} in original feature space.",
      "Calculate the residual error vector e = x - \\hat{x}.",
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
              "P_k is a symmetric, idempotent matrix (P_k^2 = P_k) that projects any vector in \\mathbb{R}^p onto the k-dimensional principal subspace.",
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
      "Forward score: z = W_k^T x_c. Backward reconstruction: \\hat{x}_c = W_k z.",
      "P_k = W_k W_k^T is the orthogonal projection operator onto the principal subspace.",
      "The reconstruction error vector e = x_c - \\hat{x}_c is guaranteed to be orthogonal to the projection subspace.",
    ],
  },

  "information-loss-during-dimensionality-reduction": {
    slug: "information-loss-during-dimensionality-reduction",
    title: "Information loss during dimensionality reduction",
    introduction:
      "When we discard $p - k$ principal components, we discard the variance associated with those axes. Quantifying this information loss allows engineers to balance data compression against signal fidelity.",
    objectives: [
      "Quantify information loss in terms of discarded eigenvalues.",
      "Formulate Mean Squared Reconstruction Error (MSRE).",
      "Prove that MSRE equals the sum of discarded eigenvalues.",
      "Analyze the trade-off between dimensionality reduction and accuracy.",
    ],
    sections: [
      {
        title: "Mathematical Formulation of Information Loss",
        paragraphs: [
          "Let the total variance of the dataset be $V_{\\text{total}} = \\sum_{j=1}^p \\lambda_j = \\operatorname{tr}(\\Sigma)$.",
          "When retaining the top $k$ components, the retained variance is $V_k = \\sum_{j=1}^k \\lambda_j$. The information loss is the discarded variance:",
        ],
        equations: [
          {
            label: "Information Loss Proportion",
            tex: String.raw`\text{Loss} = 1 - \frac{\sum_{j=1}^k \lambda_j}{\sum_{j=1}^p \lambda_j} = \frac{\sum_{j=k+1}^p \lambda_j}{\sum_{j=1}^p \lambda_j}`,
            caption:
              "Information loss is the ratio of discarded eigenvalues to the total sum of all eigenvalues.",
          },
        ],
      },
      {
        title: "Reconstruction Error Equivalence",
        paragraphs: [
          "The Mean Squared Reconstruction Error across all $n$ observations is:",
          "$$\\text{MSRE} = \\frac{1}{n-1} \\sum_{i=1}^n \\|\\mathbf{x}_{i,c} - \\hat{\\mathbf{x}}_{i,c}\\|^2 = \\sum_{j=k+1}^p \\lambda_j$$",
          "This mathematical identity shows that the average squared reconstruction error is exactly equal to the sum of the discarded eigenvalues. When discarded eigenvalues are tiny (close to 0), reconstruction error is negligible.",
        ],
      },
    ],
    takeaways: [
      "Information loss directly equals the sum of the discarded eigenvalues \\sum_{j=k+1}^p \\lambda_j.",
      "Mean squared reconstruction error is minimized by selecting the largest eigenvalues.",
      "Retaining components that account for 90-95% of total variance typically preserves the vast majority of useful signal.",
    ],
  },

  "explained-variance": {
    slug: "explained-variance",
    title: "Explained variance",
    introduction:
      "Explained variance measures the absolute amount of variance captured by each principal component. It is measured in the squared units of the feature space and equals the corresponding eigenvalue.",
    objectives: [
      "Define explained variance mathematically.",
      "Understand the equality between explained variance and eigenvalue: Var(Z_j) = \\lambda_j.",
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
              "The total variance in the original features is completely conserved across all p principal components. PCA redistributes variance; it does not create or destroy it.",
          },
        ],
      },
    ],
    takeaways: [
      "Explained variance of component j equals eigenvalue \\lambda_j.",
      "Total variance is preserved: \\sum Var(X_j) = \\sum \\lambda_j.",
      "For standardized data, each original feature has variance 1, so total variance equals p.",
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
            tex: String.raw`\operatorname{EVR}_j = \frac{\lambda_j}{\sum_{i=1}^p \lambda_i} = \frac{\lambda_j}{\operatorname{tr}(\Sigma)} \in [0, 1]`,
            caption:
              "EVR represents the fraction of total dataset variance captured by component j.",
          },
          {
            label: "Cumulative Explained Variance Ratio",
            tex: String.raw`\operatorname{Cumulative\_EVR}_k = \sum_{j=1}^k \operatorname{EVR}_j = \frac{\sum_{j=1}^k \lambda_j}{\sum_{i=1}^p \lambda_i}`,
            caption:
              "Cumulative EVR indicates the total proportion of variance retained when reducing from p dimensions to k dimensions.",
          },
        ],
      },
      {
        title: "Example Calculation",
        paragraphs: [
          "Suppose a 4-feature dataset (like Iris) yields eigenvalues $\\lambda = [4.22, 0.24, 0.08, 0.02]$.",
          "• Total variance $= 4.22 + 0.24 + 0.08 + 0.02 = 4.56$.",
          "• $\\operatorname{EVR}_1 = 4.22 / 4.56 = 0.9254$ ($92.54\\%$).",
          "• $\\operatorname{EVR}_2 = 0.24 / 4.56 = 0.0526$ ($5.26\\%$).",
          "• $\\operatorname{Cumulative\\_EVR}_2 = 92.54\\% + 5.26\\% = 97.80\\%$.",
          "By retaining just 2 components ($k = 2$), we preserve $97.8\\%$ of all information while halving the feature dimension from 4 to 2.",
        ],
      },
    ],
    takeaways: [
      "EVR normalizes eigenvalues by total variance to represent percentage of variance captured.",
      "Cumulative EVR sums individual ratios to measure total preserved variance for k components.",
      "EVR provides an objective basis for setting dimensionality reduction thresholds.",
    ],
  },

  "choosing-the-number-of-components": {
    slug: "choosing-the-number-of-components",
    title: "Choosing the number of components",
    introduction:
      "Selecting the number of principal components $k$ is one of the most critical decisions when applying PCA. We examine four systematic, industry-standard criteria for selecting an optimal $k$.",
    objectives: [
      "Construct and interpret a Scree Plot to find the elbow point.",
      "Apply cumulative explained variance thresholds (e.g., 90% or 95%).",
      "Understand the Kaiser-Guttman criterion (eigenvalue > 1 for standardized data).",
      "Use downstream model cross-validation to select k empirically.",
    ],
    sections: [
      {
        title: "The Four Standard Selection Criteria",
        paragraphs: [
          "1. **The Scree Plot (Elbow Method)**: Plot the eigenvalues $\\lambda_j$ against the component index $j$. Look for an 'elbow' where the steep decline flattens into a horizontal scree of negligible noise components. Retain components up to the elbow.",
          "2. **Cumulative Variance Threshold**: Set a target threshold for retained information (commonly $80\\%$, $90\\%$, or $95\\%$). Choose the smallest integer $k$ such that $\\operatorname{Cumulative\\_EVR}_k \\ge \\text{Threshold}$.",
          "3. **Kaiser-Guttman Rule**: For standardized data (correlation matrix), each original variable has variance 1. Any principal component with eigenvalue $\\lambda_j < 1$ explains less variance than a single raw feature. The Kaiser rule retains only components with $\\lambda_j > 1$.",
          "4. **Downstream Cross-Validation**: If PCA serves as a preprocessor for a supervised model (e.g., Ridge regression or Random Forest), treat $k$ as a hyperparameter and tune it using k-fold cross-validation.",
        ],
      },
    ],
    takeaways: [
      "Scree plots identify the elbow where eigenvalue drop-off transitions into noise.",
      "Cumulative variance thresholds (e.g. 95%) provide a guaranteed bound on information retention.",
      "Kaiser-Guttman rule retains components with \\lambda > 1 for standardized features.",
      "Cross-validation provides the most rigorous selection when PCA feeds a downstream predictive model.",
    ],
  },
};
