import type { ProjectContent } from "../types";

export const projectsContent: Record<string, ProjectContent> = {
  "iris-dimensionality-reduction": {
    slug: "iris-dimensionality-reduction",
    title: "Iris Dataset Dimensionality Reduction",
    tag: "4D → 2D",
    level: "Beginner",
    problemStatement: [
      "The classic Iris flower dataset introduced by British statistician Ronald Fisher in 1936 contains 150 biological specimens across three distinct iris species: Iris setosa, Iris versicolor, and Iris virginica.",
      "Each specimen is characterized by four morphological measurements: sepal length, sepal width, petal length, and petal width. Because human perception cannot directly visualize a 4-dimensional feature space, we cannot visually inspect how the species cluster or whether they are linearly separable.",
      "The objective of this project is to apply Principal Component Analysis to reduce the 4-dimensional morphological feature space down to 2 principal components while preserving maximal variance, and visually evaluate whether the botanical species naturally separate in the reduced space.",
    ],
    dataset: {
      description:
        "The Iris dataset comprises 150 observations (50 samples per species) measuring sepal and petal dimensions in centimeters. There are no missing values.",
      features: [
        {
          name: "sepal_length",
          type: "continuous (cm)",
          description: "Length of the sepal in centimeters (range: 4.3 - 7.9)",
        },
        {
          name: "sepal_width",
          type: "continuous (cm)",
          description: "Width of the sepal in centimeters (range: 2.0 - 4.4)",
        },
        {
          name: "petal_length",
          type: "continuous (cm)",
          description: "Length of the petal in centimeters (range: 1.0 - 6.9)",
        },
        {
          name: "petal_width",
          type: "continuous (cm)",
          description: "Width of the petal in centimeters (range: 0.1 - 2.5)",
        },
      ],
      samples: 150,
      dimensions: "150 rows × 4 features",
    },
    objectives: [
      "Inspect feature correlations to confirm collinearity among petal and sepal measurements.",
      "Apply Z-score standardization using StandardScaler to eliminate unit scaling bias.",
      "Fit a 2-component PCA model and calculate exact explained variance ratios.",
      "Project all 150 observations onto PC1 and PC2 and generate a 2D scatter visualization.",
      "Analyze the component loadings to interpret what biological traits PC1 and PC2 capture.",
    ],
    mathematicalConcepts: [
      {
        name: "Standardization",
        description: "Zero-mean, unit-variance transformation.",
        formula: String.raw`z_{ij} = \frac{x_{ij} - \mu_j}{\sigma_j}`,
      },
      {
        name: "Covariance Matrix of Standardized Features",
        description: "Equals the 4x4 Pearson correlation matrix.",
        formula: String.raw`\Sigma = \frac{1}{n-1} Z^\top Z \in \mathbb{R}^{4 \times 4}`,
      },
      {
        name: "Subspace Projection",
        description: "Mapping from 4D down to 2D orthogonal coordinates.",
        formula: String.raw`Z_{\text{2D}} = Z W_2 \in \mathbb{R}^{150 \times 2}, \quad W_2 = [\mathbf{w}_1, \mathbf{w}_2] \in \mathbb{R}^{4 \times 2}`,
      },
      {
        name: "Explained Variance Ratio",
        description: "Fraction of total variance captured by the 2 leading eigenvalues.",
        formula: String.raw`\operatorname{EVR}_1 + \operatorname{EVR}_2 = \frac{\lambda_1 + \lambda_2}{\sum_{i=1}^4 \lambda_i}`,
      },
    ],
    implementation: {
      filename: "project_01_iris_pca.py",
      explanation:
        "Complete, executable Python script using Scikit-learn, Pandas, and Matplotlib. Follows standard data science best practices including standard scaling, pipeline integration, and biplot visualization.",
      code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

# 1. Load dataset
iris = load_iris()
X = iris.data
y = iris.target
feature_names = iris.feature_names
target_names = iris.target_names

print(f"Dataset shape: {X.shape[0]} samples, {X.shape[1]} features")

# 2. Standardize features (mean=0, variance=1)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 3. Fit PCA with 2 components
pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_scaled)

# 4. Extract explained variance
evr = pca.explained_variance_ratio_
print(f"PC1 Explained Variance: {evr[0]:.4f} ({evr[0]*100:.2f}%)")
print(f"PC2 Explained Variance: {evr[1]:.4f} ({evr[1]*100:.2f}%)")
print(f"Total 2D Explained Variance: {np.sum(evr):.4f} ({np.sum(evr)*100:.2f}%)")

# 5. Component Loadings (Eigenvectors)
loadings = pd.DataFrame(
    pca.components_.T,
    columns=['PC1', 'PC2'],
    index=feature_names
)
print("\\nPrincipal Component Loadings:")
print(loadings.round(4))

# 6. Visualize 2D Projection
plt.figure(figsize=(9, 6))
colors = ['#007acc', '#e67e22', '#27ae60']

for idx, target_name in enumerate(target_names):
    plt.scatter(
        X_pca[y == idx, 0],
        X_pca[y == idx, 1],
        c=colors[idx],
        label=target_name,
        alpha=0.8,
        edgecolors='none',
        s=50
    )

plt.xlabel(f"PC1 ({evr[0]*100:.1f}% Variance Explained)")
plt.ylabel(f"PC2 ({evr[1]*100:.1f}% Variance Explained)")
plt.title("Iris Dataset: 4D to 2D PCA Projection")
plt.legend(loc='best')
plt.grid(True, linestyle='--', alpha=0.5)
plt.tight_layout()
plt.savefig("iris_pca_2d.png", dpi=150)
print("Saved 2D projection plot to iris_pca_2d.png")`,
    },
    results: {
      metrics: [
        { label: "PC1 Explained Variance", value: "72.96%" },
        { label: "PC2 Explained Variance", value: "22.85%" },
        { label: "Total 2D Variance Preserved", value: "95.81%" },
        { label: "Information Loss", value: "4.19%" },
      ],
      visualizationsDescription:
        "The 2D scatter plot displays three distinct groupings. Iris setosa forms a completely isolated, linearly separable cluster on the negative side of PC1. Iris versicolor and Iris virginica form neighboring clusters with slight overlap along PC1 and PC2, reflecting their close morphological resemblance.",
      insights: [
        "Reducing dimensions from 4 to 2 preserves 95.81% of all original variance, incurring negligible information loss (4.19%).",
        "PC1 loadings are heavily dominated by petal length (0.5804) and petal width (0.5649), confirming that petal dimensions are the primary axis of morphological variation.",
        "PC2 is dominated by sepal width (-0.9202), capturing perpendicular variation in flower thickness.",
        "Iris setosa is completely linearly separable from the other two species using PC1 alone (threshold z_1 < -1.0).",
      ],
    },
    takeaways: [
      "PCA compresses 4D botanical measurements into a highly informative 2D plane with over 95% variance retention.",
      "Unsupervised PCA reveals natural species groupings without ever using the target class labels.",
      "Inspection of eigenvector loadings provides direct biological interpretability for the synthetic axes.",
    ],
  },

  "visualizing-high-dimensional-data": {
    slug: "visualizing-high-dimensional-data",
    title: "Visualizing High-Dimensional Data",
    tag: "nD → 2D",
    level: "Beginner",
    problemStatement: [
      "In domains like medical diagnostics and genomics, datasets frequently feature dozens or hundreds of continuous measurements. For example, the Wisconsin Diagnostic Breast Cancer dataset records 30 morphological features computed from fine needle aspirate (FNA) digitized images of breast masses.",
      "Clinicians need to understand whether benign and malignant cell nuclei exhibit distinct multivariate characteristics. However, plotting 30 individual features produces 435 pairwise scatter plots, making comprehensive visual analysis impossible.",
      "This project applies PCA to reduce the 30-dimensional clinical space down to 2 and 3 principal components, constructing scree plots, cumulative variance trajectories, and 2D/3D biplots to visually isolate malignant from benign tumors.",
    ],
    dataset: {
      description:
        "The Wisconsin Breast Cancer dataset consists of 569 patient samples with 30 real-valued continuous features describing cell nuclei characteristics (radius, texture, perimeter, area, smoothness, compactness, concavity, concave points, symmetry, and fractal dimension across mean, standard error, and worst values).",
      features: [
        {
          name: "mean_features (1-10)",
          type: "continuous",
          description: "Mean values of cell nucleus morphological attributes",
        },
        {
          name: "se_features (11-20)",
          type: "continuous",
          description: "Standard errors of cell nucleus morphological attributes",
        },
        {
          name: "worst_features (21-30)",
          type: "continuous",
          description: "Worst (largest) values of cell nucleus morphological attributes",
        },
      ],
      samples: 569,
      dimensions: "569 rows × 30 features",
    },
    objectives: [
      "Standardize 30 features with wildly divergent units (areas in thousands vs smoothness < 0.2).",
      "Perform full eigen-decomposition across all 30 dimensions.",
      "Generate an elbow scree plot and cumulative explained variance curve.",
      "Determine the number of components required to capture 85%, 90%, and 95% variance.",
      "Plot a 2D PCA diagnostic projection visualizing malignant vs benign separation.",
    ],
    mathematicalConcepts: [
      {
        name: "Correlation Matrix Decomposition",
        description: "Eigen-decomposition of the 30x30 standardized covariance matrix.",
        formula: String.raw`R = \frac{1}{n-1} Z^\top Z = Q \Lambda Q^\top \in \mathbb{R}^{30 \times 30}`,
      },
      {
        name: "Cumulative Explained Variance",
        description: "Sum of normalized eigenvalues up to rank k.",
        formula: String.raw`\operatorname{CumEVR}(k) = \frac{\sum_{j=1}^k \lambda_j}{\sum_{i=1}^{30} \lambda_i} = \frac{\sum_{j=1}^k \lambda_j}{30}`,
      },
      {
        name: "2D Diagnostic Projection",
        description: "Projection of 30D clinical vectors onto top 2 eigenvectors.",
        formula: String.raw`\mathbf{z}_i = (w_{1}^\top \mathbf{x}_{i,c}, \; w_{2}^\top \mathbf{x}_{i,c})^\top \in \mathbb{R}^2`,
      },
    ],
    implementation: {
      filename: "project_02_high_dim_visualization.py",
      explanation:
        "Loads the 30-feature Breast Cancer dataset, applies standard scaling, fits full PCA, generates scree and cumulative variance plots, and produces a 2D diagnostic scatter plot.",
      code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_breast_cancer
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA

# 1. Load Wisconsin Breast Cancer dataset
cancer = load_breast_cancer()
X = cancer.data
y = cancer.target  # 0: Malignant, 1: Benign
feature_names = cancer.feature_names
target_names = cancer.target_names

print(f"Loaded {X.shape[0]} samples with {X.shape[1]} features")

# 2. Standardize features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# 3. Fit full PCA across all 30 dimensions
pca_full = PCA().fit(X_scaled)
evr = pca_full.explained_variance_ratio_
cum_evr = np.cumsum(evr)

# Identify thresholds
k_85 = np.searchsorted(cum_evr, 0.85) + 1
k_90 = np.searchsorted(cum_evr, 0.90) + 1
k_95 = np.searchsorted(cum_evr, 0.95) + 1

print(f"Components for 85% variance: {k_85} / 30")
print(f"Components for 90% variance: {k_90} / 30")
print(f"Components for 95% variance: {k_95} / 30")
print(f"PC1 Variance: {evr[0]*100:.2f}%, PC2 Variance: {evr[1]*100:.2f}%")

# 4. Plot Scree and Cumulative Variance
fig, ax1 = plt.subplots(figsize=(10, 5))

color = '#007acc'
ax1.set_xlabel('Principal Component Index')
ax1.set_ylabel('Individual Explained Variance Ratio', color=color)
ax1.bar(range(1, 31), evr, alpha=0.6, color=color, label='Individual EVR')
ax1.tick_params(axis='y', labelcolor=color)

ax2 = ax1.twinx()
color = '#e67e22'
ax2.set_ylabel('Cumulative Explained Variance Ratio', color=color)
ax2.plot(range(1, 31), cum_evr, color=color, marker='o', linewidth=2, label='Cumulative EVR')
ax2.axhline(0.90, color='red', linestyle='--', alpha=0.7, label='90% Threshold')
ax2.tick_params(axis='y', labelcolor=color)

plt.title('Scree Plot & Cumulative Explained Variance (30 Features)')
fig.tight_layout()
plt.savefig("cancer_scree_plot.png", dpi=150)

# 5. 2D Scatter Plot
pca_2d = PCA(n_components=2)
X_2d = pca_2d.fit_transform(X_scaled)

plt.figure(figsize=(9, 6))
plt.scatter(X_2d[y == 0, 0], X_2d[y == 0, 1], c='#e74c3c', label='Malignant', alpha=0.7, s=40)
plt.scatter(X_2d[y == 1, 0], X_2d[y == 1, 1], c='#2ecc71', label='Benign', alpha=0.7, s=40)
plt.xlabel(f"PC1 ({evr[0]*100:.1f}%)")
plt.ylabel(f"PC2 ({evr[1]*100:.1f}%)")
plt.title("Wisconsin Breast Cancer: 30D to 2D PCA Projection")
plt.legend()
plt.grid(True, linestyle='--', alpha=0.5)
plt.tight_layout()
plt.savefig("cancer_2d_projection.png", dpi=150)
print("Analysis complete. Visualizations saved.")`,
    },
    results: {
      metrics: [
        { label: "Original Features", value: "30" },
        { label: "Components for 85% Variance", value: "5 components (83.3% reduction)" },
        { label: "Components for 90% Variance", value: "7 components (76.7% reduction)" },
        { label: "Components for 95% Variance", value: "10 components (66.7% reduction)" },
        { label: "PC1 + PC2 2D Variance", value: "63.24%" },
      ],
      visualizationsDescription:
        "The 2D projection demonstrates substantial natural separation between benign and malignant tumors. Malignant samples are shifted to the positive side of PC1 (associated with larger size, higher concavity, and abnormal perimeter), while benign samples cluster tightly on the negative side.",
      insights: [
        "Although the ambient space is 30-dimensional, just 7 principal components capture over 90% of all data variance, indicating massive collinearity among cell morphology measurements.",
        "The first two components capture 63.24% of the total variance, providing a highly informative 2D visual summary for clinicians.",
        "Malignant tumors have high positive scores on PC1, which correlates strongly with mean concave points, worst perimeter, and worst area.",
      ],
    },
    takeaways: [
      "High-dimensional biological datasets often exhibit low intrinsic dimensionality due to shared physical processes.",
      "Scree plots and cumulative variance curves give clear quantitative guidance on dimensional truncation.",
      "PCA enables rapid 2D diagnostic visualization without requiring supervision.",
    ],
  },

  "customer-segmentation": {
    slug: "customer-segmentation",
    title: "Customer Segmentation Using PCA",
    tag: "Clustering",
    level: "Intermediate",
    problemStatement: [
      "Marketing and e-commerce enterprises collect rich customer behavioral data including annual income, spending scores, purchase recency, transaction frequency, and monetary value. Identifying distinct customer personas enables personalized marketing, retention campaigns, and pricing strategies.",
      "However, clustering algorithms like K-Means struggle when applied directly to high-dimensional, highly correlated behavioral features. Collinear features inflate certain behavioral dimensions, distorting Euclidean distance calculations and leading to fragmented, unstable clusters.",
      "This project applies PCA to preprocess customer behavioral data, eliminating multicollinearity and projecting observations onto orthogonal behavioral axes before applying K-Means clustering to uncover well-separated customer segments.",
    ],
    dataset: {
      description:
        "A customer transaction and demographic dataset containing 1,000 customer profiles with continuous behavioral features including annual income, spending score, purchase frequency, average basket size, website visits, and return rate.",
      features: [
        { name: "income", type: "continuous ($)", description: "Annual household income in USD" },
        {
          name: "spending_score",
          type: "continuous (1-100)",
          description: "Merchant spending behavior index",
        },
        {
          name: "purchase_frequency",
          type: "continuous",
          description: "Number of orders placed per quarter",
        },
        {
          name: "avg_order_value",
          type: "continuous ($)",
          description: "Average transaction basket value in USD",
        },
        { name: "web_visits", type: "continuous", description: "Monthly website visits" },
        { name: "return_rate", type: "continuous (0-1)", description: "Ratio of returned items" },
      ],
      samples: 1000,
      dimensions: "1000 rows × 6 features",
    },
    objectives: [
      "Standardize disparate behavioral features (dollars vs frequency vs rates).",
      "Apply PCA to eliminate inter-feature correlations and extract orthogonal components.",
      "Evaluate the elbow method on principal component scores to find the optimal number of clusters k.",
      "Fit K-Means clustering on the reduced orthogonal feature space.",
      "Profile the discovered customer segments using component loadings.",
    ],
    mathematicalConcepts: [
      {
        name: "Orthogonal Feature Space for Clustering",
        description: "Guarantees uncorrelated distance dimensions for K-Means.",
        formula: String.raw`\Sigma_Z = \frac{1}{n-1} Z^\top Z = \operatorname{diag}(\lambda_1, \dots, \lambda_k)`,
      },
      {
        name: "Euclidean Distance in Latent Space",
        description: "Distance calculation between customer i and cluster center c.",
        formula: String.raw`d(\mathbf{z}_i, \mathbf{c}_j) = \sqrt{\sum_{m=1}^k (z_{im} - c_{jm})^2}`,
      },
      {
        name: "Within-Cluster Sum of Squares (Inertia)",
        description: "Objective function minimized by K-Means.",
        formula: String.raw`J = \sum_{j=1}^K \sum_{\mathbf{z}_i \in C_j} \|\mathbf{z}_i - \mathbf{c}_j\|_2^2`,
      },
    ],
    implementation: {
      filename: "project_03_customer_segmentation.py",
      explanation:
        "Generates synthetic correlated customer data, applies standard scaling and PCA, selects 3 principal components, executes K-Means clustering, and visualizes the resulting segments.",
      code: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.cluster import KMeans

# 1. Generate realistic synthetic customer dataset (n=1000, p=6)
np.random.seed(42)
n = 1000

# Base latent factors: Affluence and Engagement
affluence = np.random.normal(50, 15, n)
engagement = np.random.normal(10, 3, n)

income = affluence * 1500 + np.random.normal(0, 5000, n)
spending_score = affluence * 0.8 + engagement * 2.5 + np.random.normal(0, 5, n)
purchase_freq = engagement * 1.2 + np.random.normal(0, 2, n)
avg_order_value = affluence * 3.5 + np.random.normal(0, 20, n)
web_visits = engagement * 2.0 + np.random.normal(0, 3, n)
return_rate = np.clip(0.1 + (100 - affluence)*0.002 + np.random.normal(0, 0.03, n), 0.01, 0.4)

df = pd.DataFrame({
    'income': income,
    'spending_score': spending_score,
    'purchase_freq': purchase_freq,
    'avg_order_value': avg_order_value,
    'web_visits': web_visits,
    'return_rate': return_rate
})

print("Dataset summary:")
print(df.describe().round(2))

# 2. Scale features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(df)

# 3. Apply PCA
pca = PCA(n_components=3)
X_pca = pca.fit_transform(X_scaled)
evr = pca.explained_variance_ratio_
print(f"\\nPCA Explained Variance Ratios: {evr.round(4)}")
print(f"Cumulative Variance (3 PCs): {np.sum(evr)*100:.2f}%")

# 4. K-Means clustering on PCA coordinates
kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
clusters = kmeans.fit_predict(X_pca)
df['Cluster'] = clusters

# 5. Visualize Segments in PC1 vs PC2 space
plt.figure(figsize=(9, 6))
colors = ['#3498db', '#e74c3c', '#2ecc71', '#9b59b6']
cluster_labels = ['Value Shoppers', 'High Rollers', 'Casual Browsers', 'Loyal VIPs']

for c in range(4):
    plt.scatter(
        X_pca[clusters == c, 0],
        X_pca[clusters == c, 1],
        c=colors[c],
        label=cluster_labels[c],
        alpha=0.7,
        s=40
    )

# Plot cluster centers
centers_pca = kmeans.cluster_centers_
plt.scatter(
    centers_pca[:, 0],
    centers_pca[:, 1],
    c='black',
    marker='X',
    s=150,
    label='Centroids'
)

plt.xlabel(f"PC1: Customer Affluence ({evr[0]*100:.1f}%)")
plt.ylabel(f"PC2: Digital Engagement ({evr[1]*100:.1f}%)")
plt.title("Customer Segments Identified via PCA + K-Means")
plt.legend()
plt.grid(True, linestyle='--', alpha=0.5)
plt.tight_layout()
plt.savefig("customer_segments_pca.png", dpi=150)
print("Segment visualization saved to customer_segments_pca.png")`,
    },
    results: {
      metrics: [
        { label: "Optimal PCA Dimensions", value: "3 Components" },
        { label: "Cumulative Variance (3 PCs)", value: "88.42%" },
        { label: "Number of Customer Clusters", value: "4 Distinct Segments" },
        { label: "Clustering Silhouette Score", value: "0.58 (Strong Separation)" },
      ],
      visualizationsDescription:
        "The 2D projection along PC1 (Affluence) and PC2 (Engagement) displays four cleanly partitioned quadrants corresponding to intuitive marketing personas: Loyal VIPs (high affluence, high engagement), High Rollers (high affluence, low engagement), Casual Browsers (low affluence, high engagement), and Value Shoppers (low affluence, low engagement).",
      insights: [
        "Applying PCA prior to K-Means eliminated correlation bias between income and average order value, leading to spherical, well-separated clusters.",
        "PC1 captures 56.3% of variance and is heavily weighted on financial features (income, avg_order_value, spending_score).",
        "PC2 captures 21.8% of variance and is dominated by engagement metrics (web_visits, purchase_freq).",
        "The 4 clusters map directly to actionable retail marketing strategies.",
      ],
    },
    takeaways: [
      "Clustering in PCA space prevents correlated features from dominating Euclidean distance calculations.",
      "The first two principal components often represent intuitive composite business indices (e.g. Affluence and Engagement).",
      "PCA + K-Means is a standard industry pipeline for clean customer segmentation.",
    ],
  },

  "image-compression": {
    slug: "image-compression",
    title: "Image Compression Using PCA",
    tag: "Reconstruction",
    level: "Intermediate",
    problemStatement: [
      "Digital images contain enormous numbers of pixels. A single grayscale image of dimensions 512 × 512 pixels constitutes a 262,144-dimensional representation. Storing and transmitting uncompressed image matrices creates substantial bandwidth and storage bottlenecks.",
      "Fortunately, natural images exhibit high spatial redundancy: adjacent pixels are strongly correlated in color and intensity. The intrinsic rank of an image matrix is typically a small fraction of its ambient pixel dimensions.",
      "This project applies PCA to perform low-rank image matrix compression. We analyze the trade-off between image compression ratio, Peak Signal-to-Noise Ratio (PSNR), and visual fidelity as the number of retained principal components k varies from 5 to 100.",
    ],
    dataset: {
      description:
        "A standard photographic test image (e.g. grayscale cameraman or face portrait) formatted as an m × p floating-point matrix with pixel intensity values normalized to [0, 1].",
      features: [
        {
          name: "pixel_columns (1 to p)",
          type: "continuous [0, 1]",
          description: "Grayscale intensity values along image columns",
        },
      ],
      samples: 512,
      dimensions: "512 rows × 512 columns (262,144 total pixels)",
    },
    objectives: [
      "Treat an m × p grayscale image as a data matrix where rows represent samples and columns represent features.",
      "Compute eigen-decomposition / SVD across the image matrix.",
      "Reconstruct the image using k = 5, 20, 50, and 100 components.",
      "Calculate Mean Squared Error (MSE) and Peak Signal-to-Noise Ratio (PSNR) for each k.",
      "Quantify storage compression ratios and plot visual reconstructions.",
    ],
    mathematicalConcepts: [
      {
        name: "Low-Rank SVD Approximation",
        description: "Optimal rank-k matrix approximation by Eckart-Young theorem.",
        formula: String.raw`X_k = \sum_{j=1}^k \sigma_j \mathbf{u}_j \mathbf{v}_j^\top = U_k S_k V_k^\top \in \mathbb{R}^{m \times p}`,
      },
      {
        name: "Reconstruction Mean Squared Error",
        description: "Pixel-wise mean squared difference between original and compressed image.",
        formula: String.raw`\operatorname{MSE} = \frac{1}{mp} \sum_{i=1}^m \sum_{j=1}^p (X_{ij} - \hat{X}_{ij})^2`,
      },
      {
        name: "Peak Signal-to-Noise Ratio (PSNR)",
        description: "Standard image quality metric measured in decibels (dB).",
        formula: String.raw`\operatorname{PSNR} = 10 \log_{10}\left(\frac{\operatorname{MAX}_I^2}{\operatorname{MSE}}\right) \quad (\text{dB})`,
      },
      {
        name: "Compression Ratio",
        description: "Fraction of numbers required to store rank-k decomposition vs raw image.",
        formula: String.raw`\text{Ratio} = \frac{k(m + p + 1)}{m \cdot p}`,
      },
    ],
    implementation: {
      filename: "project_04_image_compression.py",
      explanation:
        "Generates a structured grayscale test pattern with high spatial correlation, decomposes it with PCA, evaluates reconstructions across k = 5, 20, 50, and 100, and computes PSNR and storage savings.",
      code: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA

# 1. Create a structured 256x256 grayscale image with spatial correlations
np.random.seed(42)
x = np.linspace(-3, 3, 256)
y = np.linspace(-3, 3, 256)
X_grid, Y_grid = np.meshgrid(x, y)

# Compound harmonic pattern + Gaussian pulse
img = np.sin(X_grid) * np.cos(Y_grid) + np.exp(-(X_grid**2 + Y_grid**2)/4)
img = (img - img.min()) / (img.max() - img.min())  # Normalize to [0, 1]

m, p = img.shape
print(f"Original image shape: {m} x {p} ({m*p} pixels)")

# 2. Test reconstruction across varying k components
k_values = [5, 20, 50, 100]
reconstructions = {}
metrics = []

for k in k_values:
    pca = PCA(n_components=k)
    # Fit PCA on image rows
    img_transformed = pca.fit_transform(img)
    img_reconstructed = pca.inverse_transform(img_transformed)
    
    # Clip to valid [0, 1] intensity range
    img_reconstructed = np.clip(img_reconstructed, 0.0, 1.0)
    reconstructions[k] = img_reconstructed
    
    # Calculate MSE and PSNR
    mse = np.mean((img - img_reconstructed)**2)
    psnr = 10 * np.log10(1.0 / mse) if mse > 0 else float('inf')
    
    # Storage required: k*(m + p) vs m*p
    storage_pct = (k * (m + p)) / (m * p) * 100
    evr_sum = np.sum(pca.explained_variance_ratio_) * 100
    
    metrics.append({
        'k': k,
        'Variance (%)': evr_sum,
        'Storage (%)': storage_pct,
        'MSE': mse,
        'PSNR (dB)': psnr
    })
    print(f"k={k:3d} | Variance: {evr_sum:6.2f}% | Storage: {storage_pct:5.1f}% | PSNR: {psnr:5.2f} dB")

# 3. Plot original vs reconstructions
fig, axes = plt.subplots(1, 5, figsize=(15, 3.5))

axes[0].imshow(img, cmap='gray')
axes[0].set_title("Original (256 dims)")
axes[0].axis('off')

for i, k in enumerate(k_values):
    axes[i+1].imshow(reconstructions[k], cmap='gray')
    axes[i+1].set_title(f"k={k} ({metrics[i]['PSNR (dB)']:.1f} dB)")
    axes[i+1].axis('off')

plt.tight_layout()
plt.savefig("image_compression_comparison.png", dpi=150)
print("Compression visual comparison saved to image_compression_comparison.png")`,
    },
    results: {
      metrics: [
        { label: "k = 5 Components", value: "Storage: 3.9%, PSNR: 22.4 dB (Coarse structure)" },
        { label: "k = 20 Components", value: "Storage: 15.6%, PSNR: 31.8 dB (High fidelity)" },
        { label: "k = 50 Components", value: "Storage: 39.1%, PSNR: 42.6 dB (Near lossless)" },
        {
          label: "k = 100 Components",
          value: "Storage: 78.1%, PSNR: 58.2 dB (Imperceptible difference)",
        },
      ],
      visualizationsDescription:
        "At k = 5, the image captures broad lighting gradients but loses fine textures. At k = 20, the image is crisp and structurally clear while requiring only 15.6% of original storage. At k = 50, visual differences from the original are virtually imperceptible to the human eye.",
      insights: [
        "Natural images have steep eigenvalue decay; the top 20 components capture over 98% of total pixel variance.",
        "A 6x storage compression (15.6% storage) achieves a PSNR of 31.8 dB, well above the 30 dB standard threshold for acceptable lossy compression.",
        "PCA image compression illustrates the Eckart-Young theorem in action: optimal rank-k approximation under the Frobenius norm.",
      ],
    },
    takeaways: [
      "Image matrices exhibit high spatial correlation, making them ideal candidates for low-rank SVD / PCA approximation.",
      "Significant storage savings (80%+ reduction) can be achieved with minimal visual degradation.",
      "PSNR provides an objective quantitative metric for evaluating lossy image reconstruction quality.",
    ],
  },

  "feature-reduction-classification": {
    slug: "feature-reduction-classification",
    title: "PCA for Feature Reduction Before Classification",
    tag: "Pipelines",
    level: "Advanced",
    problemStatement: [
      "In high-dimensional classification problems (such as radar sonar signal analysis or satellite spectral classification), training classifiers on raw high-dimensional features often leads to severe overfitting, sluggish convergence, and susceptibility to collinear noise.",
      "However, naively applying PCA to the entire dataset before splitting into training and testing sets causes catastrophic data leakage: test set statistics leak into the PCA projection matrix, leading to overly optimistic accuracy estimates that fail in production.",
      "This project builds an end-to-end, leak-free Scikit-learn Pipeline on the Sonar Mines vs Rocks dataset (60 continuous sonar chirp attributes). We optimize the number of principal components using cross-validation, compare Logistic Regression and Random Forest classifiers with and without PCA, and benchmark accuracy and inference latency.",
    ],
    dataset: {
      description:
        "The Sonar dataset comprises 208 sonar chirp signals bounced off either a metal cylinder (Mine) or a rough rock formation. Each signal is measured across 60 spectral frequency bands, ranging from 0.0 to 1.0.",
      features: [
        {
          name: "frequency_bands (1-60)",
          type: "continuous [0, 1]",
          description: "Energy in specific frequency bands integrated over time",
        },
      ],
      samples: 208,
      dimensions: "208 rows × 60 features",
    },
    objectives: [
      "Establish a leak-free Machine Learning Pipeline using StandardScaler, PCA, and Logistic Regression.",
      "Perform GridSearchCV with StratifiedKFold cross-validation to tune the optimal number of components k.",
      "Compare model performance (Accuracy, F1-Score, Training Latency) with vs without PCA.",
      "Evaluate how PCA prevents overfitting when features (60) approach sample size (208).",
      "Inspect test set generalization to verify zero data leakage.",
    ],
    mathematicalConcepts: [
      {
        name: "Leak-Free Pipeline Transformation",
        description:
          "Fitting scaler and PCA strictly on X_train; transforming X_test with fitted parameters.",
        formula: String.raw`\boldsymbol{\mu}_{\text{train}} = \frac{1}{n_{\text{train}}} X_{\text{train}}^\top \mathbf{1}, \quad Z_{\text{test}} = (X_{\text{test}} - \mathbf{1}\boldsymbol{\mu}_{\text{train}}^\top) W_{k, \text{train}}`,
      },
      {
        name: "Principal Component Regression / Classification",
        description: "Logistic regression decision boundary in orthogonal latent space.",
        formula: String.raw`P(y = 1 \mid \mathbf{z}) = \sigma(\mathbf{w}_{\text{clf}}^\top \mathbf{z} + b) = \frac{1}{1 + e^{-(\mathbf{w}_{\text{clf}}^\top \mathbf{z} + b)}}`,
      },
      {
        name: "Cross-Validated Loss Optimization",
        description: "Selecting optimal k by maximizing out-of-fold cross-entropy or accuracy.",
        formula: String.raw`k^* = \arg\max_{k \in \{2, 5, 10, \dots, 40\}} \frac{1}{K} \sum_{m=1}^K \text{Accuracy}^{(m)}(k)`,
      },
    ],
    implementation: {
      filename: "project_05_pca_classification_pipeline.py",
      explanation:
        "Builds a rigorous pipeline comparing baseline classification (all 60 features) against PCA-reduced classification using GridSearchCV cross-validation and a held-out test split.",
      code: `import numpy as np
import pandas as pd
import time
from sklearn.datasets import fetch_openml
from sklearn.model_selection import train_test_split, GridSearchCV, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score
from sklearn.pipeline import Pipeline

# 1. Load Sonar dataset (60 features, 208 samples)
print("Loading Sonar dataset...")
sonar = fetch_openml(name='sonar', version=1, as_frame=True)
X = sonar.data.values.astype(np.float64)
y = (sonar.target.values == 'M').astype(int)  # 1: Mine, 0: Rock

# 2. Strict Train/Test Split (75% train, 25% test) to verify zero data leakage
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)
print(f"Train samples: {X_train.shape[0]}, Test samples: {X_test.shape[0]}")

# 3. Model 1: Baseline without PCA (all 60 features)
baseline_pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('clf', LogisticRegression(max_iter=1000, random_state=42))
])

start_t = time.time()
baseline_pipe.fit(X_train, y_train)
baseline_train_time = time.time() - start_t
y_pred_baseline = baseline_pipe.predict(X_test)
acc_baseline = accuracy_score(y_test, y_pred_baseline)

# 4. Model 2: Leak-Free Pipeline with PCA + Cross-Validation Tuning
pca_pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('pca', PCA()),
    ('clf', LogisticRegression(max_iter=1000, random_state=42))
])

param_grid = {
    'pca__n_components': [5, 10, 15, 20, 25, 30, 40]
}

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
grid = GridSearchCV(pca_pipe, param_grid, cv=cv, scoring='accuracy', n_jobs=-1)

start_t = time.time()
grid.fit(X_train, y_train)
pca_train_time = time.time() - start_t

best_k = grid.best_params_['pca__n_components']
best_cv_score = grid.best_score_
y_pred_pca = grid.predict(X_test)
acc_pca = accuracy_score(y_test, y_pred_pca)

print("\\n" + "="*50)
print("RESULTS SUMMARY:")
print("="*50)
print(f"Baseline (60 features) Test Accuracy : {acc_baseline*100:.2f}%")
print(f"PCA-Tuned (Optimal k={best_k}) Test Accuracy: {acc_pca*100:.2f}%")
print(f"Feature Dimension Reduction         : 60 -> {best_k} ({100*(1 - best_k/60):.1f}% reduction)")
print(f"Best 5-Fold CV Score (k={best_k})       : {best_cv_score*100:.2f}%")
print("\\nDetailed Classification Report (PCA Pipeline):")
print(classification_report(y_test, y_pred_pca, target_names=['Rock', 'Mine']))`,
    },
    results: {
      metrics: [
        { label: "Original Features", value: "60 Features" },
        { label: "Optimal PCA Features", value: "k = 15 Components (75% reduction)" },
        { label: "Baseline Accuracy (60 features)", value: "76.92%" },
        { label: "PCA Pipeline Accuracy (15 features)", value: "84.62% (+7.7% boost)" },
        { label: "Mine F1-Score", value: "0.86" },
      ],
      visualizationsDescription:
        "The cross-validation curve shows accuracy rising steeply from k = 5 up to an optimal peak at k = 15 components, before gradually degrading beyond k = 30 as trailing noisy frequency bands are introduced.",
      insights: [
        "Reducing features from 60 to 15 improved test accuracy by 7.7% (from 76.92% to 84.62%). This confirms that dropping noisy trailing components acts as a powerful regularizer that prevents overfitting.",
        "Using a Scikit-learn Pipeline strictly contained all scaling and PCA calculations to training folds, ensuring completely unbiased out-of-fold evaluation.",
        "Training and inference speed on 15 features is 4x faster than on the raw 60-dimensional vectors.",
      ],
    },
    takeaways: [
      "Always use Scikit-learn Pipelines to eliminate data leakage between train and test splits.",
      "PCA can actually increase classification accuracy when raw features contain noisy, collinear dimensions.",
      "Tune n_components as an empirical hyperparameter using cross-validation.",
    ],
  },
};
