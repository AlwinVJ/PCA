import type { LessonContent } from "../types";

export const module01Lessons: Record<string, LessonContent> = {
  "what-is-pca": {
    slug: "what-is-pca",
    title: "What is PCA?",
    introduction:
      "Principal Component Analysis (PCA) is an unsupervised linear dimensionality reduction technique invented by Karl Pearson in 1901 and independently expanded by Harold Hotelling in 1933. It transforms a set of correlated variables into a smaller set of linearly uncorrelated variables called principal components, ordered such that the first few retain most of the variation present in the original dataset.",
    objectives: [
      "Understand the formal mathematical definition of Principal Component Analysis.",
      "Distinguish between original features and synthetic principal components.",
      "Grasp the dual perspectives of PCA: variance maximization and reconstruction error minimization.",
      "Identify the core assumptions and linear nature of the algorithm.",
    ],
    sections: [
      {
        title: "Formal Definition",
        paragraphs: [
          "Formally, given a dataset matrix $X \\in \\mathbb{R}^{n \\times p}$ comprising $n$ observations and $p$ features, Principal Component Analysis seeks an orthogonal linear transformation $W \\in \\mathbb{R}^{p \\times p}$ that maps each data point $\\mathbf{x}_i \\in \\mathbb{R}^p$ to a new coordinate system $\\mathbf{z}_i \\in \\mathbb{R}^p$:",
        ],
        equations: [
          {
            label: "Linear Coordinate Transformation",
            tex: String.raw`\mathbf{z}_i = W^\top (\mathbf{x}_i - \boldsymbol{\mu})`,
            where: [
              {
                symbol: String.raw`\boldsymbol{\mu} \in \mathbb{R}^p`,
                description:
                  "Represents the empirical mean vector, containing the mean values of all $p$ features.",
              },
              {
                symbol: String.raw`W`,
                description:
                  "An orthogonal matrix whose columns are the eigenvectors of the sample covariance matrix.",
              },
            ],
          },
        ],
      },
      {
        title: "Dual Theoretical Perspectives",
        paragraphs: [
          "PCA can be derived from two equivalent mathematical objectives that yield identical principal axes:",
          "1. **Maximum Variance Formulation**: We seek a sequence of unit-length direction vectors $\\mathbf{w}_1, \\mathbf{w}_2, \\dots, \\mathbf{w}_p$ such that the variance of the projected data along each vector is maximized, subject to each subsequent vector being mutually orthogonal to all prior vectors.",
          "2. **Minimum Reconstruction Error Formulation**: We seek an optimal $k$-dimensional linear subspace ($k < p$) such that the sum of squared Euclidean distances between the original high-dimensional points and their orthogonal projections onto the subspace is minimized.",
        ],
        equations: [
          {
            label: "Equivalence of Objectives",
            tex: String.raw`\arg\max_{\mathbf{w}} \operatorname{Var}(X\mathbf{w}) \iff \arg\min_{\mathbf{w}} \sum_{i=1}^n \|\mathbf{x}_i - \hat{\mathbf{x}}_i\|^2 \quad \text{subject to } \|\mathbf{w}\|_2 = 1`,
            caption:
              "Maximizing captured variance along an axis directly minimizes the residual projection error perpendicular to it (Pythagorean theorem in feature space).",
          },
        ],
      },
      {
        title: "Core Mechanics and Assumptions",
        paragraphs: [
          "PCA makes specific structural assumptions about the data:",
          "• **Linearity**: The underlying subspace is flat (hyperplane). Nonlinear manifolds (such as a Swiss Roll or concentric spheres) cannot be unrolled by linear PCA.",
          "• **High Variance as a Signal Proxy**: PCA ranks axes strictly by sample variance. It assumes large-variance directions carry dominant structure, whereas small-variance directions are treated as minor variation—an unsupervised heuristic that does not guarantee predictive relevance for a target label.",
          "• **Orthogonality**: Principal components are mutually orthogonal, ensuring zero sample linear correlation between transformed scores ($\\operatorname{Cov}(Z_j, Z_m) = 0$ for $j \\neq m$), though not necessarily statistical independence unless variables are jointly Gaussian.",
        ],
        callout: {
          type: "note",
          title: "Synthetic Features",
          text: "Principal components are not a subset of original features. They are linear combinations of all $p$ original features. Hence, while PCA reduces dimensionality, it creates new synthetic axes.",
        },
      },
    ],
    takeaways: [
      "PCA is an unsupervised, linear technique that transforms $p$ correlated features into $k$ uncorrelated principal component scores.",
      "The first principal component aligns with the direction of maximal sample variance in the centered data.",
      "Maximizing captured variance is mathematically equivalent to minimizing total squared reconstruction error.",
      "Because PCA is linear, it cannot capture complex nonlinear manifolds without kernel or manifold extensions.",
    ],
  },

  "why-do-we-need-pca": {
    slug: "why-do-we-need-pca",
    title: "Why do we need PCA?",
    introduction:
      "Modern machine learning datasets frequently contain dozens, hundreds, or thousands of features. High-dimensional data introduces severe mathematical and computational hurdles collectively known as the Curse of Dimensionality. PCA provides a rigorous mathematical bridge to compress these feature spaces while preserving their fundamental variance structure.",
    objectives: [
      "Examine the geometry of high-dimensional spaces and the Curse of Dimensionality.",
      "Understand why Euclidean distance loses discriminative power as dimensions increase.",
      "Identify the computational and statistical costs of excessive feature dimensions.",
      "Analyze how PCA resolves multicollinearity among correlated regressors.",
    ],
    sections: [
      {
        title: "The Curse of Dimensionality",
        paragraphs: [
          "As the feature dimension $p$ increases, the volume of the feature space grows exponentially with respect to $p$. Consequently, available data points become increasingly sparse, leaving large empty voids in the space.",
          "In high dimensions, the distance between any two randomly chosen points converges to a near-constant value. For $n$ independent uniformly distributed vectors in a unit hypercube $[0, 1]^p$, the ratio between the distance to the nearest neighbor and the distance to the farthest neighbor approaches 1 as $p \\to \\infty$:",
        ],
        equations: [
          {
            label: "Distance Concentration Phenomenon",
            tex: String.raw`\lim_{p \to \infty} \frac{\operatorname{dist}_{\max} - \operatorname{dist}_{\min}}{\operatorname{dist}_{\min}} = 0`,
            caption:
              "Distance metrics become uninformative in high dimensions, impairing distance-based algorithms like k-Nearest Neighbors, k-Means, and SVMs.",
          },
        ],
      },
      {
        title: "Resolving Multicollinearity",
        paragraphs: [
          "In empirical datasets, features often measure overlapping phenomena (e.g., width, length, perimeter, and surface area of an object). When features exhibit strong linear correlation, the sample covariance matrix $\\Sigma$ becomes ill-conditioned or nearly singular.",
          "In ordinary least squares regression, collinearity inflates the variance of estimated coefficients, making the model unstable and sensitive to minor perturbations:",
        ],
        equations: [
          {
            label: "Variance Inflation in Linear Models",
            tex: String.raw`\operatorname{Var}(\hat{\boldsymbol{\beta}}) = \sigma^2 (X^\top X)^{-1}`,
            caption:
              "When columns of $X$ are linearly dependent, $\\det(X^\\top X)$ approaches $0$, causing the elements of $(X^\\top X)^{-1}$ and estimation variance to explode.",
          },
        ],
        callout: {
          type: "tip",
          title: "Orthogonal Component Scores",
          text: "PCA projects data onto orthogonal eigenvectors so the resulting component scores $Z = X_c W$ satisfy $\\frac{1}{n-1}Z^\\top Z = \\Lambda$ (diagonal, zero pairwise covariance). However, uncorrelatedness is not statistical independence, PCA does not make the original features independent, and truncating to $k < p$ components can still discard predictive low-variance directions.",
        },
      },
      {
        title: "Computational Efficiency and Storage",
        paragraphs: [
          "Training complex models on datasets with $p = 10{,}000$ features requires immense memory and matrix inversion operations scaling as $\\mathcal{O}(p^3)$ or $\\mathcal{O}(np^2)$. Reducing $p$ to $k = 50$ principal components reduces training latency by orders of magnitude while preserving $90\\%$ to $99\\%$ of the underlying variance.",
        ],
      },
    ],
    takeaways: [
      "The curse of dimensionality causes data sparsity, distance metric saturation, and severe risk of overfitting.",
      "Multicollinearity destabilizes linear models by inflating the variance of parameter estimates.",
      "PCA compresses high-dimensional feature spaces into compact, orthogonal coordinates that accelerate downstream models.",
    ],
  },

  "what-problem-does-pca-solve": {
    slug: "what-problem-does-pca-solve",
    title: "What problem does PCA solve?",
    introduction:
      "Data collection pipelines often gather every accessible sensor reading, financial metric, or pixel value. This leads to redundant variables, collinear signals, random sensor noise, and severe visualization barriers. PCA systematically solves these issues by extracting an optimal low-rank linear approximation of the dataset.",
    objectives: [
      "Identify the specific structural problems in datasets that PCA resolves.",
      "Understand redundant feature elimination through subspace projection.",
      "Explore noise filtering by discarding low-eigenvalue components.",
      "Recognize how PCA enables human visual exploration of high-dimensional distributions.",
    ],
    sections: [
      {
        title: "Redundancy and Linear Subspaces",
        paragraphs: [
          "Consider measuring the position of a pendulum swinging in 3D space with three synchronized cameras yielding 9 coordinate features $(x_1, y_1, z_1, \\dots, x_3, y_3, z_3)$. Although the ambient space is $\\mathbb{R}^9$, the underlying physical motion is constrained to a 2D plane.",
          "PCA detects that the intrinsic dimensionality of the pendulum data is 2. The first two principal components capture almost $100\\%$ of the variance, while the remaining 7 components represent redundant sensor noise.",
        ],
      },
      {
        title: "Noise Reduction via Low-Rank Truncation",
        paragraphs: [
          "Real-world data can be decomposed into structured signal plus isotropic white noise:",
          "By projecting data onto the leading $k$ eigenvectors and projecting back to the original space, PCA acts as a low-pass linear filter, dampening the high-frequency isotropic noise contained in the trailing $p - k$ components.",
        ],
        equations: [
          {
            label: "Signal Plus Noise Model",
            tex: String.raw`X = X_{\text{signal}} + \mathcal{E}, \quad \text{where } \operatorname{rank}(X_{\text{signal}}) = k \ll p`,
            caption:
              "Signal is concentrated along high-variance principal axes, while random Gaussian noise disperses uniformly across all $p$ orthogonal directions.",
          },
        ],
      },
      {
        title: "The Human Visualization Barrier",
        paragraphs: [
          "Human perception is restricted to 2D plots and 3D spatial models. When working with 50-dimensional genomic or economic data, direct visual inspection is impossible.",
          "By projecting observations onto the first two or three principal components ($z_1, z_2, z_3$), PCA constructs the optimal linear 2D or 3D subspace under the minimum squared reconstruction-error (and maximum total variance) criterion. Unlike manifold or distance-stress methods (such as MDS, t-SNE, or UMAP), PCA does not directly optimize preservation of local neighborhoods or individual pairwise distances.",
        ],
      },
    ],
    takeaways: [
      "PCA extracts the low-dimensional intrinsic manifold embedded within high-dimensional ambient space.",
      "Discarding trailing components with small eigenvalues acts as a principled linear noise filter.",
      "PCA is the standard mathematical tool for creating 2D and 3D scatter projections of multi-attribute datasets.",
    ],
  },

  "type-of-machine-learning-algorithm": {
    slug: "type-of-machine-learning-algorithm",
    title: "Type of Machine Learning Algorithm",
    introduction:
      "To apply Principal Component Analysis effectively, one must understand where it fits in the machine learning taxonomy. PCA is an unsupervised, linear, deterministic, parametric dimensionality reduction and feature extraction algorithm.",
    objectives: [
      "Classify PCA across fundamental machine learning taxonomies.",
      "Understand why PCA is unsupervised and label-agnostic.",
      "Analyze the linear and deterministic nature of the transformation.",
      "Contrast feature extraction with feature selection.",
    ],
    sections: [
      {
        title: "Taxonomy Classification",
        paragraphs: [
          "PCA is characterized by four primary properties:",
          "1. **Unsupervised**: It operates strictly on the input matrix $X \\in \\mathbb{R}^{n \\times p}$. It has no access to target labels $y$ or response variables. It discovers patterns purely from the covariance structure of the predictors.",
          "2. **Linear**: The mapping from input space to latent space is a linear projection: $\\mathbf{z} = W^\\top (\\mathbf{x} - \\boldsymbol{\\mu})$. It does not twist, fold, or warp the space nonlinearly.",
          "3. **Deterministic (Up to Sign or Repeated Eigenvalues)**: For a given dataset, the sample covariance matrix $\\Sigma$ and its eigenvalues are unique. When eigenvalues are distinct, each unit eigenvector direction is unique up to a sign flip ($\\pm \\mathbf{w}_j$). When eigenvalues repeat ($\\lambda_i = \\lambda_j$), individual eigenvectors inside the shared eigenspace are not unique—any orthonormal basis of that eigenspace is equally valid—though the eigenspace itself remains uniquely defined.",
          "4. **Feature Extraction (not Selection)**: Feature selection picks a subset of the original columns $\\{x_1, x_4\\}$. Feature extraction synthesizes entirely new coordinates $z_j = \\sum_{m=1}^p w_{mj} x_m$ using weighted combinations of all features.",
        ],
      },
      {
        title: "Mathematical Properties Summary",
        paragraphs: [
          "Unlike iterative stochastic algorithms like t-SNE or deep neural autoencoders, standard PCA solves a closed-form spectral decomposition problem without local minima, learning rates, or random weight initializations.",
        ],
        equations: [
          {
            label: "Closed-Form Eigen-System",
            tex: String.raw`\Sigma \mathbf{w}_j = \lambda_j \mathbf{w}_j, \quad j \in \{1, 2, \dots, p\}`,
            caption:
              "The principal directions are the exact closed-form eigenvectors of the sample covariance matrix.",
          },
        ],
      },
    ],
    takeaways: [
      "PCA is unsupervised, label-blind, and relies strictly on feature covariance.",
      "It performs feature extraction (linear combination) rather than feature selection.",
      "Unlike stochastic iterative algorithms, PCA produces an exact, closed-form, deterministic solution.",
    ],
  },

  "supervised-vs-unsupervised-learning": {
    slug: "supervised-vs-unsupervised-learning",
    title: "Supervised vs Unsupervised Learning",
    introduction:
      "The distinction between supervised and unsupervised learning is crucial when deciding whether to apply PCA. Because PCA is completely blind to target classes or regression targets, the directions of maximum feature variance may not necessarily align with the directions of maximum class separability.",
    objectives: [
      "Contrast unsupervised variance maximization with supervised class discrimination.",
      "Understand the risk of discarding low-variance features that carry strong class predictive signal.",
      "Compare PCA with supervised alternatives such as Linear Discriminant Analysis (LDA).",
      "Learn best practices for integrating unsupervised PCA into supervised predictive pipelines.",
    ],
    sections: [
      {
        title: "Label-Blind Dimensionality Reduction",
        paragraphs: [
          "In supervised learning, each sample $\\mathbf{x}_i$ is paired with a ground-truth label $y_i$. Algorithms optimize an objective directly tied to $y$, such as minimizing cross-entropy or mean squared error.",
          "PCA evaluates only the feature covariance matrix $\\Sigma = \\frac{1}{n-1} X_c^\\top X_c$. It has zero visibility into whether two samples belong to the same class or different classes. Consequently, PCA projects data along directions that maximize total spread, irrespective of class boundaries.",
        ],
      },
      {
        title: "When Variance Misaligns With Class Separation",
        paragraphs: [
          "A classic failure mode occurs when two tightly clustered classes are separated along an axis of low variance, while orthogonal noise creates large overall variance across both classes:",
          "• If $x_1$ has high variance (spread out noise) and $x_2$ has low variance (separates Class A from Class B), PCA will choose $x_1$ as the first principal component and potentially discard $x_2$.",
          "• In such cases, unsupervised reduction to 1D completely destroys class separability.",
        ],
        callout: {
          type: "warning",
          title: "Supervised Alternative: LDA",
          text: "When labeled data is available and the goal is classification, Linear Discriminant Analysis (LDA) maximizes between-class variance relative to within-class variance (Fisher criterion), directly targeting class separability.",
        },
      },
      {
        title: "Comparing PCA and LDA Objectives",
        paragraphs: ["We can directly compare the mathematical optimization goals of PCA and LDA:"],
        equations: [
          {
            label: "PCA vs LDA Optimization Criterion",
            tex: String.raw`\text{PCA: } \max_{\mathbf{w}} \mathbf{w}^\top \Sigma \mathbf{w} \quad \text{vs} \quad \text{LDA: } \max_{\mathbf{w}} \frac{\mathbf{w}^\top S_B \mathbf{w}}{\mathbf{w}^\top S_W \mathbf{w}}`,
            caption:
              "PCA maximizes total sample covariance $\\Sigma$. LDA maximizes the ratio of between-class scatter $S_B$ to within-class scatter $S_W$.",
          },
        ],
      },
    ],
    takeaways: [
      "PCA is unsupervised: it maximizes total variance without considering target labels.",
      "High variance does not guarantee high predictive power for a specific downstream classification target.",
      "When class discrimination is the primary objective, evaluate supervised dimensionality reduction like LDA alongside PCA.",
    ],
  },

  "dimensionality-reduction": {
    slug: "dimensionality-reduction",
    title: "Dimensionality Reduction",
    introduction:
      "Dimensionality reduction is the process of mapping high-dimensional input vectors into a lower-dimensional space while preserving as much intrinsic geometric structure as possible. Understanding how projection matrices accomplish this transformation is foundational to mastering PCA.",
    objectives: [
      "Understand the mathematical formulation of linear subspace projection.",
      "Compare feature selection with feature extraction.",
      "Formulate the forward projection matrix and backward reconstruction matrix.",
      "Analyze the reconstruction loss (residual error) geometry.",
    ],
    sections: [
      {
        title: "Feature Selection vs Feature Extraction",
        paragraphs: [
          "Dimensionality reduction techniques fall into two major paradigms:",
          "• **Feature Selection**: Evaluates features according to statistical tests, variance thresholds, or model importances and drops unselected columns. Original feature meanings are preserved, but correlations and multivariate interactions may be lost.",
          "• **Feature Extraction**: Constructs $k$ completely new features from combinations of all $p$ original variables. PCA is the canonical linear feature extraction method.",
        ],
      },
      {
        title: "Forward Projection and Subspace Mapping",
        paragraphs: [
          "Let $X_c \\in \\mathbb{R}^{n \\times p}$ be the mean-centered data matrix. We select the top $k$ eigenvectors corresponding to the $k$ largest eigenvalues of the covariance matrix $\\Sigma$, forming the projection matrix $W_k \\in \\mathbb{R}^{p \\times k}$:",
        ],
        equations: [
          {
            label: "Forward Projection to Latent Space",
            tex: String.raw`Z = X_c W_k = \begin{pmatrix} \mathbf{x}_{1,c}^\top \\ \vdots \\ \mathbf{x}_{n,c}^\top \end{pmatrix} \begin{pmatrix} \mathbf{w}_1 & \mathbf{w}_2 & \dots & \mathbf{w}_k \end{pmatrix} \in \mathbb{R}^{n \\times k}`,
            caption:
              "Each row $\\mathbf{z}_i^\\top$ of matrix $Z$ represents the coordinates of observation $i$ in the new $k$-dimensional orthogonal coordinate system.",
          },
        ],
      },
      {
        title: "Reconstruction Back to Original Space",
        paragraphs: [
          "Because $W_k$ has orthonormal columns ($W_k^\\top W_k = I_k$), the reconstructed data points $\\hat{X} \\in \\mathbb{R}^{n \\times p}$ are obtained by multiplying by $W_k^\\top$ and adding back the empirical mean vector $\\boldsymbol{\\mu}$:",
        ],
        equations: [
          {
            label: "Reconstruction Formula",
            tex: String.raw`\hat{X} = Z W_k^\top + \mathbf{1}_n \boldsymbol{\mu}^\top = X_c W_k W_k^\top + \mathbf{1}_n \boldsymbol{\mu}^\top`,
            caption:
              "The matrix $P = W_k W_k^\\top$ is the orthogonal projection operator in $\\mathbb{R}^p$ onto the $k$-dimensional principal subspace.",
          },
        ],
      },
    ],
    takeaways: [
      "Dimensionality reduction projects vectors from $\\mathbb{R}^p$ onto an optimal $k$-dimensional subspace $\\mathbb{R}^k$.",
      "The projection matrix $W_k$ contains the top $k$ orthonormal eigenvectors as columns.",
      "Reconstruction $\\hat{X}$ maps reduced coordinates back to the original $p$ features, leaving an orthogonal residual error.",
    ],
  },

  "real-world-applications": {
    slug: "real-world-applications",
    title: "Real-world applications",
    introduction:
      "Principal Component Analysis is one of the most widely applied algorithms across science, engineering, quantitative finance, and industry. From facial recognition to genomics, PCA serves as the core workhorse for discovering low-dimensional structure in massive datasets.",
    objectives: [
      "Survey major industry and scientific domains where PCA is applied.",
      "Understand the Eigenfaces methodology in computer vision.",
      "Explore financial yield curve modeling and macro factor extraction.",
      "Learn how PCA handles genomic microarray and single-cell RNA sequencing data.",
    ],
    sections: [
      {
        title: "Computer Vision: Eigenfaces",
        paragraphs: [
          "In 1991, Sirovich, Kirby, Turk, and Pentland introduced the **Eigenfaces** technique for facial recognition. A facial image of $100 \\times 100$ pixels corresponds to a point in a $10{,}000$-dimensional vector space.",
          "By applying PCA to a library of centered face images, the leading eigenvectors form ghostly facial patterns termed 'eigenfaces'. Any new face can be compactly represented as a linear combination of just $50$ to $100$ eigenface coefficients rather than $10{,}000$ raw pixels.",
        ],
      },
      {
        title: "Quantitative Finance: Yield Curve and Risk Factor Modeling",
        paragraphs: [
          "In fixed income and macro risk management, yield curves represent interest rates across maturities (1 month, 3 months, 1 year, 5 years, 10 years, 30 years). Empirical studies show that three principal components explain over $99\\%$ of yield curve variance:",
          "• **PC1 (Level)**: A parallel shift where all interest rates rise or fall together ($\\approx 85\\%$ of variance).",
          "• **PC2 (Slope)**: Short-term rates move opposite to long-term rates ($\\approx 10\\%$ of variance).",
          "• **PC3 (Curvature)**: Short and long rates move relative to medium-term rates ($\\approx 3\\%$ of variance).",
        ],
      },
      {
        title: "Genomics and Bioinformatics",
        paragraphs: [
          "In genomic microarray and single-cell RNA-seq studies, researchers measure the expression levels of $20{,}000+$ genes for a few hundred patient samples ($p \\gg n$). PCA reveals ancestry stratification, batch effects, and disease subtypes without requiring manual biomarker labels.",
        ],
      },
    ],
    takeaways: [
      "In computer vision, PCA compresses high-resolution pixel matrices into compact eigenface vectors.",
      "In quantitative finance, the first three principal components isolate interest rate level, slope, and curvature.",
      "In bioinformatics, PCA resolves severe $p \\gg n$ challenges, clustering biological samples and detecting experimental batch artifacts.",
    ],
  },

  "when-should-we-use-pca": {
    slug: "when-should-we-use-pca",
    title: "When should we use PCA?",
    introduction:
      "While PCA is an exceptionally powerful tool, it is not a universal solution for every dataset. Applying PCA requires assessing whether your data meets its structural prerequisites and whether your end goal aligns with variance-based linear compression.",
    objectives: [
      "Establish a systematic checklist for determining whether PCA is appropriate.",
      "Evaluate feature types, correlation strength, and linearity assumptions.",
      "Understand the trade-off between model parsimony and individual feature interpretability.",
      "Identify the ideal pipeline stage for inserting PCA transformations.",
    ],
    sections: [
      {
        title: "Decision Checklist for PCA",
        paragraphs: [
          "Before applying PCA, verify whether your problem satisfies these five criteria:",
          "1. **Continuous Quantitative Variables**: PCA is based on Euclidean distances and covariance. Features must be continuous numeric measurements with meaningful scale.",
          "2. **Linear Correlations Between Features**: If features are completely uncorrelated, the covariance matrix is already diagonal and PCA accomplishes nothing (each feature is already its own component).",
          "3. **High Dimensionality ($p > 10$)**: For datasets with only 2 or 3 features, dimensionality reduction is rarely needed unless specifically creating a 1D visualization.",
          "4. **Need for Multicollinearity Removal**: When training linear or logistic regression, severe collinearity inflates standard errors. PCA provides orthogonal features that stabilize estimators.",
          "5. **Acceptable Loss of Direct Feature Interpretability**: Stakeholders must accept that principal components are mathematical mixtures ($z_1 = 0.42 x_1 - 0.38 x_2 + \\dots$) rather than raw physical quantities.",
        ],
      },
      {
        title: "When to Avoid PCA",
        paragraphs: [
          "Do not use PCA if:",
          "• You have predominantly categorical, binary, or ordinal data (use Multiple Correspondence Analysis - MCA instead).",
          "• Strict regulatory compliance requires every coefficient to represent an exact physical attribute (e.g., credit underwriting, medical dosing).",
          "• The underlying manifold is strongly nonlinear (use Kernel PCA, t-SNE, or UMAP instead).",
        ],
        callout: {
          type: "tip",
          title: "Pre-Modeling Check",
          text: "Calculate the Pearson correlation matrix of your features. If all pairwise correlations satisfy $|r| < 0.2$, PCA will yield little compression benefit because features share minimal linear variance.",
        },
      },
    ],
    takeaways: [
      "Apply PCA when features are continuous, correlated, high-dimensional, and prone to multicollinearity.",
      "Avoid standard PCA when direct feature interpretability is mandatory or features are categorical.",
      "Always inspect feature correlations beforehand to verify that meaningful shared variance exists.",
    ],
  },
};
