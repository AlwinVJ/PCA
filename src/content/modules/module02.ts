import type { LessonContent } from "../types";

export const module02Lessons: Record<string, LessonContent> = {
  "understanding-vectors": {
    slug: "understanding-vectors",
    title: "Understanding vectors",
    introduction:
      "Vectors are the foundational building blocks of linear algebra and machine learning. In PCA, an individual observation (such as a customer, a patient, or an image) is represented as a multidimensional vector in a feature space.",
    objectives: [
      "Understand vectors algebraically as ordered tuples and geometrically as directed arrows.",
      "Distinguish between row vectors and column vectors in data matrices.",
      "Represent multidimensional observations in Cartesian vector spaces.",
      "Understand the connection between vector coordinates and feature measurements.",
    ],
    sections: [
      {
        title: "Algebraic and Geometric Definitions",
        paragraphs: [
          "Algebraically, a vector $\\mathbf{x} \\in \\mathbb{R}^p$ is an ordered sequence of $p$ real numbers:",
          "Geometrically, a vector represents a directed line segment pointing from the coordinate origin $\\mathbf{0} = (0, 0, \\dots, 0)^\\top$ to the point $(x_1, x_2, \\dots, x_p)$. It possesses two fundamental invariant properties: **magnitude** (length) and **direction**.",
        ],
        equations: [
          {
            label: "Column Vector Representation",
            tex: String.raw`\mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_p \end{pmatrix} \in \mathbb{R}^{p \times 1}`,
            caption:
              "In linear algebra conventions, vectors are column vectors by default unless explicitly transposed.",
          },
        ],
      },
      {
        title: "Observations as Vectors in Feature Space",
        paragraphs: [
          "Consider a dataset where each sample is measured on $p$ variables (e.g., height, weight, age, blood pressure). Each sample $i$ is represented as a single vector $\\mathbf{x}_i \\in \\mathbb{R}^p$.",
          "A dataset of $n$ samples forms a collection of points scattered in $\\mathbb{R}^p$. PCA analyzes the geometric shape of this point cloud to find the axes along which the points are most dispersed.",
        ],
      },
    ],
    takeaways: [
      "A vector is an ordered tuple of numbers representing a point or directed arrow in p-dimensional space.",
      "By convention in linear algebra, vectors are treated as column vectors.",
      "Each observation in a dataset is a vector whose coordinates correspond to feature values.",
    ],
  },

  "scalars-and-matrices": {
    slug: "scalars-and-matrices",
    title: "Scalars and matrices",
    introduction:
      "A rigorous understanding of scalars, vectors, and matrices is vital for linear algebra. Matrices allow us to represent entire tabular datasets, linear transformations, and pairwise covariance relationships in compact algebraic notation.",
    objectives: [
      "Define scalars, vectors, and matrices by their rank and dimension.",
      "Understand the standard matrix layout of a tabular dataset.",
      "Analyze matrix dimensions and shapes (n rows by p columns).",
      "Understand matrix rank and the distinction between full-rank and rank-deficient systems.",
    ],
    sections: [
      {
        title: "Definitions and Dimensions",
        paragraphs: [
          "• **Scalar** ($a \\in \\mathbb{R}$): A single numeric quantity representing magnitude with zero spatial dimensions (tensor rank 0).",
          "• **Vector** ($\\mathbf{x} \\in \\mathbb{R}^p$): A 1D array of $p$ numbers with dimension $p \\times 1$ or $1 \\times p$ (tensor rank 1).",
          "• **Matrix** ($X \\in \\mathbb{R}^{n \\times p}$): A 2D array consisting of $n$ rows and $p$ columns (tensor rank 2).",
        ],
        equations: [
          {
            label: "Data Matrix Structure",
            tex: String.raw`X = \begin{pmatrix} x_{11} & x_{12} & \cdots & x_{1p} \\ x_{21} & x_{22} & \cdots & x_{2p} \\ \vdots & \vdots & \ddots & \vdots \\ x_{n1} & x_{n2} & \cdots & x_{np} \end{pmatrix} = \begin{pmatrix} \mathbf{x}_1^\top \\ \mathbf{x}_2^\top \\ \vdots \\ \mathbf{x}_n^\top \end{pmatrix}`,
            caption:
              "Standard machine learning convention: rows index observations (samples), and columns index variables (features).",
          },
        ],
      },
      {
        title: "Matrix Rank and Linear Redundancy",
        paragraphs: [
          "The **rank** of a matrix, denoted $\\operatorname{rank}(X)$, is the maximum number of linearly independent row or column vectors. It satisfies $\\operatorname{rank}(X) \\le \\min(n, p)$.",
          "• If $\\operatorname{rank}(X) = p$ (assuming $n \\ge p$), the matrix has full column rank; no feature is an exact linear combination of others.",
          "• If $\\operatorname{rank}(X) < p$, the matrix is rank-deficient, meaning exact collinearity exists. PCA identifies the true intrinsic dimensionality equal to $\\operatorname{rank}(X)$.",
        ],
      },
    ],
    takeaways: [
      "A dataset matrix X has dimensions n x p (n observations, p features).",
      "Matrix rank measures the number of linearly independent directions in the feature space.",
      "PCA extracts a low-rank approximation that preserves the dominant variance.",
    ],
  },

  "vector-operations": {
    slug: "vector-operations",
    title: "Vector operations",
    introduction:
      "Linear operations on vectors—namely addition, scalar multiplication, and linear combinations—form the mathematical language used to construct principal component projections.",
    objectives: [
      "Perform vector addition and scalar multiplication algebraically and geometrically.",
      "Define linear combinations, linear span, and linear independence.",
      "Understand why principal components are linear combinations of original features.",
      "Determine whether a set of vectors forms a linearly independent basis.",
    ],
    sections: [
      {
        title: "Addition and Scalar Multiplication",
        paragraphs: [
          "For two vectors $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^p$ and a scalar $\\alpha \\in \\mathbb{R}$, operations are performed element-wise:",
        ],
        equations: [
          {
            label: "Basic Vector Operations",
            tex: String.raw`\mathbf{u} + \mathbf{v} = \begin{pmatrix} u_1 + v_1 \\ \vdots \\ u_p + v_p \end{pmatrix}, \quad \alpha \mathbf{u} = \begin{pmatrix} \alpha u_1 \\ \vdots \\ \alpha u_p \end{pmatrix}`,
            caption:
              "Geometrically, addition corresponds to the parallelogram rule, and scalar multiplication scales vector length without altering its line of action.",
          },
        ],
      },
      {
        title: "Linear Combinations and Span",
        paragraphs: [
          "A **linear combination** of a set of vectors $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is an expression of the form:",
          "In PCA, each principal component coordinate $z_j$ is a linear combination of original centered feature values with weights given by eigenvector entries $w_{mj}$:",
          "$$z_j = w_{1j} x_{1,c} + w_{2j} x_{2,c} + \\dots + w_{pj} x_{p,c}$$",
        ],
        equations: [
          {
            label: "Linear Combination",
            tex: String.raw`\mathbf{z} = c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \dots + c_k \mathbf{v}_k = \sum_{j=1}^k c_j \mathbf{v}_j`,
            caption:
              "The span of a set of vectors is the set of all possible linear combinations they can generate.",
          },
        ],
      },
    ],
    takeaways: [
      "Vector addition and scalar multiplication satisfy linear vector space axioms.",
      "The span of vectors defines the subspace reachable by their linear combinations.",
      "Every principal component is a linear combination of original features weighted by eigenvector loadings.",
    ],
  },

  "dot-product": {
    slug: "dot-product",
    title: "Dot product",
    introduction:
      "The dot product (inner product) is arguably the single most important vector operation in PCA. It computes projections, measures geometric angles, determines orthogonality, and underpins sample covariance calculations.",
    objectives: [
      "Calculate the algebraic dot product of two vectors.",
      "Understand the geometric definition involving magnitudes and the cosine of the enclosed angle.",
      "Use the dot product to test for orthogonality.",
      "Connect dot products to sample variance and covariance formulas.",
    ],
    sections: [
      {
        title: "Algebraic and Geometric Formulations",
        paragraphs: [
          "Given two vectors $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^p$, their dot product $\\mathbf{u} \\cdot \\mathbf{v} = \\mathbf{u}^\\top \\mathbf{v}$ is defined algebraically as the sum of products of corresponding entries:",
          "Geometrically, the dot product connects vector lengths with the cosine of the angle $\\theta$ between them:",
        ],
        equations: [
          {
            label: "Algebraic Dot Product",
            tex: String.raw`\mathbf{u}^\top \mathbf{v} = \sum_{i=1}^p u_i v_i = u_1 v_1 + u_2 v_2 + \dots + u_p v_p`,
            caption: "The dot product produces a scalar from two vectors of identical dimension.",
          },
          {
            label: "Geometric Dot Product",
            tex: String.raw`\mathbf{u}^\top \mathbf{v} = \|\mathbf{u}\|_2 \|\mathbf{v}\|_2 \cos \theta \implies \cos \theta = \frac{\mathbf{u}^\top \mathbf{v}}{\|\mathbf{u}\|_2 \|\mathbf{v}\|_2}`,
            caption:
              "When $\\theta = 90^\\circ$ ($\\pi/2$ radians), $\\cos \\theta = 0$, meaning $\\mathbf{u}^\\top \\mathbf{v} = 0$ (orthogonality).",
          },
        ],
      },
      {
        title: "Dot Product Properties in PCA",
        paragraphs: [
          "1. **Symmetry**: $\\mathbf{u}^\\top \\mathbf{v} = \\mathbf{v}^\\top \\mathbf{u}$.",
          "2. **Linearity**: $(\\alpha \\mathbf{u} + \\beta \\mathbf{w})^\\top \\mathbf{v} = \\alpha (\\mathbf{u}^\\top \\mathbf{v}) + \\beta (\\mathbf{w}^\\top \\mathbf{v})$.",
          "3. **Norm Connection**: $\\mathbf{u}^\\top \\mathbf{u} = \\|\\mathbf{u}\\|_2^2 \\ge 0$.",
          "4. **Covariance Connection**: The sample covariance between centered column vectors $\\mathbf{x}_j$ and $\\mathbf{x}_m$ is simply their dot product divided by $n-1$: $\\operatorname{Cov}(j, m) = \\frac{1}{n-1} \\mathbf{x}_j^\\top \\mathbf{x}_m$.",
        ],
      },
    ],
    takeaways: [
      "The dot product algebraically sums element-wise products and geometrically equals $\\|\\mathbf{u}\\|_2 \\|\\mathbf{v}\\|_2 \\cos(\\theta)$.",
      "Two vectors are orthogonal if and only if their dot product is zero.",
      "Sample covariance is directly computed as a normalized dot product of mean-centered feature vectors.",
    ],
  },

  "vector-magnitude": {
    slug: "vector-magnitude",
    title: "Vector magnitude",
    introduction:
      "Vector magnitude quantifies the length or size of a vector. In PCA, magnitude is used to compute distances, normalize eigenvectors to unit length, and measure the spread of data points.",
    objectives: [
      "Define the Euclidean L2 norm of a vector.",
      "Understand the geometric interpretation via the Pythagorean theorem in p dimensions.",
      "Normalize an arbitrary non-zero vector to a unit-length direction vector.",
      "Explain why PCA constrains principal direction vectors to unit norm (||w|| = 1).",
    ],
    sections: [
      {
        title: "Euclidean Norm (L2 Norm)",
        paragraphs: [
          "The magnitude or Euclidean norm of a vector $\\mathbf{v} \\in \\mathbb{R}^p$, denoted $\\|\\mathbf{v}\\|_2$, is the straight-line distance from the origin to the point:",
        ],
        equations: [
          {
            label: "Euclidean Norm",
            tex: String.raw`\|\mathbf{v}\|_2 = \sqrt{\mathbf{v}^\top \mathbf{v}} = \sqrt{v_1^2 + v_2^2 + \dots + v_p^2}`,
            caption: "The L2 norm generalizes the Pythagorean theorem to arbitrary p dimensions.",
          },
        ],
      },
      {
        title: "Unit Vectors and Normalization",
        paragraphs: [
          "A vector $\\mathbf{u}$ is called a **unit vector** if its magnitude is exactly 1: $\\|\\mathbf{u}\\|_2 = 1$. Any non-zero vector $\\mathbf{v}$ can be converted into a unit vector pointing in the identical direction via normalization:",
        ],
        equations: [
          {
            label: "Vector Normalization",
            tex: String.raw`\mathbf{u} = \frac{\mathbf{v}}{\|\mathbf{v}\|_2}, \quad \text{such that } \|\mathbf{u}\|_2 = 1`,
            caption: "Normalization isolates the direction of the vector from its scale.",
          },
        ],
        callout: {
          type: "note",
          title: "Unit Norm Constraint in PCA",
          text: "When searching for the direction of maximum variance, we must constrain $\\|\\mathbf{w}\\| = 1$. Without this constraint, variance $\\operatorname{Var}(X\\mathbf{w}) = \\mathbf{w}^\\top \\Sigma \\mathbf{w}$ could be made arbitrarily large simply by scaling $\\mathbf{w}$ to infinity.",
        },
      },
    ],
    takeaways: [
      "The Euclidean norm $\\|\\mathbf{v}\\|_2$ measures geometric length using the square root of sum of squares.",
      "A unit vector has length $1$ and specifies a pure direction.",
      "PCA enforces $\\|\\mathbf{w}_j\\| = 1$ so that variance maximization seeks true directions rather than artificial scalar inflations.",
    ],
  },

  "vector-projection": {
    slug: "vector-projection",
    title: "Vector projection",
    introduction:
      "Orthogonal vector projection is the geometric mechanism that enables dimensionality reduction. PCA projects high-dimensional data points onto lower-dimensional subspaces defined by principal directions.",
    objectives: [
      "Derive the scalar projection and vector projection formulas.",
      "Understand orthogonal decomposition of a vector into parallel and perpendicular components.",
      "Calculate the projection of a 2D data point onto a direction vector.",
      "Connect projection coordinates to principal component scores.",
    ],
    sections: [
      {
        title: "Derivation of Vector Projection",
        paragraphs: [
          "Let $\\mathbf{x} \\in \\mathbb{R}^p$ be an arbitrary vector, and let $\\mathbf{w} \\in \\mathbb{R}^p$ be a unit direction vector ($\\mathbf{w}^\\top \\mathbf{w} = 1$).",
          "We want to project $\\mathbf{x}$ orthogonally onto the line spanned by $\\mathbf{w}$. The projected vector $\\hat{\\mathbf{x}}$ must lie on the line, meaning $\\hat{\\mathbf{x}} = z \\mathbf{w}$ for some scalar $z$. The residual vector $\\mathbf{e} = \\mathbf{x} - \\hat{\\mathbf{x}}$ must be orthogonal to $\\mathbf{w}$:",
        ],
        equations: [
          {
            label: "Orthogonality Condition for Projection",
            tex: String.raw`\mathbf{w}^\top (\mathbf{x} - z \mathbf{w}) = 0 \implies \mathbf{w}^\top \mathbf{x} - z(\mathbf{w}^\top \mathbf{w}) = 0 \implies z = \frac{\mathbf{w}^\top \mathbf{x}}{\|\mathbf{w}\|_2^2}`,
            caption:
              "When $\\mathbf{w}$ is normalized ($\\|\\mathbf{w}\\|_2 = 1$), the scalar projection coordinate simplifies directly to $z = \\mathbf{w}^\\top \\mathbf{x}$.",
          },
        ],
      },
      {
        title: "Scalar vs Vector Projection",
        paragraphs: [
          "• **Scalar projection ($z$)**: The signed coordinate along the line: $z = \\mathbf{w}^\\top \\mathbf{x}$. In PCA, this scalar is known as the **principal component score**.",
          "• **Vector projection ($\\hat{\\mathbf{x}}$)**: The point in $\\mathbb{R}^p$ representing the projection: $\\hat{\\mathbf{x}} = z \\mathbf{w} = (\\mathbf{w}^\\top \\mathbf{x}) \\mathbf{w} = (\\mathbf{w} \\mathbf{w}^\\top) \\mathbf{x}$.",
          "• The matrix $P = \\mathbf{w} \\mathbf{w}^\\top$ is a rank-1 projection matrix satisfying $P^2 = P$ (idempotence) and $P^\\top = P$ (symmetry).",
        ],
      },
    ],
    takeaways: [
      "Projecting onto a unit vector $\\mathbf{w}$ yields a scalar coordinate $z = \\mathbf{w}^\\top \\mathbf{x}$.",
      "The reconstructed point in original space is $\\hat{\\mathbf{x}} = z \\mathbf{w}$.",
      "The error vector $\\mathbf{e} = \\mathbf{x} - \\hat{\\mathbf{x}}$ is strictly perpendicular to the projection line.",
    ],
  },

  "linear-transformations": {
    slug: "linear-transformations",
    title: "Linear transformations",
    introduction:
      "A linear transformation maps vectors from one space to another while preserving vector addition and scalar multiplication. PCA is fundamentally a change-of-basis linear transformation that rotates data coordinates to align with directions of maximum variance.",
    objectives: [
      "Understand the formal algebraic definition of a linear transformation.",
      "Represent linear transformations as matrix multiplications T(x) = Ax.",
      "Explore geometric effects: rotation, reflection, scaling, and shear.",
      "Interpret PCA as an orthogonal coordinate rotation.",
    ],
    sections: [
      {
        title: "Formal Definition",
        paragraphs: [
          "A transformation $T: \\mathbb{R}^p \\to \\mathbb{R}^k$ is **linear** if and only if for all vectors $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^p$ and all scalars $c \\in \\mathbb{R}$:",
          "1. $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ (additivity)",
          "2. $T(c\\mathbf{u}) = c T(\\mathbf{u})$ (homogeneity of degree 1)",
          "Every linear transformation from $\\mathbb{R}^p$ to $\\mathbb{R}^k$ can be uniquely represented by a $k \\times p$ matrix $A$ such that $T(\\mathbf{x}) = A\\mathbf{x}$.",
        ],
      },
      {
        title: "PCA as Coordinate Rotation",
        paragraphs: [
          "When all $p$ principal components are computed, the full transformation matrix $W = [\\mathbf{w}_1, \\dots, \\mathbf{w}_p]$ is orthogonal ($W^\\top W = W W^\\top = I$).",
          "Multiplying by $W^\\top$ performs a pure rigid rotation (and possible reflection) of the coordinate axes without stretching or warping space. The data cloud retains its exact pairwise distances and geometric shape; only its orientation relative to the axes changes.",
        ],
      },
    ],
    takeaways: [
      "Linear transformations preserve lines, origins, addition, and scalar scaling.",
      "Every linear mapping can be expressed as a matrix multiplication.",
      "Full PCA is a rigid orthogonal coordinate rotation aligning axes with the data's principal spread.",
    ],
  },

  "matrix-multiplication": {
    slug: "matrix-multiplication",
    title: "Matrix multiplication",
    introduction:
      "Matrix multiplication powers every stage of PCA: from computing the sample covariance matrix $X_c^\\top X_c$ to projecting datasets $Z = X_c W_k$ and reconstructing approximations $\\hat{X} = Z W_k^\\top$.",
    objectives: [
      "Understand dimension compatibility requirements for matrix products.",
      "Compute matrix products using dot products of rows and columns.",
      "Interpret matrix multiplication as a linear combination of columns.",
      "Recognize key algebraic properties: associativity, distributivity, and non-commutativity.",
    ],
    sections: [
      {
        title: "Mechanics and Dimension Compatibility",
        paragraphs: [
          "Two matrices $A$ and $B$ can be multiplied to form $C = AB$ if and only if the inner dimensions match: $A \\in \\mathbb{R}^{m \\times p}$ and $B \\in \\mathbb{R}^{p \\times k}$ yields $C \\in \\mathbb{R}^{m \\times k}$:",
        ],
        equations: [
          {
            label: "Matrix Multiplication Entry Formula",
            tex: String.raw`C_{ij} = \sum_{r=1}^p A_{ir} B_{rj} = \mathbf{a}_{i, \text{row}}^\top \mathbf{b}_{j, \text{col}}`,
            caption:
              "Each entry C_{ij} is the dot product of the i-th row of A with the j-th column of B.",
          },
        ],
      },
      {
        title: "Column-Wise Interpretation in PCA",
        paragraphs: [
          "In PCA, when we compute the transformed coordinates $Z = X_c W_k$ where $X_c \\in \\mathbb{R}^{n \\times p}$ and $W_k = [\\mathbf{w}_1, \\dots, \\mathbf{w}_k] \\in \\mathbb{R}^{p \\times k}$:",
          "The $j$-th column of $Z$ is simply $\\mathbf{z}_j = X_c \\mathbf{w}_j \\in \\mathbb{R}^n$. It contains the projection of all $n$ samples onto the $j$-th principal component.",
        ],
      },
    ],
    takeaways: [
      "Matrix product $AB$ requires inner dimensions to match: $(m \\times p) \\cdot (p \\times k) = (m \\times k)$.",
      "Matrix multiplication is associative $A(BC) = (AB)C$, but generally NOT commutative $AB \\neq BA$.",
      "$Z = X_c W_k$ simultaneously computes all sample projections across $k$ components.",
    ],
  },

  "identity-matrix": {
    slug: "identity-matrix",
    title: "Identity matrix",
    introduction:
      "The identity matrix is the multiplicative identity in matrix algebra, analogous to the number 1 in scalar arithmetic. It plays a central role in orthogonality, matrix inversion, and the characteristic equation $\\det(A - \\lambda I) = 0$.",
    objectives: [
      "Define the identity matrix and its Kronecker delta representation.",
      "Verify the multiplicative identity property AI = IA = A.",
      "Understand the role of the identity matrix in eigen-decomposition.",
      "Recognize the orthogonal matrix condition Q^T Q = I.",
    ],
    sections: [
      {
        title: "Definition and Properties",
        paragraphs: [
          "The identity matrix of size $p \\times p$, denoted $I_p$ or simply $I$, is a square diagonal matrix whose main diagonal elements are 1 and all off-diagonal elements are 0:",
        ],
        equations: [
          {
            label: "Identity Matrix Definition",
            tex: String.raw`I_p = \begin{pmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{pmatrix}, \quad I_{ij} = \delta_{ij} = \begin{cases} 1 & \text{if } i = j \\ 0 & \text{if } i \neq j \end{cases}`,
            caption: "Here $\\delta_{ij}$ is the Kronecker delta function.",
          },
        ],
      },
      {
        title: "Identity Matrix in Eigen-Systems",
        paragraphs: [
          "When solving for eigenvalues $\\Sigma \\mathbf{v} = \\lambda \\mathbf{v}$, we cannot directly subtract the scalar $\\lambda$ from the matrix $\\Sigma$. We must multiply $\\lambda$ by the identity matrix $I$:",
          "$$\\Sigma \\mathbf{v} - \\lambda I \\mathbf{v} = (\\Sigma - \\lambda I) \\mathbf{v} = \\mathbf{0}$$",
          "Subtracting $\\lambda I$ subtracts $\\lambda$ strictly from the diagonal elements of $\\Sigma$, which represents the sample variances.",
        ],
      },
    ],
    takeaways: [
      "The identity matrix $I$ is the neutral element for matrix multiplication: $AI = IA = A$.",
      "Its columns form the standard orthonormal Cartesian basis vectors $\\mathbf{e}_1, \\dots, \\mathbf{e}_p$.",
      "In eigen-decomposition, $\\lambda I$ converts scalar eigenvalues into compatible diagonal matrices.",
    ],
  },

  "transpose-of-a-matrix": {
    slug: "transpose-of-a-matrix",
    title: "Transpose of a matrix",
    introduction:
      "The transpose operation flips a matrix over its main diagonal, swapping row and column indices. The transpose is fundamental to formulating sample covariance, matrix dot products, and orthogonal transformations in PCA.",
    objectives: [
      "Define the matrix transpose algebraically and structurally.",
      "Master transpose algebraic identities including (AB)^T = B^T A^T.",
      "Define symmetric matrices and understand why covariance matrices are symmetric.",
      "Formulate inner products and outer products using matrix transposes.",
    ],
    sections: [
      {
        title: "Definition and Algebraic Rules",
        paragraphs: [
          "Given a matrix $A \\in \\mathbb{R}^{n \\times p}$, its transpose $A^\\top \\in \\mathbb{R}^{p \\times n}$ is obtained by interchanging rows and columns: $(A^\\top)_{ji} = A_{ij}$:",
        ],
        equations: [
          {
            label: "Fundamental Transpose Identities",
            tex: String.raw`(A^\top)^\top = A, \quad (A + B)^\top = A^\top + B^\top, \quad (AB)^\top = B^\top A^\top`,
            caption: "Note the order reversal in matrix products: $(AB)^\\top = B^\\top A^\\top$.",
          },
        ],
      },
      {
        title: "Symmetric Matrices and Sample Covariance",
        paragraphs: [
          "A square matrix $S$ is **symmetric** if it equals its own transpose: $S = S^\\top$.",
          "In PCA, the sample covariance matrix $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$ is always symmetric because:",
          "$$\\Sigma^\\top = \\left(\\frac{1}{n-1} X_c^\\top X_c\\right)^\\top = \\frac{1}{n-1} X_c^\\top (X_c^\\top)^\\top = \\frac{1}{n-1} X_c^\\top X_c = \\Sigma$$",
          "Symmetry is profound because the Spectral Theorem guarantees that any real symmetric matrix has strictly real eigenvalues and mutually orthogonal eigenvectors.",
        ],
      },
    ],
    takeaways: [
      "Transposing swaps rows and columns: $(A^\\top)_{ji} = A_{ij}$.",
      "The product transpose identity reverses order: $(AB)^\\top = B^\\top A^\\top$.",
      "The covariance matrix $\\Sigma$ is always symmetric, guaranteeing real eigenvalues and orthogonal eigenvectors.",
    ],
  },

  "mean-and-variance": {
    slug: "mean-and-variance",
    title: "Mean and variance",
    introduction:
      "Statistical foundations are as essential to PCA as linear algebra. Mean measures the central location of a feature distribution, while variance measures its dispersion or spread.",
    objectives: [
      "Calculate the sample mean vector $\\boldsymbol{\\mu}$ and understand mean centering.",
      "Define sample variance and the role of Bessel's correction ($n - 1$).",
      "Understand how PCA uses variance as a spread criterion.",
      "Calculate variance using vector dot product notation.",
    ],
    sections: [
      {
        title: "Sample Mean and Centering",
        paragraphs: [
          "For a feature vector $\\mathbf{x} = (x_1, x_2, \\dots, x_n)^\\top \\in \\mathbb{R}^n$, the sample mean $\\bar{x}$ is the arithmetic average:",
          "Mean centering subtracts $\\bar{x}$ from every observation: $x_{i,c} = x_i - \\bar{x}$. After centering, the mean of the transformed feature is exactly zero.",
        ],
        equations: [
          {
            label: "Sample Mean Formula",
            tex: String.raw`\bar{x} = \frac{1}{n} \sum_{i=1}^n x_i = \frac{1}{n} \mathbf{1}_n^\top \mathbf{x}`,
            caption: "The mean represents the center of mass of the feature observations.",
          },
        ],
      },
      {
        title: "Sample Variance and Bessel's Correction",
        paragraphs: [
          "The sample variance $s^2$ (or $\\operatorname{Var}(X)$) measures how far observations spread out from their mean:",
        ],
        equations: [
          {
            label: "Sample Variance Formula",
            tex: String.raw`s^2 = \frac{1}{n-1} \sum_{i=1}^n (x_i - \bar{x})^2 = \frac{1}{n-1} \mathbf{x}_c^\top \mathbf{x}_c`,
            caption:
              "The divisor $n - 1$ (Bessel's correction) corrects for bias when estimating the population variance from a sample.",
          },
        ],
        callout: {
          type: "misconception",
          title: "Variance Measures Spread, Not Target Importance",
          text: "If a feature has zero variance, every sample has identical values, providing zero variation. High variance indicates wide spread across samples—which PCA prioritizes—but does not guarantee that a feature is predictive of a downstream classification or regression target.",
        },
      },
    ],
    takeaways: [
      "Sample mean defines the center of mass; mean centering shifts the origin to this point.",
      "Sample variance measures dispersion and is computed as $\\frac{1}{n-1} \\mathbf{x}_c^\\top \\mathbf{x}_c$.",
      "PCA seeks directions of maximum variance, though low-variance directions can still carry critical predictive signal.",
    ],
  },

  covariance: {
    slug: "covariance",
    title: "Covariance",
    introduction:
      "While variance measures the spread of a single variable, covariance quantifies the degree to which two variables vary together linearly. Covariance is the mathematical core of Principal Component Analysis.",
    objectives: [
      "Define population covariance $\\operatorname{Cov}(X, Y) = \\mathbb{E}[(X - \\mathbb{E}[X])(Y - \\mathbb{E}[Y])]$ and sample covariance.",
      "Distinguish between positive, negative, and zero covariance.",
      "Understand why uncorrelatedness ($\\operatorname{Cov}(X, Y) = 0$) does not generally imply statistical independence.",
      "Recognize the Gaussian condition under which uncorrelatedness implies independence.",
    ],
    sections: [
      {
        title: "Mathematical Definition",
        paragraphs: [
          "For two random variables $X$ and $Y$, population covariance is defined as:",
          "$$\\operatorname{Cov}(X, Y) = \\mathbb{E}\\left[(X - \\mathbb{E}[X])(Y - \\mathbb{E}[Y])\\right]$$",
          "Given finite sample vectors $\\mathbf{x}, \\mathbf{y} \\in \\mathbb{R}^n$ with sample means $\\bar{x}$ and $\\bar{y}$, sample covariance uses Bessel's correction ($n - 1$):",
        ],
        equations: [
          {
            label: "Sample Covariance Formula",
            tex: String.raw`\operatorname{Cov}(X, Y) = \frac{1}{n-1} \sum_{i=1}^n (x_i - \bar{x})(y_i - \bar{y}) = \frac{1}{n-1} \mathbf{x}_c^\top \mathbf{y}_c`,
            caption:
              "Covariance is the dot product of two mean-centered vectors divided by $n - 1$.",
          },
        ],
      },
      {
        title: "Uncorrelatedness vs Statistical Independence",
        paragraphs: [
          "• **Positive Covariance ($> 0$)**: Larger values of $X$ tend to pair with larger values of $Y$.",
          "• **Negative Covariance ($< 0$)**: Larger values of $X$ tend to pair with smaller values of $Y$.",
          "• **Zero Covariance ($\\operatorname{Cov}(X, Y) = 0$)**: $X$ and $Y$ are **uncorrelated**—there is zero *linear* association between them.",
          "Crucially, **$\\operatorname{Cov}(X, Y) = 0$ does not generally imply statistical independence**. For example, if $X \\sim \\operatorname{Uniform}(-1, 1)$ and $Y = X^2$, then $\\mathbb{E}[X] = 0$ and $\\operatorname{Cov}(X, Y) = \\mathbb{E}[X^3] = 0$, so $X$ and $Y$ are uncorrelated—yet $Y$ is completely determined by $X$ ($X$ and $Y$ are strongly dependent).",
          "Because PCA diagonalizes the sample covariance matrix, it guarantees **uncorrelated principal component scores**, not statistically independent components. Only under the additional assumption that variables are **jointly Gaussian** does zero covariance guarantee statistical independence.",
        ],
        callout: {
          type: "misconception",
          title: "Uncorrelated ≠ Independent",
          text: "Standard PCA removes linear covariance ($\\operatorname{Cov}(Z_j, Z_m) = 0$). It cannot detect or remove nonlinear dependencies (such as $Z_2 = Z_1^2$), unless the underlying distribution is jointly Gaussian.",
        },
      },
    ],
    takeaways: [
      "Population covariance is $\\operatorname{Cov}(X, Y) = \\mathbb{E}[(X - \\mathbb{E}[X])(Y - \\mathbb{E}[Y])]$.",
      "Uncorrelated variables satisfy $\\operatorname{Cov}(X, Y) = 0$, which does not imply statistical independence in general.",
      "PCA produces uncorrelated scores; under an additional jointly Gaussian assumption, uncorrelated components are statistically independent.",
    ],
  },

  "covariance-matrix": {
    slug: "covariance-matrix",
    title: "Covariance matrix",
    introduction:
      "The sample covariance matrix generalizes variance and covariance to $p$ dimensions. It organizes all feature variances along its main diagonal and all pairwise covariances in its off-diagonal entries.",
    objectives: [
      "Construct the $p \\times p$ sample covariance matrix $\\Sigma$ from mean-centered data.",
      "Analyze structural properties: symmetry, diagonal entries, and off-diagonal entries.",
      "Prove that the covariance matrix is positive semi-definite.",
      "Express the covariance matrix compactly as $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$.",
    ],
    sections: [
      {
        title: "Matrix Layout and Structure",
        paragraphs: [
          "For a dataset with $p$ features, the covariance matrix $\\Sigma \\in \\mathbb{R}^{p \\times p}$ is defined as:",
        ],
        equations: [
          {
            label: "Covariance Matrix Structure",
            tex: String.raw`\Sigma = \begin{pmatrix} \operatorname{Var}(X_1) & \operatorname{Cov}(X_1, X_2) & \cdots & \operatorname{Cov}(X_1, X_p) \\ \operatorname{Cov}(X_2, X_1) & \operatorname{Var}(X_2) & \cdots & \operatorname{Cov}(X_2, X_p) \\ \vdots & \vdots & \ddots & \vdots \\ \operatorname{Cov}(X_p, X_1) & \operatorname{Cov}(X_p, X_2) & \cdots & \operatorname{Var}(X_p) \end{pmatrix}`,
            caption:
              "Main diagonal entries represent individual feature variances; off-diagonal entries represent pairwise covariances.",
          },
        ],
      },
      {
        title: "Compact Matrix Formulation and Positive Semi-Definiteness",
        paragraphs: [
          "Let $X_c \\in \\mathbb{R}^{n \\times p}$ be the mean-centered data matrix. The entire covariance matrix is computed in a single matrix multiplication:",
          "$$\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$$",
          "**Positive Semi-Definiteness**: For any arbitrary non-zero vector $\\mathbf{v} \\in \\mathbb{R}^p$:",
        ],
        equations: [
          {
            label: "Positive Semi-Definite Proof",
            tex: String.raw`\mathbf{v}^\top \Sigma \mathbf{v} = \mathbf{v}^\top \left( \frac{1}{n-1} X_c^\top X_c \right) \mathbf{v} = \frac{1}{n-1} (X_c \mathbf{v})^\top (X_c \mathbf{v}) = \frac{1}{n-1} \|X_c \mathbf{v}\|_2^2 \ge 0`,
            caption:
              "Because the squared Euclidean norm is non-negative, $\\mathbf{v}^\\top \\Sigma \\mathbf{v} \\ge 0$ for all $\\mathbf{v}$. Hence, all eigenvalues of $\\Sigma$ are real and non-negative ($\\lambda_i \\ge 0$).",
          },
        ],
      },
    ],
    takeaways: [
      "$\\Sigma$ is a $p \\times p$ symmetric matrix computed as $\\frac{1}{n-1} X_c^\\top X_c$.",
      "Diagonal entries are feature variances; off-diagonals are pairwise covariances.",
      "$\\Sigma$ is positive semi-definite, guaranteeing that all its eigenvalues are non-negative real numbers.",
    ],
  },

  "standardization-and-normalization": {
    slug: "standardization-and-normalization",
    title: "Standardization and normalization",
    introduction:
      "Feature scaling is the most critical preprocessing step in Principal Component Analysis. Without proper scaling, features with large numeric scales dominate the variance calculations, rendering PCA ineffective.",
    objectives: [
      "Distinguish mean centering ($X_c = X - \\mathbf{1}_n \\boldsymbol{\\mu}^\\top$) from Z-score standardization ($Z = (X - \\mu)/\\sigma$).",
      "Contrast covariance-based PCA with correlation-based PCA.",
      "Understand when mean centering alone is sufficient vs when standardization is required.",
      "Recognize why standardization can sometimes erase meaningful scale differences or amplify noise.",
    ],
    sections: [
      {
        title: "Mean Centering vs Standardization",
        paragraphs: [
          "Two preprocessing transformations play fundamentally different roles in PCA:",
          "• **Mean Centering (Covariance-Based PCA)**: Shifts each feature to zero mean while retaining its original units and relative variance:",
          "$$X_{\\text{centered}} = X - \\mathbf{1}_n \\boldsymbol{\\mu}^\\top$$",
          "• **Z-score Standardization (Correlation-Based PCA)**: Shifts each feature to zero mean *and* divides by its standard deviation $\\sigma_j$, forcing unit variance ($s_j^2 = 1$) across all columns:",
          "$$Z = \\frac{X - \\mu}{\\sigma}$$",
          "Standardization is equivalent to performing PCA on the Pearson correlation matrix $R$ instead of the raw sample covariance matrix $\\Sigma$.",
        ],
      },
      {
        title: "When to Standardize vs When to Center Only",
        paragraphs: [
          "**Practical Unit Comparison**: Consider an employee dataset with **Annual Salary in USD** ($\\mu = 75{,}000$, $\\sigma = 20{,}000$, variance $= 4 \\times 10^8$) and **Age in years** ($\\mu = 38$, $\\sigma = 10$, variance $= 100$). In unstandardized covariance-based PCA, Salary accounts for $99.99997\\%$ of total variance solely because USD numbers are larger than years. Measuring Salary in *thousands of USD* ($\\sigma = 20$) completely alters the eigenvectors! Standardization removes this arbitrary unit dependency.",
          "**When Mean Centering Alone is Sufficient**: When all features share identical units and relative variance carries genuine physical importance—such as spectral wavelengths in identical reflectance units, pixel intensities in $[0, 1]$, or $(x, y, z)$ spatial coordinates in millimeters.",
          "**When Standardization Removes Meaningful Scale**: If $9$ features measure pure sensor noise ($\\sigma_{\\text{noise}} = 0.01$) and $1$ feature carries a large true signal ($\\sigma_{\\text{signal}} = 5.0$), standardizing rescales every noisy feature to variance $1.0$, artificially boosting tiny noise fluctuations so they compete equally with the real signal.",
        ],
        tables: [
          {
            caption:
              "Comparison of Mean Centering (Covariance PCA) vs Z-Score Standardization (Correlation PCA).",
            headers: ["Criterion", "Mean Centering Only", "Z-Score Standardization"],
            rows: [
              [
                "Formula",
                "$X_c = X - \\mathbf{1}_n\\boldsymbol{\\mu}^\\top$",
                "$Z_{ij} = (x_{ij} - \\mu_j)/\\sigma_j$",
              ],
              [
                "Matrix Decomposed",
                "Sample Covariance Matrix $\\Sigma$",
                "Pearson Correlation Matrix $R$",
              ],
              [
                "Feature Units",
                "Preserved (must be commensurate)",
                "Removed (unitless, variance $= 1$)",
              ],
              [
                "Appropriate When",
                "Features share units and relative spread is informative",
                "Features measure different physical units (USD vs years vs kg)",
              ],
              [
                "Key Risk",
                "Large-scale units dominate PC1 arbitrarily",
                "Can amplify low-variance noise columns to unit variance",
              ],
            ],
          },
        ],
        equations: [
          {
            label: "Covariance of Standardized Data equals Correlation",
            tex: String.raw`\Sigma_{\text{standardized}} = R = \begin{pmatrix} 1 & r_{12} & \cdots & r_{1p} \\ r_{21} & 1 & \cdots & r_{2p} \\ \vdots & \vdots & \ddots & \vdots \\ r_{p1} & r_{p2} & \cdots & 1 \end{pmatrix}`,
            caption:
              "Standardizing features puts all variables on an equal footing where each feature has unit variance $s_j^2 = 1$.",
          },
        ],
      },
    ],
    takeaways: [
      "Mean centering ($X_c = X - \\mathbf{1}_n\\boldsymbol{\\mu}^\\top$) suffices when all features share commensurate units and variance magnitude is meaningful.",
      "Standardization ($Z = (X - \\mu)/\\sigma$) corresponds to correlation-based PCA and is required when features have heterogeneous units.",
      "Avoid blind standardization when low-variance columns represent pure noise whose amplitude should remain small.",
    ],
  },

  eigenvalues: {
    slug: "eigenvalues",
    title: "Eigenvalues",
    introduction:
      "Eigenvalues quantify the amount of variance captured along each principal direction. In PCA, the magnitude of each eigenvalue directly reveals how much information that principal component preserves.",
    objectives: [
      "Define eigenvalues via the characteristic equation $\\det(A - \\lambda I) = 0$.",
      "Derive eigenvalues algebraically for a $2 \\times 2$ matrix.",
      "Interpret eigenvalues as variance along eigenvector directions: $\\lambda_j = \\operatorname{Var}(z_j)$.",
      "Understand fundamental properties: trace equality and non-negativity.",
    ],
    sections: [
      {
        title: "The Characteristic Equation",
        paragraphs: [
          "For a square matrix $A \\in \\mathbb{R}^{p \\times p}$, a non-zero vector $\\mathbf{v}$ and scalar $\\lambda$ satisfy $A\\mathbf{v} = \\lambda \\mathbf{v}$. Rearranging gives $(A - \\lambda I)\\mathbf{v} = \\mathbf{0}$.",
          "For a non-zero vector $\\mathbf{v}$ to exist in the null space of $(A - \\lambda I)$, the matrix must be singular, meaning its determinant must be zero:",
        ],
        equations: [
          {
            label: "Characteristic Equation",
            tex: String.raw`p(\lambda) = \det(A - \lambda I) = 0`,
            caption:
              "$p(\\lambda)$ is a $p$-th degree polynomial in $\\lambda$. Its roots are the eigenvalues of matrix $A$.",
          },
        ],
      },
      {
        title: "Worked 2x2 Numerical Example",
        paragraphs: [
          "Consider the symmetric sample covariance matrix:",
          "$$\\Sigma = \\begin{pmatrix} 4 & 2 \\\\ 2 & 1 \\end{pmatrix}$$",
          "1. Form $\\Sigma - \\lambda I$:",
          "$$\\Sigma - \\lambda I = \\begin{pmatrix} 4 - \\lambda & 2 \\\\ 2 & 1 - \\lambda \\end{pmatrix}$$",
          "2. Compute the determinant:",
          "$$\\det(\\Sigma - \\lambda I) = (4 - \\lambda)(1 - \\lambda) - (2)(2) = \\lambda^2 - 5\\lambda + 4 - 4 = \\lambda^2 - 5\\lambda = 0$$",
          "3. Factor the polynomial: $\\lambda(\\lambda - 5) = 0$.",
          "The eigenvalues are $\\lambda_1 = 5$ and $\\lambda_2 = 0$.",
          "The total variance is $\\operatorname{tr}(\\Sigma) = 4 + 1 = 5 = \\lambda_1 + \\lambda_2$. PC1 captures $\\frac{5}{5} = 100\\%$ of the variance, and PC2 captures $0\\%$.",
        ],
      },
    ],
    takeaways: [
      "Eigenvalues $\\lambda$ are the roots of the characteristic polynomial $\\det(\\Sigma - \\lambda I) = 0$.",
      "In PCA, each eigenvalue $\\lambda_j$ equals the variance of the data projected onto component $j$.",
      "The sum of all eigenvalues equals the sum of original feature variances (trace of $\\Sigma$).",
    ],
  },

  eigenvectors: {
    slug: "eigenvectors",
    title: "Eigenvectors",
    introduction:
      "Eigenvectors define the orientations of the principal axes. When a matrix transformation acts on an eigenvector, it merely scales the vector without changing its direction.",
    objectives: [
      "Define eigenvectors geometrically and algebraically.",
      "Solve for eigenvectors given known eigenvalues using the null space equation.",
      "Normalize eigenvectors to unit length.",
      "Understand eigenvector uniqueness conditions (distinct vs repeated eigenvalues) and sign ambiguity.",
    ],
    sections: [
      {
        title: "Algebraic Definition and Computation",
        paragraphs: [
          "An eigenvector $\\mathbf{w}$ corresponding to eigenvalue $\\lambda$ satisfies $(\\Sigma - \\lambda I)\\mathbf{w} = \\mathbf{0}$. It belongs to the null space (kernel) of $\\Sigma - \\lambda I$.",
          "Continuing our earlier 2x2 example with $\\Sigma = \\begin{pmatrix} 4 & 2 \\\\ 2 & 1 \\end{pmatrix}$ and $\\lambda_1 = 5$:",
          "$$(\\Sigma - 5I)\\mathbf{w}_1 = \\begin{pmatrix} 4 - 5 & 2 \\\\ 2 & 1 - 5 \\end{pmatrix} \\begin{pmatrix} w_{11} \\\\ w_{21} \\end{pmatrix} = \\begin{pmatrix} -1 & 2 \\\\ 2 & -4 \\end{pmatrix} \\begin{pmatrix} w_{11} \\\\ w_{21} \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$$",
          "From the first row: $-w_{11} + 2w_{21} = 0 \\implies w_{11} = 2w_{21}$. Choosing $w_{21} = 1$ gives $\\mathbf{w}_1 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$.",
          "Normalizing to unit length: $\\|\\mathbf{w}_1\\|_2 = \\sqrt{2^2 + 1^2} = \\sqrt{5}$, so:",
          "$$\\mathbf{w}_1 = \\begin{pmatrix} 2/\\sqrt{5} \\\\ 1/\\sqrt{5} \\end{pmatrix} \\approx \\begin{pmatrix} 0.8944 \\\\ 0.4472 \\end{pmatrix}$$",
        ],
      },
      {
        title: "Eigenvector Uniqueness & Sign Ambiguity",
        paragraphs: [
          "**1. Distinct Eigenvalues**: When an eigenvalue $\\lambda_j$ is distinct (algebraic multiplicity $1$), its 1D eigenspace is unique, and the unit eigenvector direction is unique **up to sign**: if $\\Sigma \\mathbf{w} = \\lambda \\mathbf{w}$, then $\\Sigma(-\\mathbf{w}) = \\lambda(-\\mathbf{w})$. Both $+\\mathbf{w}$ and $-\\mathbf{w}$ lie along the identical principal axis, so libraries such as NumPy and Scikit-learn may return opposite signs (`svd_flip` enforces deterministic largest-magnitude positive sign).",
          "**2. Repeated Eigenvalues**: When eigenvalues are equal (e.g., $\\lambda_1 = \\lambda_2$ for circularly symmetric/isotropic data), individual eigenvectors inside that higher-dimensional eigenspace are **not unique**—any orthogonal rotation of basis vectors within that subspace gives valid eigenvectors. However, the **eigenspace itself** remains uniquely defined.",
        ],
        callout: {
          type: "tip",
          title: "Practical Sign Conventions",
          text: "Scikit-learn applies deterministic sign flipping (`svd_flip`) to enforce that the component entry with largest absolute value is positive, ensuring reproducible outputs across runs.",
        },
      },
    ],
    takeaways: [
      "Eigenvectors define the directions of the principal components via the null space of $\\Sigma - \\lambda I$.",
      "Distinct eigenvalues yield unit eigenvectors unique up to a sign flip ($\\pm \\mathbf{w}$).",
      "Repeated eigenvalues yield non-unique individual eigenvectors inside a uniquely defined eigenspace.",
    ],
  },

  "matrix-decomposition": {
    slug: "matrix-decomposition",
    title: "Matrix decomposition",
    introduction:
      "Matrix decomposition factorizes a matrix into canonical components that reveal its fundamental geometric properties. PCA can be executed via Eigen-Decomposition of the covariance matrix or via Singular Value Decomposition (SVD) of the data matrix.",
    objectives: [
      "Formulate the Spectral Decomposition theorem for real symmetric matrices: $\\Sigma = Q \\Lambda Q^\\top$.",
      "Formulate Singular Value Decomposition (SVD): $X_c = U \\Sigma_{\\text{svd}} V^\\top$.",
      "Derive the exact mathematical equivalence between SVD of $X_c$ and eigen-decomposition of $\\Sigma$.",
      "Understand why practical PCA implementations favor SVD over covariance eigendecomposition.",
    ],
    sections: [
      {
        title: "Spectral Decomposition (Eigen-Decomposition)",
        paragraphs: [
          "Because $\\Sigma \\in \\mathbb{R}^{p \\times p}$ is real and symmetric, the **Spectral Theorem** guarantees that it can be diagonalized by an orthogonal matrix $Q$ whose columns are the unit eigenvectors:",
        ],
        equations: [
          {
            label: "Spectral Decomposition",
            tex: String.raw`\Sigma = Q \Lambda Q^\top = \sum_{j=1}^p \lambda_j \mathbf{w}_j \mathbf{w}_j^\top`,
            caption:
              "Here $Q = [\\mathbf{w}_1, \\dots, \\mathbf{w}_p]$ is orthogonal ($Q^\\top Q = I$), and $\\Lambda = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_p)$ contains eigenvalues in descending order.",
          },
        ],
      },
      {
        title: "Singular Value Decomposition (SVD)",
        paragraphs: [
          "Rather than explicitly forming $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$, any real mean-centered matrix $X_c \\in \\mathbb{R}^{n \\times p}$ can be factored directly via Singular Value Decomposition:",
          "Examining the product $X_c^\\top X_c$ proves their exact mathematical equivalence:",
          "$$X_c^\\top X_c = (U \\Sigma_{\\text{svd}} V^\\top)^\\top (U \\Sigma_{\\text{svd}} V^\\top) = V \\Sigma_{\\text{svd}}^\\top U^\\top U \\Sigma_{\\text{svd}} V^\\top = V \\Sigma_{\\text{svd}}^2 V^\\top$$",
          "Dividing by $n - 1$ gives the sample covariance matrix:",
          "$$\\Sigma = \\frac{1}{n-1} X_c^\\top X_c = V \\left( \\frac{\\Sigma_{\\text{svd}}^2}{n-1} \\right) V^\\top$$",
          "Consequently, the right singular vectors $V$ match the principal component eigenvectors $W$, and each covariance eigenvalue $\\lambda_i$ satisfies $\\lambda_i = \\frac{\\sigma_i^2}{n - 1}$, where $\\sigma_i$ is the $i$-th singular value.",
        ],
        equations: [
          {
            label: "Singular Value Decomposition",
            tex: String.raw`X_{\text{centered}} = U \Sigma_{\text{svd}} V^\top, \quad \lambda_i = \frac{\sigma_i^2}{n - 1}`,
            where: [
              {
                symbol: String.raw`U \in \mathbb{R}^{n \times n}`,
                description:
                  "Orthogonal matrix whose columns are left singular vectors (proportional to projected scores).",
              },
              {
                symbol: String.raw`\Sigma_{\text{svd}} \in \mathbb{R}^{n \times p}`,
                description:
                  "Rectangular diagonal matrix containing non-negative singular values $\\sigma_1 \\ge \\sigma_2 \\ge \\dots \\ge 0$.",
              },
              {
                symbol: String.raw`V \in \mathbb{R}^{p \times p}`,
                description:
                  "Orthogonal matrix whose columns are right singular vectors (equal to PCA eigenvectors).",
              },
            ],
          },
        ],
        tables: [
          {
            caption:
              "Comparison of Covariance Eigendecomposition and Direct SVD for computing PCA.",
            headers: ["Approach", "Description", "Numerical & Computational Behavior"],
            rows: [
              [
                "Covariance Eigendecomposition",
                "Explicitly forms $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$ ($p \\times p$) and computes $\\Sigma V = V \\Lambda$.",
                "Squares condition number ($\\kappa(\\Sigma) = \\kappa(X_c)^2$), losing floating-point precision; requires $\\mathcal{O}(np^2 + p^3)$.",
              ],
              [
                "SVD",
                "Directly decomposes the mean-centered data matrix $X_c = U \\Sigma_{\\text{svd}} V^\\top$ without forming $X_c^\\top X_c$.",
                "Preserves condition number $\\kappa(X_c)$ for superior numerical stability; efficient for both $n \\gg p$ and $p \\gg n$ (used by `sklearn.decomposition.PCA`).",
              ],
            ],
          },
        ],
        callout: {
          type: "tip",
          title: "Why Libraries Use SVD",
          text: "Forming $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$ squares the matrix condition number, squandering numerical precision on collinear features. `sklearn.decomposition.PCA` uses direct SVD routines (LAPACK `gesdd` or randomized SVD) on $X_c$ to obtain identical principal directions and eigenvalues $\\lambda_i = \\sigma_i^2 / (n - 1)$ with higher accuracy.",
        },
      },
    ],
    takeaways: [
      "Spectral decomposition diagonalizes symmetric covariance as $\\Sigma = Q \\Lambda Q^\\top$.",
      "SVD decomposes centered data directly: $X_{\\text{centered}} = U \\Sigma_{\\text{svd}} V^\\top$.",
      "Right singular vectors $V$ equal principal directions, and eigenvalues follow $\\lambda_i = \\sigma_i^2 / (n - 1)$.",
      "Practical libraries prefer SVD because it avoids squaring the condition number of $X_c$.",
    ],
  },

  orthogonality: {
    slug: "orthogonality",
    title: "Orthogonality",
    introduction:
      "Orthogonality is the mathematical generalization of perpendicularity. In PCA, the requirement that principal components are mutually orthogonal guarantees that each component captures completely unique, non-overlapping information.",
    objectives: [
      "Define orthogonality algebraically (u^T v = 0) and geometrically (perpendicularity).",
      "Understand orthonormal sets and orthogonal matrices (Q^T Q = I).",
      "Explain why orthogonality guarantees zero linear correlation between principal components.",
      "Understand length and angle preservation under orthogonal transformations.",
    ],
    sections: [
      {
        title: "Orthogonal Vectors and Orthonormal Bases",
        paragraphs: [
          "Two vectors $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^p$ are **orthogonal** if their dot product is zero: $\\mathbf{u}^\\top \\mathbf{v} = 0$.",
          "A set of vectors $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_k\\}$ is **orthonormal** if every vector has unit length and all distinct pairs are orthogonal:",
        ],
        equations: [
          {
            label: "Orthonormality Condition",
            tex: String.raw`\mathbf{w}_i^\top \mathbf{w}_j = \delta_{ij} = \begin{cases} 1 & \text{if } i = j \\ 0 & \text{if } i \neq j \end{cases}`,
            caption:
              "An orthonormal basis provides an optimal coordinate system with no redundant directions.",
          },
        ],
      },
      {
        title: "Decorrelation of Transformed Features",
        paragraphs: [
          "Because the projection matrix $W$ contains orthonormal eigenvectors of $\\Sigma$, the covariance matrix of the transformed scores $Z = X_c W$ is diagonal:",
          "$$\\Sigma_Z = \\frac{1}{n-1} Z^\\top Z = \\frac{1}{n-1} (X_c W)^\\top (X_c W) = W^\\top \\left( \\frac{1}{n-1} X_c^\\top X_c \\right) W = W^\\top \\Sigma W$$",
          "Substituting the spectral decomposition $\\Sigma = W \\Lambda W^\\top$:",
          "$$\\Sigma_Z = W^\\top (W \\Lambda W^\\top) W = (W^\\top W) \\Lambda (W^\\top W) = I \\Lambda I = \\Lambda$$",
          "All off-diagonal covariances in $\\Sigma_Z$ are strictly zero. The transformed principal components are completely decorrelated.",
        ],
      },
    ],
    takeaways: [
      "Orthogonal vectors have dot product zero and form perpendicular geometric directions.",
      "The eigenvectors of symmetric matrices are mutually orthogonal.",
      "Projecting onto orthogonal eigenvectors diagonalizes the covariance matrix, eliminating all collinearity.",
    ],
  },

  "basis-and-coordinate-systems": {
    slug: "basis-and-coordinate-systems",
    title: "Basis and coordinate systems",
    introduction:
      "A basis is a minimal set of linearly independent vectors that span a vector space. PCA can be viewed as discovering the natural, data-driven coordinate basis that reflects the true intrinsic geometry of your observations.",
    objectives: [
      "Define vector space basis and dimension.",
      "Contrast the standard canonical Cartesian basis with the PCA eigenbasis.",
      "Understand change of basis matrix transformations.",
      "Interpret PCA as aligning coordinate axes with the ellipsoidal contours of the data cloud.",
    ],
    sections: [
      {
        title: "Cartesian Basis vs Eigenbasis",
        paragraphs: [
          "In conventional tabular datasets, observations are expressed in the standard Cartesian basis:",
          "$$\\mathbf{e}_1 = (1, 0, \\dots, 0)^\\top, \\quad \\mathbf{e}_2 = (0, 1, \\dots, 0)^\\top, \\quad \\dots, \\quad \\mathbf{e}_p = (0, 0, \\dots, 1)^\\top$$",
          "These axes are chosen arbitrarily based on how we collected measurements (e.g., column 1 is height, column 2 is weight). If height and weight are correlated, the data points form a tilted ellipse in this coordinate system.",
        ],
      },
      {
        title: "Change of Basis",
        paragraphs: [
          "PCA finds the **eigenbasis** $\\{\\mathbf{w}_1, \\mathbf{w}_2, \\dots, \\mathbf{w}_p\\}$ aligned directly with the major and minor axes of the data ellipse:",
          "• The first basis vector $\\mathbf{w}_1$ points along the longest axis of the ellipse.",
          "• The second basis vector $\\mathbf{w}_2$ points along the next longest perpendicular axis.",
          "Expressing data points in this new basis decouples the variables, allowing us to drop the shortest axes with minimal loss of information.",
        ],
      },
    ],
    takeaways: [
      "A basis defines a reference coordinate framework for representing vectors.",
      "The standard Cartesian basis is arbitrary and often tilted relative to data variance.",
      "PCA rotates the coordinate system into the eigenbasis, aligning axes with the natural principal spread.",
    ],
  },
};
