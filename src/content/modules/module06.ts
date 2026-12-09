import type { LessonContent } from "../types";

export const module06Lessons: Record<string, LessonContent> = {
  "pca-from-scratch-using-numpy": {
    slug: "pca-from-scratch-using-numpy",
    title: "PCA from scratch using NumPy",
    introduction:
      "Implementing PCA from scratch using NumPy reinforces the mathematical foundations learned in earlier modules. We build a production-grade, object-oriented class adhering to the standard Scikit-learn estimator interface with fit, transform, fit_transform, and inverse_transform methods.",
    objectives: [
      "Build a complete object-oriented ScratchPCA class in pure Python and NumPy.",
      "Implement mean centering, covariance calculation, and eigen-decomposition.",
      "Understand why np.linalg.eigh is preferred over np.linalg.eig for symmetric covariance matrices.",
      "Verify the implementation on a synthetic dataset against Scikit-learn.",
    ],
    sections: [
      {
        title: "Complete Python Implementation",
        paragraphs: [
          "Below is the full, robust implementation of `ScratchPCA`. Notice the use of `np.linalg.eigh`, which is specialized for real symmetric (Hermitian) matrices, guaranteeing real eigenvalues and orthogonal eigenvectors with superior numerical stability.",
        ],
        code: {
          filename: "scratch_pca.py",
          language: "python",
          code: `import numpy as np

class ScratchPCA:
    """
    Principal Component Analysis implemented from first principles using NumPy.
    
    Parameters
    ----------
    n_components : int or float, default=None
        Number of principal components to retain. If float between 0 and 1,
        selects the minimum number of components explaining that variance ratio.
    """
    def __init__(self, n_components=None):
        self.n_components = n_components
        self.components_ = None
        self.explained_variance_ = None
        self.explained_variance_ratio_ = None
        self.mean_ = None
        self.n_samples_ = None
        self.n_features_ = None

    def fit(self, X):
        """Fit the PCA model by computing principal components from matrix X."""
        X = np.asarray(X, dtype=np.float64)
        self.n_samples_, self.n_features_ = X.shape
        
        # 1. Compute empirical mean and center data
        self.mean_ = np.mean(X, axis=0)
        X_centered = X - self.mean_
        
        # 2. Compute sample covariance matrix with Bessel's correction (n - 1)
        cov_matrix = (X_centered.T @ X_centered) / (self.n_samples_ - 1)
        
        # 3. Eigen-decomposition of symmetric covariance matrix
        # np.linalg.eigh guarantees real eigenvalues for symmetric inputs
        eigenvalues, eigenvectors = np.linalg.eigh(cov_matrix)
        
        # 4. Sort eigenvalues and eigenvectors in descending order
        idx = np.argsort(eigenvalues)[::-1]
        eigenvalues = eigenvalues[idx]
        eigenvectors = eigenvectors[:, idx]
        
        # Ensure deterministic sign: make largest absolute component loading positive
        for j in range(eigenvectors.shape[1]):
            max_abs_idx = np.argmax(np.abs(eigenvectors[:, j]))
            if eigenvectors[max_abs_idx, j] < 0:
                eigenvectors[:, j] *= -1
                
        total_variance = np.sum(eigenvalues)
        self.explained_variance_ = eigenvalues
        self.explained_variance_ratio_ = eigenvalues / total_variance
        
        # 5. Select top k components
        if self.n_components is None:
            k = self.n_features_
        elif isinstance(self.n_components, float) and 0.0 < self.n_components <= 1.0:
            cumulative_ratio = np.cumsum(self.explained_variance_ratio_)
            k = np.searchsorted(cumulative_ratio, self.n_components) + 1
        else:
            k = int(self.n_components)
            
        self.components_ = eigenvectors[:, :k].T  # Shape: (k, p)
        self.explained_variance_ = self.explained_variance_[:k]
        self.explained_variance_ratio_ = self.explained_variance_ratio_[:k]
        return self

    def transform(self, X):
        """Project centered data onto the principal components."""
        X = np.asarray(X, dtype=np.float64)
        X_centered = X - self.mean_
        return X_centered @ self.components_.T  # Shape: (n, k)

    def fit_transform(self, X):
        """Fit the model and project data in a single step."""
        return self.fit(X).transform(X)

    def inverse_transform(self, Z):
        """Reconstruct data from principal subspace back to original feature space."""
        Z = np.asarray(Z, dtype=np.float64)
        return (Z @ self.components_) + self.mean_`,
        },
      },
    ],
    takeaways: [
      "np.linalg.eigh is the optimal NumPy function for symmetric covariance matrices.",
      "The class implements fit, transform, fit_transform, and inverse_transform.",
      "Sign flipping ensures reproducible component orientation matching Scikit-learn.",
    ],
  },

  "step-by-step-mathematical-implementation": {
    slug: "step-by-step-mathematical-implementation",
    title: "Step-by-step mathematical implementation",
    introduction:
      "A granular code walkthrough showing every mathematical step of PCA executing sequentially on a toy dataset, printing intermediate matrices and verifying mathematical identities.",
    objectives: [
      "Execute each algebraic step sequentially in Python.",
      "Inspect intermediate outputs: mean vector, centered matrix, covariance, eigenvalues.",
      "Verify the identity: $\\frac{1}{n-1} Z^\\top Z = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_k)$.",
      "Verify that manual NumPy PCA matches `sklearn.decomposition.PCA` within floating-point tolerance.",
    ],
    sections: [
      {
        title: "Sequential Execution Script",
        paragraphs: [
          "This script demonstrates the exact mathematical pipeline on our running $5 \\times 2$ dataset, verifying that the empirical covariance of the projected scores is strictly diagonal with entries matching the eigenvalues.",
        ],
        code: {
          filename: "step_by_step_pca.py",
          language: "python",
          code: `import numpy as np

# 1. Toy dataset (5 samples, 2 features)
X = np.array([
    [2.5, 2.4],
    [0.5, 0.7],
    [2.2, 2.9],
    [1.9, 2.2],
    [3.1, 3.0]
])
n, p = X.shape
print("Original shape:", X.shape)

# 2. Mean centering
mu = np.mean(X, axis=0)
X_c = X - mu
print("Centroid mu:", mu)
print("Centered matrix:\\n", X_c)

# 3. Covariance matrix
Sigma = (X_c.T @ X_c) / (n - 1)
print("Covariance matrix Sigma:\\n", Sigma)

# 4. Eigen-decomposition
evals, evecs = np.linalg.eigh(Sigma)

# 5. Sort descending
sort_idx = np.argsort(evals)[::-1]
evals = evals[sort_idx]
evecs = evecs[:, sort_idx]

print("Eigenvalues (variances):", evals)
print("Eigenvectors (columns):\\n", evecs)

# 6. Project onto 1D (k = 1)
W_1 = evecs[:, :1]
Z_1 = X_c @ W_1
print("Transformed 1D scores:\\n", Z_1)
print("Sample variance of scores:", np.var(Z_1, ddof=1))
print("Matches lambda_1?", np.isclose(np.var(Z_1, ddof=1), evals[0]))

# 7. Reconstruct back to 2D
X_recon = (Z_1 @ W_1.T) + mu
print("Reconstructed data:\\n", X_recon)

# 8. Compute Frobenius reconstruction error & MSE
frob_sq_error = np.sum((X - X_recon) ** 2)
var_loss = frob_sq_error / (n - 1)
mse = frob_sq_error / n
print("Total Frobenius squared error:", frob_sq_error)
print("Error / (n - 1) matches lambda_2?", np.isclose(var_loss, evals[1]))
print("Sample MSE:", mse)`,
        },
      },
      {
        title: "Complete Executable Workflow & Sklearn Verification",
        paragraphs: [
          "The full workflow below uses **NumPy**, **Pandas**, **Matplotlib**, and **Scikit-learn** on the reproducible Wine chemical dataset (`random_state=42` where applicable). It covers data loading, exploratory analysis, standardization, mean centering, covariance eigendecomposition, scree visualization, reconstruction error evaluation, and numerical verification against `sklearn.decomposition.PCA`.",
        ],
        code: {
          filename: "complete_pca_workflow.py",
          language: "python",
          code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_wine
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

# 1. Load dataset & 2. Exploratory Data Analysis (EDA)
wine = load_wine(as_frame=True)
df = wine.data
print(f"Dataset shape: {df.shape[0]} samples x {df.shape[1]} features")
print("\\nSummary Statistics (first 4 features):")
print(df.iloc[:, :4].describe().round(3))

# 3. Feature scaling (Z-score standardization because units differ wildly)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(df.values)

# 4. Explicit mean centering verification
mu = np.mean(X_scaled, axis=0)
X_centered = X_scaled - mu
assert np.allclose(np.mean(X_centered, axis=0), 0.0, atol=1e-12)

# 5. Covariance matrix calculation with (n - 1) denominator
n, p = X_centered.shape
cov_matrix = (X_centered.T @ X_centered) / (n - 1)

# 6. Eigenvalue decomposition & 7. Descending sort
eigenvalues, eigenvectors = np.linalg.eigh(cov_matrix)
idx = np.argsort(eigenvalues)[::-1]
eigenvalues = eigenvalues[idx]
eigenvectors = eigenvectors[:, idx]

# Apply deterministic sign convention matching scikit-learn (svd_flip)
for j in range(p):
    max_row = np.argmax(np.abs(eigenvectors[:, j]))
    if eigenvectors[max_row, j] < 0:
        eigenvectors[:, j] *= -1

# 8. Explained variance and cumulative explained variance
evr = eigenvalues / np.sum(eigenvalues)
cum_evr = np.cumsum(evr)

# 9. Select number of components (e.g., k for >= 80% cumulative variance)
k = int(np.searchsorted(cum_evr, 0.80) + 1)
print(f"\\nSelected k = {k} components capturing {cum_evr[k - 1] * 100:.2f}% variance")

# 10. Projection into k-dimensional subspace
W_k = eigenvectors[:, :k]
scores_manual = X_centered @ W_k

# 11. Reconstruction back to scaled feature space & 12. Reconstruction error
X_reconstructed = scores_manual @ W_k.T + mu
frob_sq_error = np.sum((X_centered - X_reconstructed) ** 2)
mse_manual = np.mean((X_centered - X_reconstructed) ** 2)
theoretical_frob_sq = (n - 1) * np.sum(eigenvalues[k:])
print(f"Frobenius ||Xc - Xhat||^2 : {frob_sq_error:.6f} (theory: {theoretical_frob_sq:.6f})")
print(f"Sample MSE (1/n)          : {mse_manual:.6f}")

# 13. Scree plot & 14. Cumulative explained variance visualization
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4.5))
indices = np.arange(1, p + 1)
ax1.plot(indices, eigenvalues, marker="o", color="#024950", linewidth=2)
ax1.set_title("Scree Plot (Eigenvalues)")
ax1.set_xlabel("Principal Component")
ax1.set_ylabel("Eigenvalue")
ax1.grid(True, linestyle="--", alpha=0.4)

ax2.plot(indices, cum_evr * 100, marker="s", color="#0FA4AF", linewidth=2)
ax2.axhline(80, color="#964734", linestyle="--", label="80% Threshold")
ax2.set_title("Cumulative Explained Variance")
ax2.set_xlabel("Number of Components (k)")
ax2.set_ylabel("Cumulative Variance (%)")
ax2.legend()
ax2.grid(True, linestyle="--", alpha=0.4)
plt.tight_layout()
plt.savefig("pca_diagnostics.png", dpi=150)

# 15. Verify mathematical equivalence against sklearn.decomposition.PCA
pca_sklearn = PCA(n_components=k, svd_solver="full", random_state=42)
scores_sklearn = pca_sklearn.fit_transform(X_scaled)

assert np.allclose(eigenvalues[:k], pca_sklearn.explained_variance_, rtol=1e-6)
assert np.allclose(evr[:k], pca_sklearn.explained_variance_ratio_, rtol=1e-6)
assert np.allclose(np.abs(scores_manual), np.abs(scores_sklearn), rtol=1e-6)
print("Verification passed: manual PCA matches sklearn.decomposition.PCA within 1e-6 tolerance.")`,
        },
      },
    ],
    takeaways: [
      "Every mathematical property can be directly audited and verified in Python.",
      "The variance of the projected scores exactly equals the first eigenvalue.",
      "The reconstruction error exactly equals the discarded eigenvalue.",
    ],
  },

  "pca-using-scikit-learn": {
    slug: "pca-using-scikit-learn",
    title: "PCA using Scikit-learn",
    introduction:
      "Scikit-learn provides a highly optimized implementation of PCA in its sklearn.decomposition module. It utilizes fast LAPACK routines for Singular Value Decomposition and seamlessly integrates into ML pipelines.",
    objectives: [
      "Master the Scikit-learn PCA API and workflow.",
      "Understand the connection between StandardScaler and PCA.",
      "Construct a production-ready Pipeline to prevent data leakage.",
      "Inspect fitted attributes: components_, explained_variance_, and explained_variance_ratio_.",
    ],
    sections: [
      {
        title: "Standard Pipeline Workflow",
        paragraphs: [
          "In production machine learning, `PCA` should always be packaged inside a `Pipeline` alongside `StandardScaler`. This guarantees that the test set is scaled using the mean and variance computed strictly on the training set, eliminating data leakage.",
        ],
        code: {
          filename: "sklearn_pca_pipeline.py",
          language: "python",
          code: `from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.datasets import load_iris
import numpy as np

# Load Iris dataset
X, y = load_iris(return_X_y=True)

# Build unified pipeline
pca_pipeline = Pipeline([
    ('scaler', StandardScaler()),
    ('pca', PCA(n_components=2))
])

# Fit and transform
X_reduced = pca_pipeline.fit_transform(X)

pca_step = pca_pipeline.named_steps['pca']
print("Retained components shape:", X_reduced.shape)
print("Principal axes (eigenvectors):\\n", pca_step.components_)
print("Explained variance ratio:", pca_step.explained_variance_ratio_)
print("Total variance explained:", np.sum(pca_step.explained_variance_ratio_))`,
        },
      },
      {
        title: "Preventing PCA Data Leakage in Supervised Pipelines",
        paragraphs: [
          "A critical engineering mistake occurs when scaling or PCA is fitted on the *entire* dataset before `train_test_split`. Doing so leaks the test set's empirical mean, standard deviation, and covariance eigenvectors into training and cross-validation.",
          "**Incorrect workflow (causes data leakage)**:",
          "1. Fit `StandardScaler` on all of $X$.",
          "2. Fit `PCA` on all of $X_{\\text{scaled}}$.",
          "3. Split the pre-transformed data into training and testing sets.",
          "**Correct leak-free workflow**: Always split first, then wrap `StandardScaler`, `PCA`, and the downstream classifier (such as `LogisticRegression`) inside a `sklearn.pipeline.Pipeline`:",
        ],
        code: {
          filename: "leak_free_pca_pipeline.py",
          language: "python",
          code: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# 1. Load dataset and split FIRST (strict holdout separation)
X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

# 2. Construct leak-free Pipeline
clf_pipeline = Pipeline([
    ("scaler", StandardScaler()),
    ("pca", PCA(n_components=10, random_state=42)),
    ("clf", LogisticRegression(max_iter=1000, random_state=42)),
])

# 3. Fit ONLY on training data; transform applies train statistics to test data
clf_pipeline.fit(X_train, y_train)
y_pred = clf_pipeline.predict(X_test)
print(f"Leak-free Test Accuracy: {accuracy_score(y_test, y_pred):.4f}")`,
        },
        callout: {
          type: "warning",
          title: "Never Fit Preprocessing Before Splitting",
          text: "Every parameter estimated from data—the scaler mean $\\boldsymbol{\\mu}$, scaler standard deviation $\\boldsymbol{\\sigma}$, and PCA directions $V_k$—must be computed strictly on `X_train` (and within each cross-validation fold via `Pipeline`).",
        },
      },
    ],
    takeaways: [
      "Always combine StandardScaler and PCA inside a Scikit-learn Pipeline.",
      "Pipelines prevent data leakage during train/test splits and cross-validation.",
      "Key attributes: components_, explained_variance_, and explained_variance_ratio_.",
    ],
  },

  standardscaler: {
    slug: "standardscaler",
    title: "StandardScaler",
    introduction:
      "StandardScaler standardizes features by removing the mean and scaling to unit variance. It is the essential companion to PCA for multi-attribute data.",
    objectives: [
      "Understand how StandardScaler computes sample statistics: \\mu and \\sigma.",
      "Differentiate between fit(), transform(), and fit_transform().",
      "Avoid data leakage by fitting exclusively on the training set.",
    ],
    sections: [
      {
        title: "StandardScaler Mechanics",
        paragraphs: [
          "`StandardScaler` computes the empirical mean $\\mu_j$ and sample standard deviation $\\sigma_j$ for each feature:",
          "$$z = \\frac{x - \\mu}{\\sigma}$$",
          "Crucially, in machine learning pipelines, you must call `scaler.fit(X_train)` and then `scaler.transform(X_test)`. Never call `fit` or `fit_transform` on the test set!",
        ],
      },
    ],
    takeaways: [
      "StandardScaler rescales features to mean 0 and standard deviation 1.",
      "Fit exclusively on training data to prevent optimistic data leakage.",
      "Standardized data ensures equal feature weighting in PCA.",
    ],
  },

  "pca-class": {
    slug: "pca-class",
    title: "PCA class",
    introduction:
      "A deep dive into sklearn.decomposition.PCA parameters, solvers, and internal attributes to ensure optimal configuration for diverse datasets.",
    objectives: [
      "Understand parameters: n_components, svd_solver, whiten, and random_state.",
      "Choose the right svd_solver: 'auto', 'full', 'arpack', or 'randomized'.",
      "Explore the whiten parameter and its effect on coordinate variance.",
    ],
    sections: [
      {
        title: "Key Parameters and Solver Options",
        paragraphs: [
          "• `n_components`: Can be an integer ($k$), a float between 0 and 1 (retaining that fraction of variance, e.g. `0.95`), or `'mle'` (Minka's maximum likelihood estimation).",
          "• `svd_solver`: Controls the decomposition engine:",
          "  - `'full'`: Exact standard LAPACK SVD (`gesdd`). Ideal for smaller datasets.",
          "  - `'randomized'`: Halko et al.'s randomized SVD algorithm. Extremely fast for massive datasets where $k \\ll \\min(n, p)$.",
          "  - `'arpack'`: Truncated SVD via scipy.sparse.linalg.svds.",
          "• `whiten=True`: Divides each projected score by its component standard deviation factor $\\sqrt{\\lambda_j} = \\sigma_j / \\sqrt{n-1}$, setting the sample variance of each output component to $1.0$.",
        ],
      },
    ],
    takeaways: [
      "n_components=0.95 automatically selects the minimum number of components explaining 95% variance.",
      "svd_solver='randomized' scales efficiently to massive high-dimensional matrices.",
      "whiten=True normalizes component scores to unit variance.",
    ],
  },

  "fit-and-transform": {
    slug: "fit-and-transform",
    title: "fit() and transform()",
    introduction:
      "Clarifying the distinct computational responsibilities of fit() and transform() in the PCA lifecycle.",
    objectives: [
      "Understand what fit() computes: mean vector, singular values, and components_.",
      "Understand what transform() computes: centering and projection onto components_.",
      "Apply fitted PCA models to new unseen test samples.",
    ],
    sections: [
      {
        title: "Computational Division of Labor",
        paragraphs: [
          "• `fit(X)`: Estimates the internal parameters from data. It computes $\\boldsymbol{\\mu}$, centers the data, performs SVD, and stores `components_` and `explained_variance_`. It returns `self` and does **not** return projected data.",
          "• `transform(X_new)`: Applies the learned projection to new observations: $Z_{\\text{new}} = (X_{\\text{new}} - \\boldsymbol{\\mu}) W_k^\\top$.",
        ],
      },
    ],
    takeaways: [
      "fit() learns parameters from training data without modifying data.",
      "transform() applies the learned projection matrix to any compatible dataset.",
      "Always reuse the training fit parameters when transforming new validation or test data.",
    ],
  },

  "fit-transform": {
    slug: "fit-transform",
    title: "fit_transform()",
    introduction:
      "The fit_transform() method combines fitting and projection into a single optimized operation, common in exploratory data analysis and training pipelines.",
    objectives: [
      "Understand the computational efficiency of fit_transform().",
      "Use fit_transform() correctly during training.",
      "Avoid applying fit_transform() to test or validation splits.",
    ],
    sections: [
      {
        title: "Efficiency and Usage Rules",
        paragraphs: [
          "`fit_transform(X)` is mathematically identical to calling `fit(X).transform(X)`, but Scikit-learn optimizes it internally during SVD: since $X_c = U S V^\\top$, the transformed scores $Z = X_c V = U S$ can be retrieved directly from the SVD factors without performing a second matrix multiplication.",
        ],
      },
    ],
    takeaways: [
      "fit_transform() combines parameter estimation and projection in one call.",
      "It leverages SVD factors U * S directly for maximum computational speed.",
      "Never call fit_transform on test data—use transform() instead.",
    ],
  },

  "inverse-transform": {
    slug: "inverse-transform",
    title: "inverse_transform()",
    introduction:
      "The inverse_transform() method reconstructs points from the lower-dimensional latent space back into the original feature space, enabling reconstruction error evaluation and image restoration.",
    objectives: [
      "Formulate the reconstruction equation: $\\hat{X} = Z W_k^\\top + \\mathbf{1}_n \\boldsymbol{\\mu}^\\top$.",
      "Use `inverse_transform` to visualize compressed images.",
      "Calculate residual reconstruction errors across samples.",
    ],
    sections: [
      {
        title: "Mathematical Reconstruction",
        paragraphs: [
          "Given transformed coordinates $Z \\in \\mathbb{R}^{n \\times k}$, `inverse_transform` projects back onto the original $p$-dimensional axes:",
          "$$\\hat{X} = Z W_k^\\top + \\mathbf{1}_n \\boldsymbol{\\mu}^\\top$$",
          "Because $k < p$, $\\hat{X}$ is a low-rank approximation of $X$. The difference $X - \\hat{X}$ represents the discarded subspace residual.",
        ],
      },
    ],
    takeaways: [
      "`inverse_transform` maps from $\\mathbb{R}^k$ back to $\\mathbb{R}^p$.",
      "It adds back the empirical feature mean vector $\\boldsymbol{\\mu}$.",
      "Enables inspection of compression fidelity and calculation of reconstruction loss.",
    ],
  },

  "explained-variance-analysis": {
    slug: "explained-variance-analysis",
    title: "Explained variance analysis",
    introduction:
      "Techniques for programmatically auditing explained variance, plotting scree curves, and establishing quantitative variance thresholds.",
    objectives: [
      "Inspect pca.explained_variance_ and pca.explained_variance_ratio_.",
      "Calculate cumulative variance using np.cumsum.",
      "Plot individual and cumulative variance bar/line charts.",
    ],
    sections: [
      {
        title: "Code Example: Variance Audit",
        paragraphs: [
          "The following script computes individual and cumulative variance ratios and determines the exact number of components required to capture $90\\%$ and $95\\%$ of total variance:",
        ],
        code: {
          filename: "variance_analysis.py",
          language: "python",
          code: `import numpy as np
from sklearn.decomposition import PCA
from sklearn.datasets import load_breast_cancer
from sklearn.preprocessing import StandardScaler

X, _ = load_breast_cancer(return_X_y=True)
X_scaled = StandardScaler().fit_transform(X)

pca = PCA().fit(X_scaled)
evr = pca.explained_variance_ratio_
cum_evr = np.cumsum(evr)

k_90 = np.searchsorted(cum_evr, 0.90) + 1
k_95 = np.searchsorted(cum_evr, 0.95) + 1

print(f"Total features: {X.shape[1]}")
print(f"Components for 90% variance: {k_90} (compression: {100*(1 - k_90/X.shape[1]):.1f}%)")
print(f"Components for 95% variance: {k_95} (compression: {100*(1 - k_95/X.shape[1]):.1f}%)")
print("Top 5 individual EVRs:", np.round(evr[:5], 4))`,
        },
      },
    ],
    takeaways: [
      "np.cumsum(pca.explained_variance_ratio_) calculates cumulative explained variance.",
      "np.searchsorted identifies the exact k needed to reach variance thresholds.",
      "High compression ratios (e.g. 80-90% reduction) are common on correlated datasets.",
    ],
  },

  "visualizing-principal-components": {
    slug: "visualizing-principal-components",
    title: "Visualizing principal components",
    introduction:
      "Visualizing principal component scores and feature loading vectors using 2D scatter plots and biplots reveals clustering, outliers, and feature contributions.",
    objectives: [
      "Create 2D and 3D scatter plots of principal component scores.",
      "Construct a PCA Biplot displaying both sample scores and feature loading vectors.",
      "Interpret the angles and lengths of feature loading vectors in a biplot.",
    ],
    sections: [
      {
        title: "The PCA Biplot",
        paragraphs: [
          "A **biplot** displays two pieces of information on the same 2D coordinate plane:",
          "1. **Points**: Observations plotted according to their PC1 and PC2 scores ($z_1, z_2$).",
          "2. **Vectors (Arrows)**: Original features plotted according to their loadings $(w_{11}\\sqrt{\\lambda_1}, w_{12}\\sqrt{\\lambda_2})$.",
          "• The length of an arrow represents the feature's variance in that 2D subspace.",
          "• The angle between two feature arrows reflects their correlation (small angle = high positive correlation; 90 degrees = uncorrelated; 180 degrees = negative correlation).",
        ],
      },
    ],
    takeaways: [
      "2D scatter plots of PC1 vs PC2 visualize high-dimensional sample clusters.",
      "A biplot overlays feature loading vectors onto sample score projections.",
      "Arrow angles indicate pairwise feature correlations; arrow lengths indicate importance.",
    ],
  },

  "comparing-original-and-reduced-datasets": {
    slug: "comparing-original-and-reduced-datasets",
    title: "Comparing original and reduced datasets",
    introduction:
      "A quantitative comparison evaluating dimensionality reduction trade-offs: file size, memory footprint, training throughput, and predictive fidelity.",
    objectives: [
      "Measure memory savings and computational speedups from PCA.",
      "Compare model training times before and after dimensionality reduction.",
      "Assess downstream classifier performance (accuracy, F1-score) on reduced features.",
    ],
    sections: [
      {
        title: "Empirical Comparison Framework",
        paragraphs: [
          "When comparing an original dataset $X \\in \\mathbb{R}^{n \\times p}$ against its PCA representation $Z \\in \\mathbb{R}^{n \\times k}$ ($k \\ll p$):",
          "• **Storage**: Memory scales as $k / p$. For $p = 500$ down to $k = 25$, memory is reduced by $95\\%$.",
          "• **Speed**: Downstream linear model training latency drops from $\\mathcal{O}(n p^2)$ to $\\mathcal{O}(n k^2)$, speeding up convergence by orders of magnitude.",
          "• **Accuracy**: If discarded components contained primarily isotropic noise, downstream generalization accuracy often **improves** due to noise reduction.",
        ],
      },
    ],
    takeaways: [
      "PCA delivers substantial reductions in memory usage and model training latency.",
      "Discarding low-variance trailing components can regularize downstream models and prevent overfitting.",
      "Always benchmark model accuracy to verify that predictive signal was not compromised.",
    ],
  },
};
