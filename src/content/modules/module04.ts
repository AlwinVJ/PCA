import type { LessonContent } from "../types";

export const module04Lessons: Record<string, LessonContent> = {
  "dataset-preparation": {
    slug: "dataset-preparation",
    title: "Dataset preparation",
    introduction:
      "Step 1 of the PCA algorithm is data preparation. Before applying matrix operations, data must be structured into an n x p matrix of continuous numerical variables with no missing values or non-numeric types.",
    objectives: [
      "Structure tabular observations into a continuous matrix X in R^{n x p}.",
      "Handle missing values appropriately before matrix multiplication.",
      "Identify non-continuous and categorical features that require alternative techniques.",
      "Validate matrix shapes and degrees of freedom (n > p or p > n).",
    ],
    sections: [
      {
        title: "Matrix Structuring and Data Hygiene",
        paragraphs: [
          "Let $X \\in \\mathbb{R}^{n \\times p}$ represent our dataset of $n$ samples and $p$ features:",
          "$$\\mathbf{x}_i = (x_{i1}, x_{i2}, \\dots, x_{ip})^\top \\in \\mathbb{R}^p$$",
          "Standard PCA requires complete numerical observations. If a dataset contains missing values (NaNs), matrix multiplication $\\frac{1}{n-1} X_c^\\top X_c$ fails. Missing values must be imputed (via mean, median, KNN, or iterative imputation) or dropped prior to decomposition.",
        ],
      },
      {
        title: "A Concrete Running Example",
        paragraphs: [
          "Throughout Module 04, we will trace the PCA algorithm step-by-step using a concrete 2D dataset with $n = 5$ samples and $p = 2$ features (e.g., Engine Displacement in liters and Fuel Consumption in km/L):",
        ],
        equations: [
          {
            label: "Concrete Initial Dataset Matrix",
            tex: String.raw`X = \begin{pmatrix} 2.5 & 2.4 \\ 0.5 & 0.7 \\ 2.2 & 2.9 \\ 1.9 & 2.2 \\ 3.1 & 3.0 \end{pmatrix} \in \mathbb{R}^{5 \times 2}`,
            caption:
              "Row i corresponds to sample i; Column 1 is feature X_1 and Column 2 is feature X_2.",
          },
        ],
      },
    ],
    takeaways: [
      "PCA requires complete continuous numeric matrices without missing values.",
      "Categorical variables cannot be used directly in Euclidean distance-based PCA.",
      "We trace a concrete 5 x 2 dataset across all 10 algorithmic steps.",
    ],
  },

  "feature-standardization": {
    slug: "feature-standardization",
    title: "Feature standardization",
    introduction:
      "Step 2 standardizes features to ensure equal scale. Because PCA maximizes variance, features with larger numeric magnitudes will dominate the principal components unless normalized to unit variance.",
    objectives: [
      "Calculate sample mean and sample standard deviation for each feature column.",
      "Apply Z-score standardization: z = (x - \\mu) / \\sigma.",
      "Understand when feature standardization is strictly mandatory.",
      "Trace standardization on our running 5x2 numerical dataset.",
    ],
    sections: [
      {
        title: "Z-score Formula and Column-Wise Statistics",
        paragraphs: [
          "For each feature column $j \\in \\{1, \\dots, p\\}$, we compute the sample mean $\\mu_j$ and sample standard deviation $\\sigma_j$:",
          "$$z_{ij} = \\frac{x_{ij} - \\mu_j}{\\sigma_j}$$",
          "For our running dataset:",
          "• Feature 1: Mean $\\mu_1 = \\frac{2.5 + 0.5 + 2.2 + 1.9 + 3.1}{5} = \\frac{10.2}{5} = 2.04$. Sample std $s_1 \\approx 0.9813$.",
          "• Feature 2: Mean $\\mu_2 = \\frac{2.4 + 0.7 + 2.9 + 2.2 + 3.0}{5} = \\frac{11.2}{5} = 2.24$. Sample std $s_2 \\approx 0.9181$.",
        ],
      },
      {
        title: "Standardized Data Matrix",
        paragraphs: [
          "Subtracting means and dividing by standard deviations yields the standardized data matrix $Z$:",
        ],
        equations: [
          {
            label: "Standardized Data Matrix Z",
            tex: String.raw`Z = \begin{pmatrix} 0.4688 & 0.1743 \\ -1.5693 & -1.6773 \\ 0.1631 & 0.7188 \\ -0.1427 & -0.0436 \\ 1.0802 & 0.8278 \end{pmatrix}`,
            caption: "Every column of Z now has mean 0 and sample variance 1.",
          },
        ],
      },
    ],
    takeaways: [
      "Standardization prevents features with large scales from artificially dominating PCA.",
      "Z-score transformation yields mean 0 and standard deviation 1 for all columns.",
      "Standardized data covariance equals the Pearson correlation matrix.",
    ],
  },

  "mean-centering": {
    slug: "mean-centering",
    title: "Mean centering",
    introduction:
      "Step 3 shifts the origin to the center of mass of the data cloud. Mean centering is mathematically mandatory so that the first principal component passes through the centroid rather than pointing from the arbitrary origin to the data mean.",
    objectives: [
      "Understand why mean centering is mathematically required for covariance calculations.",
      "Calculate centered coordinates: X_c = X - 1 \\mu^T.",
      "Observe what happens if PCA is run on uncentered data.",
      "Verify that the mean of centered data is strictly zero.",
    ],
    sections: [
      {
        title: "Mathematical Centering Formulation",
        paragraphs: [
          "Mean centering subtracts the empirical feature mean vector $\\boldsymbol{\\mu} \\in \\mathbb{R}^p$ from each sample row:",
        ],
        equations: [
          {
            label: "Mean-Centered Data Matrix",
            tex: String.raw`X_c = X - \mathbf{1}_n \boldsymbol{\mu}^\top = \begin{pmatrix} \mathbf{x}_1^\top - \boldsymbol{\mu}^\top \\ \vdots \\ \mathbf{x}_n^\top - \boldsymbol{\mu}^\top \end{pmatrix}`,
            caption:
              "\\mathbf{1}_n is an n x 1 vector of ones, and \\boldsymbol{\\mu} = \\frac{1}{n} X^\\top \\mathbf{1}_n is the centroid vector.",
          },
        ],
      },
      {
        title: "Numerical Demonstration",
        paragraphs: [
          "For our running dataset, subtracting $\\boldsymbol{\\mu} = (2.04, 2.24)^\\top$ from $X$ yields:",
          "$$X_c = \\begin{pmatrix} 2.5 - 2.04 & 2.4 - 2.24 \\\\ 0.5 - 2.04 & 0.7 - 2.24 \\\\ 2.2 - 2.04 & 2.9 - 2.24 \\\\ 1.9 - 2.04 & 2.2 - 2.24 \\\\ 3.1 - 2.04 & 3.0 - 2.24 \\end{pmatrix} = \\begin{pmatrix} 0.46 & 0.16 \\\\ -1.54 & -1.54 \\\\ 0.16 & 0.66 \\\\ -0.14 & -0.04 \\\\ 1.06 & 0.76 \\end{pmatrix}$$",
          "Checking the column sums: $0.46 - 1.54 + 0.16 - 0.14 + 1.06 = 0$. Centering is verified.",
        ],
      },
    ],
    takeaways: [
      "Mean centering shifts the origin of coordinate space directly to the data centroid.",
      "Without centering, PC1 simply connects the origin to the mean rather than capturing internal spread.",
      "Centered data columns have a sample mean of exactly zero.",
    ],
  },

  "covariance-matrix-calculation": {
    slug: "covariance-matrix-calculation",
    title: "Covariance matrix calculation",
    introduction:
      "Step 4 computes the sample covariance matrix \\Sigma from the mean-centered data. This symmetric p x p matrix captures all variances and pairwise linear relationships between features.",
    objectives: [
      "Compute \\Sigma using matrix multiplication: \\Sigma = \\frac{1}{n-1} X_c^T X_c.",
      "Understand the divisor n - 1 (Bessel's correction).",
      "Calculate the concrete covariance matrix for our running dataset.",
      "Inspect diagonal variances and off-diagonal covariance entries.",
    ],
    sections: [
      {
        title: "Matrix Multiplication Formula",
        paragraphs: [
          "Because $X_c$ is mean-centered, the sample covariance matrix is obtained directly by multiplying $X_c^\\top$ by $X_c$ and dividing by $n - 1 = 4$:",
        ],
        equations: [
          {
            label: "Covariance Matrix Formula",
            tex: String.raw`\Sigma = \frac{1}{n-1} X_c^\top X_c = \frac{1}{4} \begin{pmatrix} 0.46 & -1.54 & 0.16 & -0.14 & 1.06 \\ 0.16 & -1.54 & 0.66 & -0.04 & 0.76 \end{pmatrix} \begin{pmatrix} 0.46 & 0.16 \\ -1.54 & -1.54 \\ 0.16 & 0.66 \\ -0.14 & -0.04 \\ 1.06 & 0.76 \end{pmatrix}`,
            caption:
              "Computing X_c^T X_c aggregates sum of squared deviations and cross-products for all n observations.",
          },
        ],
      },
      {
        title: "Concrete Numerical Result",
        paragraphs: [
          "Performing the multiplications and dividing by 4 yields the exact sample covariance matrix:",
        ],
        equations: [
          {
            label: "Calculated Covariance Matrix",
            tex: String.raw`\Sigma = \begin{pmatrix} 0.9630 & 0.8245 \\ 0.8245 & 0.8430 \end{pmatrix}`,
            caption:
              "Var(X_1) = 0.9630, Var(X_2) = 0.8430, and Cov(X_1, X_2) = 0.8245. The strong positive covariance indicates high linear correlation.",
          },
        ],
      },
    ],
    takeaways: [
      "The covariance matrix \\Sigma is computed as \\frac{1}{n-1} X_c^T X_c.",
      "For p features, \\Sigma has dimensions p x p.",
      "Off-diagonal entries measure correlation; high off-diagonal values indicate redundancy suitable for PCA.",
    ],
  },

  "eigenvalue-and-eigenvector-calculation": {
    slug: "eigenvalue-and-eigenvector-calculation",
    title: "Eigenvalue and eigenvector calculation",
    introduction:
      "Step 5 performs eigen-decomposition on the sample covariance matrix \\Sigma, solving the characteristic equation to extract eigenvalues and finding their corresponding unit eigenvectors.",
    objectives: [
      "Solve the characteristic polynomial equation: det(\\Sigma - \\lambda I) = 0.",
      "Calculate the concrete eigenvalues for our running covariance matrix.",
      "Solve the linear system (\\Sigma - \\lambda I)w = 0 for the eigenvectors.",
      "Normalize eigenvectors to unit length: ||w|| = 1.",
    ],
    sections: [
      {
        title: "Solving the Characteristic Polynomial",
        paragraphs: [
          "For our matrix $\\Sigma = \\begin{pmatrix} 0.9630 & 0.8245 \\\\ 0.8245 & 0.8430 \\end{pmatrix}$:",
          "$$\\det(\\Sigma - \\lambda I) = (0.9630 - \\lambda)(0.8430 - \\lambda) - (0.8245)^2 = 0$$",
          "$$\\lambda^2 - 1.8060\\lambda + 0.8118 - 0.6798 = \\lambda^2 - 1.8060\\lambda + 0.1320 = 0$$",
          "Using the quadratic formula $\\lambda = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$:",
          "$$\\lambda = \\frac{1.8060 \\pm \\sqrt{3.2616 - 0.5280}}{2} = \\frac{1.8060 \\pm \\sqrt{2.7336}}{2} = \\frac{1.8060 \\pm 1.6534}{2}$$",
        ],
        equations: [
          {
            label: "Calculated Eigenvalues",
            tex: String.raw`\lambda_1 = 1.7297, \quad \lambda_2 = 0.0763`,
            caption:
              "Total variance \\lambda_1 + \\lambda_2 = 1.8060, matching tr(\\Sigma) = 0.9630 + 0.8430 = 1.8060 exactly.",
          },
        ],
      },
      {
        title: "Solving for Unit Eigenvectors",
        paragraphs: [
          "For $\\lambda_1 = 1.7297$, solve $(\\Sigma - \\lambda_1 I)\\mathbf{w}_1 = \\mathbf{0}$:",
          "$$\\begin{pmatrix} 0.9630 - 1.7297 & 0.8245 \\\\ 0.8245 & 0.8430 - 1.7297 \\end{pmatrix} \\begin{pmatrix} w_{11} \\\\ w_{21} \\end{pmatrix} = \\begin{pmatrix} -0.7667 & 0.8245 \\\\ 0.8245 & -0.8867 \\end{pmatrix} \\begin{pmatrix} w_{11} \\\\ w_{21} \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$$",
          "Setting $w_{21} = 1 \\implies w_{11} = \\frac{0.8245}{0.7667} = 1.0754$. Normalizing to unit length:",
          "$$\\mathbf{w}_1 = \\begin{pmatrix} 0.7323 \\\\ 0.6810 \\end{pmatrix}, \\quad \\mathbf{w}_2 = \\begin{pmatrix} -0.6810 \\\\ 0.7323 \\end{pmatrix}$$",
          "Notice $\\mathbf{w}_1^\\top \\mathbf{w}_2 = (0.7323)(-0.6810) + (0.6810)(0.7323) = 0$. The eigenvectors are strictly orthogonal.",
        ],
      },
    ],
    takeaways: [
      "Eigenvalues are roots of the characteristic equation det(\\Sigma - \\lambda I) = 0.",
      "Eigenvectors are found by solving the null space system (\\Sigma - \\lambda I)w = 0.",
      "Unit normalization ensures ||w_j|| = 1, preserving scale during projections.",
    ],
  },

  "sorting-eigenvalues": {
    slug: "sorting-eigenvalues",
    title: "Sorting eigenvalues",
    introduction:
      "Step 6 sorts the eigenvalues in descending order and reorders the corresponding eigenvector columns accordingly. This ensures the first component represents the axis of greatest variance.",
    objectives: [
      "Sort eigenvalues in descending order: \\lambda_1 >= \\lambda_2 >= ... >= \\lambda_p.",
      "Permute eigenvector columns to preserve exact eigenvalue-eigenvector pairings.",
      "Understand why proper ordering is required for dimensional truncation.",
      "Apply sorting to our numerical example.",
    ],
    sections: [
      {
        title: "Descending Permutation",
        paragraphs: [
          "Let $\\{\\lambda_1, \\dots, \\lambda_p\\}$ be the unsorted set of eigenvalues with corresponding eigenvectors $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_p\\}$.",
          "We construct a permutation matrix $P$ such that:",
          "$$\\lambda_{(1)} \\ge \\lambda_{(2)} \\ge \\dots \\ge \\lambda_{(p)}$$",
          "The column vectors of the eigenvector matrix $W$ are permuted by the exact same order:",
          "$$W_{\\text{sorted}} = \\begin{pmatrix} \\mathbf{w}_{(1)} & \\mathbf{w}_{(2)} & \\dots & \\mathbf{w}_{(p)} \\end{pmatrix}$$",
          "In our concrete running example:",
          "$$\\lambda_1 = 1.7297 \\ge \\lambda_2 = 0.0763$$",
          "Eigenvector 1 aligns with $\\lambda_1$, and Eigenvector 2 aligns with $\\lambda_2$.",
        ],
      },
    ],
    takeaways: [
      "Eigenvalues must be sorted in descending order: \\lambda_1 >= \\lambda_2 >= ... >= \\lambda_p.",
      "Eigenvector columns must be rearranged to match the sorted eigenvalue indices.",
      "The first column of W corresponds to PC1, the second to PC2, and so on.",
    ],
  },

  "selecting-principal-components": {
    slug: "selecting-principal-components",
    title: "Selecting principal components",
    introduction:
      "Step 7 chooses the number of principal components k to retain (where k < p). This decision defines the compression level and determines the dimensionality of the target subspace.",
    objectives: [
      "Evaluate Explained Variance Ratio for each sorted component.",
      "Select k using cumulative variance thresholds.",
      "Decide k = 1 vs k = 2 for our running dataset.",
      "Analyze the trade-off between dimensionality reduction and information loss.",
    ],
    sections: [
      {
        title: "Explained Variance Ratio Analysis",
        paragraphs: [
          "In our running example, total variance is $\\lambda_1 + \\lambda_2 = 1.7297 + 0.0763 = 1.8060$:",
          "• $\\operatorname{EVR}_1 = \\frac{1.7297}{1.8060} = 0.9577$ ($95.77\\%$ of total variance).",
          "• $\\operatorname{EVR}_2 = \\frac{0.0763}{1.8060} = 0.0423$ ($4.23\\%$ of total variance).",
        ],
        equations: [
          {
            label: "Dimensionality Decision",
            tex: String.raw`k = 1 \implies \text{Retains } 95.77\% \text{ of variance}, \quad \text{Loss } = 4.23\%`,
            caption:
              "By choosing k = 1, we reduce dimensionality by 50% while retaining over 95.7% of all dataset variance.",
          },
        ],
      },
    ],
    takeaways: [
      "EVR reveals the exact percentage of information carried by each component.",
      "Selecting k truncates the feature space from p dimensions to k dimensions.",
      "For our running dataset, k = 1 captures 95.77% of all data variance.",
    ],
  },

  "constructing-the-projection-matrix": {
    slug: "constructing-the-projection-matrix",
    title: "Constructing the projection matrix",
    introduction:
      "Step 8 forms the projection matrix W_k by extracting the first k columns of the sorted eigenvector matrix. This p x k matrix serves as the linear operator that maps high-dimensional points into the lower-dimensional subspace.",
    objectives: [
      "Construct W_k \\in \\mathbb{R}^{p \\times k} from the leading k eigenvectors.",
      "Verify column orthonormality: W_k^T W_k = I_k.",
      "Understand the geometric function of W_k as a subspace basis.",
      "Formulate W_1 for our running dataset.",
    ],
    sections: [
      {
        title: "Matrix Construction and Properties",
        paragraphs: [
          "The projection matrix $W_k \\in \\mathbb{R}^{p \\times k}$ is defined as:",
          "$$W_k = \\begin{pmatrix} \\mathbf{w}_1 & \\mathbf{w}_2 & \\dots & \\mathbf{w}_k \\end{pmatrix}$$",
          "Because its columns are unit eigenvectors from an orthogonal set:",
          "$$W_k^\\top W_k = I_k$$",
          "For our running example with $k = 1$:",
        ],
        equations: [
          {
            label: "Concrete Projection Matrix W_1",
            tex: String.raw`W_1 = \begin{pmatrix} 0.7323 \\ 0.6810 \end{pmatrix} \in \mathbb{R}^{2 \times 1}`,
            caption:
              "W_1 has p = 2 rows and k = 1 column, mapping vectors from \\mathbb{R}^2 down to \\mathbb{R}^1.",
          },
        ],
      },
    ],
    takeaways: [
      "W_k contains the top k orthonormal eigenvectors as columns.",
      "Its shape is p x k (original features by retained components).",
      "W_k^T W_k = I_k confirms orthonormal columns.",
    ],
  },

  "transforming-the-original-dataset": {
    slug: "transforming-the-original-dataset",
    title: "Transforming the original dataset",
    introduction:
      "Step 9 projects the mean-centered dataset onto the principal subspace via matrix multiplication: Z = X_c W_k. The resulting n x k matrix contains the principal component scores.",
    objectives: [
      "Compute projected coordinates: Z = X_c W_k.",
      "Perform the matrix multiplication for all 5 samples in our running dataset.",
      "Interpret principal component scores as signed coordinates along the new axis.",
      "Verify that the sample variance of the scores matches \\lambda_1.",
    ],
    sections: [
      {
        title: "Matrix Projection Multiplication",
        paragraphs: [
          "Multiplying our $5 \\times 2$ mean-centered matrix $X_c$ by the $2 \\times 1$ projection matrix $W_1$:",
        ],
        equations: [
          {
            label: "Transformed Scores Calculation",
            tex: String.raw`Z = X_c W_1 = \begin{pmatrix} 0.46 & 0.16 \\ -1.54 & -1.54 \\ 0.16 & 0.66 \\ -0.14 & -0.04 \\ 1.06 & 0.76 \end{pmatrix} \begin{pmatrix} 0.7323 \\ 0.6810 \end{pmatrix} = \begin{pmatrix} 0.4458 \\ -2.1765 \\ 0.5666 \\ -0.1298 \\ 1.2938 \end{pmatrix} \in \mathbb{R}^{5 \times 1}`,
            caption:
              "Each entry is the 1D score z_{i1} for sample i along the first principal component axis.",
          },
        ],
      },
      {
        title: "Verifying the Captured Variance",
        paragraphs: [
          "Let us compute the sample variance of this 1D transformed dataset $Z$:",
          "$$\\bar{z} = \\frac{0.4458 - 2.1765 + 0.5666 - 0.1298 + 1.2938}{5} = 0.0000$$",
          "$$\\operatorname{Var}(Z) = \\frac{(0.4458)^2 + (-2.1765)^2 + (0.5666)^2 + (-0.1298)^2 + (1.2938)^2}{4} = \\frac{6.9189}{4} = 1.7297$$",
          "The calculated sample variance is **exactly 1.7297**, identical to the first eigenvalue $\\lambda_1$! The mathematical theory is fully verified by the numbers.",
        ],
      },
    ],
    takeaways: [
      "The transformed matrix Z = X_c W_k has dimensions n x k.",
      "Each score z_{ij} is the signed distance of sample i along principal axis j.",
      "The sample variance of scores along PC_j matches eigenvalue \\lambda_j exactly.",
    ],
  },

  "evaluating-explained-variance": {
    slug: "evaluating-explained-variance",
    title: "Evaluating explained variance",
    introduction:
      "Step 10 reconstructs the dataset back into the original feature space and calculates the reconstruction error, providing a complete quantitative audit of the PCA reduction.",
    objectives: [
      "Reconstruct approximations: \\hat{X} = Z W_k^T + \\mathbf{1}\\boldsymbol{\\mu}^T.",
      "Calculate sample-by-sample reconstruction error vectors.",
      "Compute Mean Squared Reconstruction Error (MSRE).",
      "Verify that MSRE equals the discarded eigenvalue \\lambda_2.",
    ],
    sections: [
      {
        title: "Reconstruction Formula and Calculation",
        paragraphs: [
          "To reconstruct the data in the original 2D space, multiply $Z$ by $W_1^\\top$ and add back the mean vector $\\boldsymbol{\\mu} = (2.04, 2.24)^\\top$:",
          "$$\\hat{X} = Z W_1^\\top + \\mathbf{1}_5 \\boldsymbol{\\mu}^\\top$$",
          "For Sample 1:",
          "$$\\hat{\\mathbf{x}}_{1,c} = 0.4458 \\begin{pmatrix} 0.7323 \\\\ 0.6810 \\end{pmatrix} = \\begin{pmatrix} 0.3265 \\\\ 0.3036 \\end{pmatrix}$$",
          "$$\\hat{\\mathbf{x}}_1 = \\begin{pmatrix} 0.3265 \\\\ 0.3036 \\end{pmatrix} + \\begin{pmatrix} 2.04 \\\\ 2.24 \\end{pmatrix} = \\begin{pmatrix} 2.3665 \\\\ 2.5436 \\end{pmatrix}$$",
          "Original point was $(2.5, 2.4)^\\top$; reconstructed approximation is $(2.37, 2.54)^\\top$.",
        ],
      },
      {
        title: "Reconstruction Error vs Discarded Eigenvalues",
        paragraphs: [
          "Summing the squared Euclidean distances between all original points and reconstructed points:",
          "$$\\text{MSRE} = \\frac{1}{4} \\sum_{i=1}^5 \\|\\mathbf{x}_i - \\hat{\\mathbf{x}}_i\\|^2 = 0.0763$$",
          "The MSRE is **exactly equal to $\\lambda_2 = 0.0763$**! Discarding the second component loses exactly $\\lambda_2$ in variance, while the remaining $1.7297$ is fully retained.",
        ],
      },
    ],
    takeaways: [
      "Reconstruction formula: \\hat{X} = Z W_k^T + \\mu.",
      "The difference X - \\hat{X} represents the residual projection error.",
      "Mean squared reconstruction error equals the sum of discarded eigenvalues \\sum_{j=k+1}^p \\lambda_j.",
    ],
  },
};
