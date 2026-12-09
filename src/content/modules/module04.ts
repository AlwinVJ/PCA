import type { LessonContent } from "../types";

export const module04Lessons: Record<string, LessonContent> = {
  "dataset-preparation": {
    slug: "dataset-preparation",
    title: "Dataset preparation",
    introduction:
      "Step 1 of the PCA algorithm is data preparation. Before applying matrix operations, data must be structured into an $n \\times p$ matrix of continuous numerical variables with missing values handled appropriately.",
    objectives: [
      "Structure tabular observations into a continuous matrix $X \\in \\mathbb{R}^{n \\times p}$.",
      "Handle missing values appropriately before matrix multiplication.",
      "Identify non-continuous and categorical features that require alternative techniques.",
      "Validate matrix shapes and degrees of freedom ($n > p$ or $p > n$).",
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
              "Row $i$ corresponds to sample $i$; Column 1 is feature $X_1$ and Column 2 is feature $X_2$.",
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
      "Step 2 examines whether features should be standardized to unit variance. Because PCA maximizes variance, features with larger numeric magnitudes dominate unscaled covariance matrices unless variables share comparable physical scales.",
    objectives: [
      "Calculate sample mean and sample standard deviation for each feature column.",
      "Apply Z-score standardization: $z = (x - \\mu) / \\sigma$.",
      "Understand when standardization is required vs when mean centering alone suffices.",
      "Verify exact standardized values on our running $5 \\times 2$ numerical dataset.",
    ],
    sections: [
      {
        title: "Z-score Formula and Column-Wise Statistics",
        paragraphs: [
          "For each feature column $j \\in \\{1, \\dots, p\\}$, we compute the sample mean $\\mu_j$ and sample standard deviation $s_j$ (using $n - 1$ degrees of freedom):",
          "$$z_{ij} = \\frac{x_{ij} - \\mu_j}{s_j}$$",
          "For our running dataset ($n = 5$):",
          "• Feature 1: Mean $\\mu_1 = \\frac{2.5 + 0.5 + 2.2 + 1.9 + 3.1}{5} = \\frac{10.2}{5} = 2.04$. Sample variance $s_1^2 = \\frac{3.7520}{4} = 0.9380$, so sample std $s_1 = \\sqrt{0.9380} \\approx 0.9685$.",
          "• Feature 2: Mean $\\mu_2 = \\frac{2.4 + 0.7 + 2.9 + 2.2 + 3.0}{5} = \\frac{11.2}{5} = 2.24$. Sample variance $s_2^2 = \\frac{3.4120}{4} = 0.8530$, so sample std $s_2 = \\sqrt{0.8530} \\approx 0.9236$.",
        ],
      },
      {
        title: "Standardized Data Matrix",
        paragraphs: [
          "Subtracting means and dividing by sample standard deviations yields the standardized data matrix $Z$ (for correlation-based PCA):",
        ],
        equations: [
          {
            label: "Standardized Data Matrix Z",
            tex: String.raw`Z = \begin{pmatrix} 0.4750 & 0.1732 \\ -1.5901 & -1.6674 \\ 0.1652 & 0.7146 \\ -0.1446 & -0.0433 \\ 1.0945 & 0.8229 \end{pmatrix}`,
            caption:
              "Every column of $Z$ now has mean $0$ and sample variance $1$. In Steps 3–10 below, both features are commensurate in magnitude ($s_1 \\approx s_2$), so we continue tracing standard covariance-based PCA on the raw mean-centered matrix $X_c$.",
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
      "Calculate centered coordinates: $X_c = X - \\mathbf{1}_n \\boldsymbol{\\mu}^\\top$.",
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
              "$\\mathbf{1}_n$ is an $n \\times 1$ vector of ones, and $\\boldsymbol{\\mu} = \\frac{1}{n} X^\\top \\mathbf{1}_n$ is the centroid vector.",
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
      "Step 4 computes the sample covariance matrix $\\Sigma$ from the mean-centered data. This symmetric $p \\times p$ matrix captures all variances and pairwise linear relationships between features.",
    objectives: [
      "Compute $\\Sigma$ using matrix multiplication: $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$.",
      "Understand the divisor $n - 1$ (Bessel's correction).",
      "Calculate the exact covariance matrix for our running dataset.",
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
              "Computing $X_c^\\top X_c$ aggregates sum of squared deviations ($3.7520, 3.4120$) and cross-products ($3.3620$) for all $n$ observations.",
          },
        ],
      },
      {
        title: "Concrete Numerical Result",
        paragraphs: [
          "Performing the multiplications and dividing by $4$ yields the exact sample covariance matrix:",
        ],
        equations: [
          {
            label: "Calculated Covariance Matrix",
            tex: String.raw`\Sigma = \begin{pmatrix} 0.9380 & 0.8405 \\ 0.8405 & 0.8530 \end{pmatrix}`,
            caption:
              "$\\operatorname{Var}(X_1) = 0.9380$, $\\operatorname{Var}(X_2) = 0.8530$, and $\\operatorname{Cov}(X_1, X_2) = 0.8405$. The strong positive covariance indicates high linear correlation.",
          },
        ],
      },
    ],
    takeaways: [
      "The covariance matrix $\\Sigma$ is computed as $\\frac{1}{n-1} X_c^\\top X_c$.",
      "For $p$ features, $\\Sigma$ has dimensions $p \\times p$.",
      "Off-diagonal entries measure joint linear association; strong covariance indicates shared variance compressible via PCA.",
    ],
  },

  "eigenvalue-and-eigenvector-calculation": {
    slug: "eigenvalue-and-eigenvector-calculation",
    title: "Eigenvalue and eigenvector calculation",
    introduction:
      "Step 5 performs eigen-decomposition on the sample covariance matrix $\\Sigma$, solving the characteristic equation to extract eigenvalues and finding their corresponding unit eigenvectors.",
    objectives: [
      "Solve the characteristic polynomial equation: $\\det(\\Sigma - \\lambda I) = 0$.",
      "Calculate the exact eigenvalues for our running covariance matrix.",
      "Solve the linear system $(\\Sigma - \\lambda I)\\mathbf{w} = \\mathbf{0}$ for the eigenvectors.",
      "Normalize eigenvectors to unit length: $\\|\\mathbf{w}\\|_2 = 1$.",
    ],
    sections: [
      {
        title: "Solving the Characteristic Polynomial",
        paragraphs: [
          "For our matrix $\\Sigma = \\begin{pmatrix} 0.9380 & 0.8405 \\\\ 0.8405 & 0.8530 \\end{pmatrix}$:",
          "$$\\det(\\Sigma - \\lambda I) = (0.9380 - \\lambda)(0.8530 - \\lambda) - (0.8405)^2 = 0$$",
          "$$\\lambda^2 - 1.7910\\lambda + 0.800114 - 0.706440 = \\lambda^2 - 1.7910\\lambda + 0.093674 = 0$$",
          "Using the quadratic formula $\\lambda = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$:",
          "$$\\lambda = \\frac{1.7910 \\pm \\sqrt{3.207681 - 0.374695}}{2} = \\frac{1.7910 \\pm \\sqrt{2.832986}}{2} = \\frac{1.7910 \\pm 1.6831}{2}$$",
        ],
        equations: [
          {
            label: "Calculated Eigenvalues",
            tex: String.raw`\lambda_1 \approx 1.7371, \quad \lambda_2 \approx 0.0539`,
            caption:
              "Total variance $\\lambda_1 + \\lambda_2 = 1.7910$, matching $\\operatorname{tr}(\\Sigma) = 0.9380 + 0.8530 = 1.7910$ exactly.",
          },
        ],
      },
      {
        title: "Solving for Unit Eigenvectors",
        paragraphs: [
          "For $\\lambda_1 \\approx 1.7371$, solve $(\\Sigma - \\lambda_1 I)\\mathbf{w}_1 = \\mathbf{0}$:",
          "$$\\begin{pmatrix} 0.9380 - 1.7371 & 0.8405 \\\\ 0.8405 & 0.8530 - 1.7371 \\end{pmatrix} \\begin{pmatrix} w_{11} \\\\ w_{21} \\end{pmatrix} = \\begin{pmatrix} -0.7991 & 0.8405 \\\\ 0.8405 & -0.8841 \\end{pmatrix} \\begin{pmatrix} w_{11} \\\\ w_{21} \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$$",
          "Setting $w_{21} = 1 \\implies w_{11} = \\frac{0.8405}{0.7991} \\approx 1.0518$. Normalizing to unit length ($\\sqrt{1.0518^2 + 1^2} \\approx 1.4513$):",
          "$$\\mathbf{w}_1 \\approx \\begin{pmatrix} 0.7247 \\\\ 0.6890 \\end{pmatrix}, \\quad \\mathbf{w}_2 \\approx \\begin{pmatrix} -0.6890 \\\\ 0.7247 \\end{pmatrix}$$",
          "Notice $\\mathbf{w}_1^\\top \\mathbf{w}_2 = (0.7247)(-0.6890) + (0.6890)(0.7247) = 0$. The eigenvectors are strictly orthogonal.",
        ],
      },
    ],
    takeaways: [
      "Eigenvalues are roots of the characteristic equation $\\det(\\Sigma - \\lambda I) = 0$.",
      "Eigenvectors are found by solving the null space system $(\\Sigma - \\lambda I)\\mathbf{w} = \\mathbf{0}$.",
      "Unit normalization ensures $\\|\\mathbf{w}_j\\|_2 = 1$, preserving scale during projections.",
    ],
  },

  "sorting-eigenvalues": {
    slug: "sorting-eigenvalues",
    title: "Sorting eigenvalues",
    introduction:
      "Step 6 sorts the eigenvalues in descending order and reorders the corresponding eigenvector columns accordingly. This ensures the first component represents the axis of greatest variance.",
    objectives: [
      "Sort eigenvalues in descending order: $\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_p$.",
      "Permute eigenvector columns to preserve exact eigenvalue-eigenvector pairings.",
      "Understand why proper ordering is required for dimensional truncation.",
      "Apply sorting to our numerical example.",
    ],
    sections: [
      {
        title: "Descending Permutation",
        paragraphs: [
          "Let $\\{\\lambda_1, \\dots, \\lambda_p\\}$ be the unsorted set of eigenvalues with corresponding eigenvectors $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_p\\}$.",
          "We order the eigenpairs such that:",
          "$$\\lambda_{(1)} \\ge \\lambda_{(2)} \\ge \\dots \\ge \\lambda_{(p)}$$",
          "The column vectors of the eigenvector matrix $W$ are permuted in the exact same order:",
          "$$W_{\\text{sorted}} = \\begin{pmatrix} \\mathbf{w}_{(1)} & \\mathbf{w}_{(2)} & \\dots & \\mathbf{w}_{(p)} \\end{pmatrix}$$",
          "In our concrete running example:",
          "$$\\lambda_1 = 1.7371 \\ge \\lambda_2 = 0.0539$$",
          "Eigenvector $\\mathbf{w}_1$ aligns with $\\lambda_1$, and eigenvector $\\mathbf{w}_2$ aligns with $\\lambda_2$.",
        ],
      },
    ],
    takeaways: [
      "Eigenvalues must be sorted in descending order: $\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_p$.",
      "Eigenvector columns must be rearranged to match the sorted eigenvalue indices.",
      "The first column of $W$ corresponds to PC1, the second to PC2, and so on.",
    ],
  },

  "selecting-principal-components": {
    slug: "selecting-principal-components",
    title: "Selecting principal components",
    introduction:
      "Step 7 chooses the number of principal components $k$ to retain (where $k < p$). This decision defines the compression level and determines the dimensionality of the target subspace.",
    objectives: [
      "Evaluate Explained Variance Ratio for each sorted component.",
      "Select $k$ using cumulative variance thresholds.",
      "Decide $k = 1$ vs $k = 2$ for our running dataset.",
      "Analyze the trade-off between dimensionality reduction and information loss.",
    ],
    sections: [
      {
        title: "Explained Variance Ratio Analysis",
        paragraphs: [
          "In our running example, total variance is $\\lambda_1 + \\lambda_2 = 1.7371 + 0.0539 = 1.7910$:",
          "• $\\operatorname{EVR}_1 = \\frac{1.7371}{1.7910} \\approx 0.9699$ ($96.99\\%$ of total variance).",
          "• $\\operatorname{EVR}_2 = \\frac{0.0539}{1.7910} \\approx 0.0301$ ($3.01\\%$ of total variance).",
        ],
        equations: [
          {
            label: "Dimensionality Decision",
            tex: String.raw`k = 1 \implies \text{Retains } 96.99\% \text{ of variance}, \quad \text{Loss } = 3.01\%`,
            caption:
              "By choosing $k = 1$, we reduce dimensionality by $50\\%$ while retaining nearly $97\\%$ of all dataset variance.",
          },
        ],
      },
    ],
    takeaways: [
      "EVR reveals the exact percentage of variance carried by each component.",
      "Selecting $k$ truncates the feature space from $p$ dimensions to $k$ dimensions.",
      "For our running dataset, $k = 1$ captures $96.99\\%$ of all sample variance.",
    ],
  },

  "constructing-the-projection-matrix": {
    slug: "constructing-the-projection-matrix",
    title: "Constructing the projection matrix",
    introduction:
      "Step 8 forms the projection matrix $W_k$ by extracting the first $k$ columns of the sorted eigenvector matrix. This $p \\times k$ matrix serves as the linear operator that maps high-dimensional points into the lower-dimensional subspace.",
    objectives: [
      "Construct $W_k \\in \\mathbb{R}^{p \\times k}$ from the leading $k$ eigenvectors.",
      "Verify column orthonormality: $W_k^\\top W_k = I_k$.",
      "Understand the geometric function of $W_k$ as a subspace basis.",
      "Formulate $W_1$ for our running dataset.",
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
            tex: String.raw`W_1 = \begin{pmatrix} 0.7247 \\ 0.6890 \end{pmatrix} \in \mathbb{R}^{2 \times 1}`,
            caption:
              "$W_1$ has $p = 2$ rows and $k = 1$ column, mapping vectors from $\\mathbb{R}^2$ down to $\\mathbb{R}^1$.",
          },
        ],
      },
    ],
    takeaways: [
      "$W_k$ contains the top $k$ orthonormal eigenvectors as columns.",
      "Its shape is $p \\times k$ (original features by retained components).",
      "$W_k^\\top W_k = I_k$ confirms orthonormal columns.",
    ],
  },

  "transforming-the-original-dataset": {
    slug: "transforming-the-original-dataset",
    title: "Transforming the original dataset",
    introduction:
      "Step 9 projects the mean-centered dataset onto the principal subspace via matrix multiplication: $Z = X_c W_k$. The resulting $n \\times k$ matrix contains the principal component scores.",
    objectives: [
      "Compute projected coordinates (scores): $Z = X_c W_k$.",
      "Perform the matrix multiplication for all 5 samples in our running dataset.",
      "Interpret principal component scores as signed coordinates along the new axis.",
      "Verify that the sample variance of the scores matches $\\lambda_1$.",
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
            tex: String.raw`Z = X_c W_1 = \begin{pmatrix} 0.46 & 0.16 \\ -1.54 & -1.54 \\ 0.16 & 0.66 \\ -0.14 & -0.04 \\ 1.06 & 0.76 \end{pmatrix} \begin{pmatrix} 0.7247 \\ 0.6890 \end{pmatrix} = \begin{pmatrix} 0.4436 \\ -2.1772 \\ 0.5707 \\ -0.1290 \\ 1.2919 \end{pmatrix} \in \mathbb{R}^{5 \times 1}`,
            caption:
              "Each entry is the 1D score $z_{i1}$ for sample $i$ along the first principal component axis.",
          },
        ],
      },
      {
        title: "Verifying the Captured Variance",
        paragraphs: [
          "Let us compute the sample variance of this 1D transformed dataset $Z$:",
          "$$\\bar{z} = \\frac{0.4436 - 2.1772 + 0.5707 - 0.1290 + 1.2919}{5} = 0.0000$$",
          "$$\\operatorname{Var}(Z) = \\frac{(0.4436)^2 + (-2.1772)^2 + (0.5707)^2 + (-0.1290)^2 + (1.2919)^2}{4} = \\frac{6.9483}{4} \\approx 1.7371$$",
          "The calculated sample variance is **exactly $1.7371$**, matching the first eigenvalue $\\lambda_1$!",
        ],
      },
    ],
    takeaways: [
      "The transformed matrix $Z = X_c W_k$ has dimensions $n \\times k$.",
      "Each score $z_{ij}$ is the signed coordinate of sample $i$ along principal axis $j$.",
      "The sample variance of scores along $\\text{PC}_j$ matches eigenvalue $\\lambda_j$ exactly.",
    ],
  },

  "evaluating-explained-variance": {
    slug: "evaluating-explained-variance",
    title: "Evaluating explained variance",
    introduction:
      "Step 10 reconstructs the dataset back into the original feature space and calculates the reconstruction error, providing a complete quantitative audit of the PCA reduction.",
    objectives: [
      "Reconstruct approximations: $\\hat{X} = Z W_k^\\top + \\mathbf{1}_n \\boldsymbol{\\mu}^\\top$.",
      "Calculate sample-by-sample reconstruction error vectors.",
      "Compute total Frobenius squared reconstruction error $\\|X - \\hat{X}\\|_F^2$ and MSE.",
      "Verify that $\\frac{1}{n-1}\\|X - \\hat{X}\\|_F^2$ equals the discarded eigenvalue $\\lambda_2$.",
    ],
    sections: [
      {
        title: "Reconstruction Formula and Calculation",
        paragraphs: [
          "To reconstruct the data in the original 2D space, multiply $Z$ by $W_1^\\top$ and add back the mean vector $\\boldsymbol{\\mu} = (2.04, 2.24)^\\top$:",
          "$$\\hat{X} = Z W_1^\\top + \\mathbf{1}_5 \\boldsymbol{\\mu}^\\top$$",
          "For Sample 1 ($z_{11} = 0.4436$):",
          "$$\\hat{\\mathbf{x}}_{1,c} = 0.4436 \\begin{pmatrix} 0.7247 \\\\ 0.6890 \\end{pmatrix} = \\begin{pmatrix} 0.3215 \\\\ 0.3057 \\end{pmatrix}$$",
          "$$\\hat{\\mathbf{x}}_1 = \\begin{pmatrix} 0.3215 \\\\ 0.3057 \\end{pmatrix} + \\begin{pmatrix} 2.04 \\\\ 2.24 \\end{pmatrix} = \\begin{pmatrix} 2.3615 \\\\ 2.5457 \\end{pmatrix}$$",
          "Original point was $(2.5, 2.4)^\\top$; the reconstructed approximation is $(2.3615, 2.5457)^\\top$.",
        ],
      },
      {
        title: "Reconstruction Error vs Discarded Eigenvalues",
        paragraphs: [
          "Summing the squared Euclidean distances across all 5 points gives total squared Frobenius reconstruction error $\\|X - \\hat{X}\\|_F^2 \\approx 0.2157$. Dividing by $(n - 1) = 4$ matches the discarded eigenvalue:",
          "$$\\frac{1}{n-1}\\|X - \\hat{X}\\|_F^2 = \\frac{0.2157}{4} \\approx 0.0539 = \\lambda_2$$",
          "Dividing instead by sample count $n = 5$ gives the sample Mean Squared Error $\\text{MSE} = \\frac{0.2157}{5} \\approx 0.0431 = \\frac{n-1}{n}\\lambda_2$. Discarding $\\text{PC}_2$ loses exactly $\\lambda_2$ in sample variance while retaining $1.7371$ ($96.99\\%$) along $\\text{PC}_1$.",
        ],
      },
    ],
    takeaways: [
      "Reconstruction maps low-dimensional scores back to the original feature space via $\\hat{X} = Z W_k^\\top + \\mathbf{1}_n\\boldsymbol{\\mu}^\\top$.",
      "Total Frobenius reconstruction error satisfies $\\|X - \\hat{X}\\|_F^2 = (n-1)\\sum_{j=k+1}^p \\lambda_j$.",
      "For our $5 \\times 2$ dataset with $k = 1$, $\\frac{1}{4}\\|X - \\hat{X}\\|_F^2 = 0.0539 = \\lambda_2$.",
    ],
  },
};
