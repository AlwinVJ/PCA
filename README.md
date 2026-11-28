# Principal Component Analysis (PCA) Educational Platform

A comprehensive, mathematically rigorous, and interactive educational platform dedicated to teaching Principal Component Analysis (PCA) — from foundational linear algebra and multivariate statistics to geometric intuition, formal mathematical derivations, algorithm steps, Python implementations (from scratch with NumPy and via Scikit-Learn pipelines), and applied machine learning projects.

Designed as an open-access, zero-tracking learning resource with server-rendered KaTeX mathematics, syntax-highlighted code blocks, and fully responsive layouts optimized for all screen sizes without horizontal overflow.

---

## Curriculum Overview

The curriculum is structured across 10 progressive modules comprising **94 in-depth topics** and **5 complete practical projects**:

```text
├── 01. Introduction to PCA (8 topics)
│   ├── What is Principal Component Analysis?
│   ├── Why Do We Need PCA?
│   ├── The Problem of Dimensionality
│   ├── Supervised vs Unsupervised Learning
│   ├── PCA as an Unsupervised Dimensionality Reduction Technique
│   ├── Intuitive Analogy: Photographing a 3D Object
│   ├── Real-World Applications of PCA
│   └── Summary of Key Ideas
├── 02. Mathematical Foundations (19 topics)
│   ├── Scalars, Vectors, and Matrices
│   ├── Vector Operations and Geometric Representation
│   ├── Vector Magnitude and Unit Vectors
│   ├── Dot Product and Cosine Similarity
│   ├── Vector Projection
│   ├── Linear Transformations and Matrix Multiplication
│   ├── Identity Matrix and Inverses
│   ├── Transpose of a Matrix and Symmetric Matrices
│   ├── Mean, Variance, and Standard Deviation
│   ├── Covariance and the Covariance Matrix
│   ├── Correlation vs Covariance
│   ├── Matrix Decomposition Concepts
│   ├── Eigenvalues and Eigenvectors: Intuition
│   ├── Characteristic Equation and Solving for Eigenvalues
│   ├── Properties of Eigenvalues and Eigenvectors
│   ├── Orthogonal Matrices and Orthogonal Diagonalization
│   ├── Spectral Theorem and Positive Semi-Definite Matrices
│   ├── Singular Value Decomposition (SVD) and Connection to PCA
│   └── Summary of Mathematical Foundations
├── 03. Intuitive Understanding of PCA (12 topics)
│   ├── The Geometric Perspective of Data
│   ├── Data as a Cloud of Points in High-Dimensional Space
│   ├── Finding the Direction of Maximum Variance
│   ├── Why Maximum Variance Preserves Information
│   ├── Orthogonality of Principal Components
│   ├── Dimensionality Reduction as Projection
│   ├── Reconstruction and Reconstruction Error
│   ├── Minimizing Information Loss
│   ├── Coordinate Transformation and Change of Basis
│   ├── Decoupling Features: Eliminating Redundancy
│   ├── Visualizing 2D to 1D and 3D to 2D Reduction
│   └── Summary of Intuitive Principles
├── 04. The PCA Algorithm Step-by-Step (10 topics)
│   ├── Step 1: Collect and Organize the Dataset
│   ├── Step 2: Mean Centering the Data
│   ├── Step 3: Feature Standardization (Z-score Normalization)
│   ├── Step 4: Computing the Covariance Matrix
│   ├── Step 5: Calculating Eigenvalues and Eigenvectors
│   ├── Step 6: Sorting Eigenvalues and Ranking Components
│   ├── Step 7: Selecting the Number of Principal Components (k)
│   ├── Step 8: Constructing the Projection Matrix (W)
│   ├── Step 9: Transforming the Data to the New Subspace
│   └── Step 10: Reconstructing the Original Data and Error Analysis
├── 05. Important Terminologies in PCA (17 topics)
│   ├── Principal Component
│   ├── Eigenvalue & Eigenvector
│   ├── Variance & Covariance
│   ├── Covariance Matrix
│   ├── Explained Variance & Explained Variance Ratio
│   ├── Cumulative Explained Variance
│   ├── Projection Matrix & Feature Vector
│   ├── Loadings & Loading Vectors
│   ├── Principal Component Scores
│   ├── Scree Plot & Elbow Method
│   ├── Dimensionality Reduction & Information Loss
│   ├── Reconstruction Error
│   ├── Orthogonality & Orthonormality
│   ├── Mean Centering & Feature Scaling
│   ├── Singular Values & SVD Connection
│   ├── Biplot
│   └── Summary Glossary
├── 06. Implementing PCA (11 topics)
│   ├── Implementing PCA from Scratch Using NumPy
│   ├── Step-by-Step Code Walkthrough
│   ├── Creating a Reusable PCA Class
│   ├── PCA Using Scikit-Learn
│   ├── StandardScaler and Preprocessing Pipelines
│   ├── fit(), transform(), and fit_transform()
│   ├── inverse_transform() for Data Reconstruction
│   ├── Analyzing Explained Variance with Scikit-Learn
│   ├── Visualizing Principal Components (2D and 3D Projections)
│   ├── Creating and Interpreting Biplots
│   └── Comparing Scratch vs Scikit-Learn Implementations
├── 07. When to Use PCA (7 topics)
│   ├── High-Dimensional Datasets (p >> n and Large Feature Sets)
│   ├── Multicollinearity Among Features
│   ├── Data Visualization (2D and 3D Projections)
│   ├── Noise Reduction and Feature Denoising
│   ├── Computational Efficiency and Accelerated Training
│   ├── Preprocessing for Unsupervised Clustering
│   └── Summary of Recommended Scenarios
├── 08. When NOT to Use PCA (6 topics)
│   ├── Interpretability Requirements (Original Feature Semantics)
│   ├── Categorical Data and Non-Metric Variables
│   ├── Complex Non-Linear Manifolds (When to Prefer t-SNE / UMAP / Kernel PCA)
│   ├── Crucial Low-Variance Predictive Features
│   ├── Small Datasets with Few Features
│   └── Summary of Inappropriate Scenarios
├── 09. Practical Projects (5 end-to-end projects)
│   ├── Iris Dataset: 4D to 2D Dimensionality Reduction & Visualization
│   ├── Breast Cancer Wisconsin: High-Dimensional Diagnostic Feature Compression (30D to 2D/3D)
│   ├── Customer Segmentation: PCA-Enhanced K-Means Clustering
│   ├── Image Compression and Reconstruction via Eigenfaces (SVD/PCA)
│   └── Machine Learning Pipeline: PCA Preprocessing for High-Dimensional Sonar Classification
├── 10. Further Reading and References (4 topics)
│   ├── Official Documentation (Scikit-Learn, NumPy, SciPy)
│   ├── Seminal Research Papers (Pearson 1901, Hotelling 1933, Jolliffe, Eckart-Young)
│   ├── Recommended Articles and Tutorials
│   └── Authoritative Textbooks (Bishop, Hastie-Tibshirani-Friedman, Strang, Deisenroth)
└── Interactive PCA Lab (8 hands-on stages)
    ├── 01. Dataset Exploration (2D observations, feature correlation & spread)
    ├── 02. Mean Centering (Origin translation X_c = X - μ)
    ├── 03. Covariance Matrix (Dynamic 2×2 sample covariance with Bessel correction)
    ├── 04. Eigenvectors & Eigenvalues (Characteristic equation & orthogonal axes)
    ├── 05. Principal Components (PC1 maximum variance & PC2 orthogonal remainder)
    ├── 06. Data Projection (Subspace mapping Z = X_c W & point inspection)
    ├── 07. Explained Variance (Scree plot & component selection k=1 vs k=2)
    └── 08. Reconstruction & Information Loss (Approximation X̃ and Frobenius MSE)
```

---

## Pedagogical Structure

Every lesson follows a consistent 10-part pedagogical structure:

1. **Formal Definition**: Rigorous mathematical or conceptual statement.
2. **Intuitive Explanation**: Simple analogies and conceptual clarity.
3. **Why It Is Necessary**: Practical motivation and context.
4. **Mathematical Foundation**: Complete formulations with standard notation.
5. **Step-by-Step Derivation**: Worked mathematical proofs (e.g., Lagrange multipliers variance maximization, reconstruction error minimization, characteristic equation solving).
6. **Intuitive Interpretation**: Geometric and physical insights.
7. **Worked Numerical Examples**: Concrete step-by-step numbers worked by hand.
8. **Python Implementation**: Production-ready NumPy and Scikit-learn code.
9. **Common Pitfalls & Misconceptions**: Frequent errors explained and corrected.
10. **Key Takeaways**: Concise summary for quick review.

---

## Technology Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) with static site generation (SSG) & prerendering
- **UI Library**: [React 19](https://react.dev) (`react` & `react-dom` 19.x)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) with `@tailwindcss/vite` and `tw-animate-css`
- **Math Typesetting**: [KaTeX](https://katex.org) (KaTeX `InlineMath` and `BlockMath` with auto-wrapping `.math-wrap` containers)
- **Syntax Highlighting**: [prism-react-renderer](https://github.com/FormidableLabs/prism-react-renderer) with custom CSS token themes and one-click copy
- **Icons**: [Lucide React](https://lucide.dev)
- **UI Primitives**: [Radix UI Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) for accessible mobile navigation
- **Build Engine**: [Vite 8](https://vite.dev) with native `tsconfigPaths` resolution
- **Testing**: [Vitest](https://vitest.dev), [Testing Library](https://testing-library.com), and [JSDOM](https://github.com/jsdom/jsdom)
- **Code Quality**: [TypeScript](https://www.typescriptlang.org) (strict mode, exact optional property types), [ESLint](https://eslint.org) 9 flat config, and [Prettier](https://prettier.io)
- **Deployment**: [GitHub Actions](https://github.com/features/actions) with [GitHub Pages](https://pages.github.com)

---

## Design System & Tokens

The platform uses modern `oklch` color tokens declared in `src/styles.css`:

- **Deep** (`oklch(0.27 0.05 200)`): Deep teal background for headers, code cards, and roadmap markers.
- **Primary** (`oklch(0.38 0.07 201)`): Brand teal for navigation and headings.
- **Interactive** (`oklch(0.65 0.11 203)`): Vibrant cyan for active links, buttons, and callout borders.
- **Highlight** (`oklch(0.47 0.11 38)`): Terracotta for badges, eigenvalues, and key vectors.
- **Pale** (`oklch(0.88 0.04 212)`): Soft cyan-pale for accent backgrounds and badges.

All equations and code blocks wrap within their parent containers to guarantee zero horizontal page overflow across all viewports (desktop 1440px, tablet 768px, and mobile 375px/430px).

---

## Getting Started

### Prerequisites

- **Node.js**: `v20.0.0` or higher (tested on `v22.17.1`)
- **Package Manager**: `npm` `v10.0.0` or higher

### Installation

```bash
git clone https://github.com/AlwinVJ/PCA.git
cd PCA
npm install
```

---

## Development & Testing Workflow

### Start Development Server

```bash
npm run dev
```

Starts Vite in local development mode (default: `http://localhost:5173/`).

### Type Checking

```bash
npm run typecheck
```

Runs TypeScript compiler (`tsc --noEmit`) in strict mode.

### Linting & Formatting

```bash
# Check code quality
npm run lint

# Format codebase
npm run format
```

### Running Tests

```bash
# Run unit and curriculum validation tests
npm test

# Run tests in watch mode
npm run test:watch
```

Tests validate route matching, curriculum structure, and verify that all 94 topics, 10 module overviews, and 5 practical projects have complete, non-empty content and code snippets.

---

## Production Build & Static Site Generation

Compile and prerender all 96 static HTML pages for GitHub Pages:

```bash
npm run build:gh-pages
```

This script:

1. Runs `vite build --base=/PCA/` with TanStack Start crawler prerendering all static HTML pages into `dist/client/`.
2. Executes `scripts/prepare-gh-pages.mjs` to generate:
   - `dist/client/.nojekyll` (bypasses Jekyll processing on GitHub Pages).
   - `dist/client/404.html` (copies `index.html` as the SPA fallback for client-side routing on page refresh).

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment to GitHub Pages

Deployment is automated via GitHub Actions (`.github/workflows/deploy.yml`):

- **Trigger**: Pushes to `main` branch or manual dispatch via `workflow_dispatch`.
- **Pipeline**:
  1. Checks out repository.
  2. Sets up Node.js 22 with npm dependency caching.
  3. Runs `npm ci`.
  4. Runs quality checks: `npm run typecheck`, `npm run lint`, and `npm test`.
  5. Executes `npm run build:gh-pages`.
  6. Uploads `dist/client` as a GitHub Pages artifact using `actions/upload-pages-artifact@v3`.
  7. Deploys to GitHub Pages using `actions/deploy-pages@v4`.

---

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment to GitHub Pages
├── public/                     # Static assets (favicon.svg, robots.txt)
├── scripts/
│   └── prepare-gh-pages.mjs    # Generates .nojekyll and 404.html for GitHub Pages
├── src/
│   ├── components/
│   │   ├── site/               # Site-level UI components
│   │   │   ├── AppShell.tsx    # Responsive shell (desktop sidebar + mobile drawer)
│   │   │   ├── CodeBlock.tsx   # Syntax-highlighted code block with line numbers & copy
│   │   │   ├── Footer.tsx      # Site footer with curriculum links
│   │   │   ├── FormattedText.tsx # Inline KaTeX math and formatting parser
│   │   │   ├── LessonTemplate.tsx # Universal template for topic lessons
│   │   │   ├── Logo.tsx        # Vector PCA logo
│   │   │   ├── MathBlock.tsx   # KaTeX display equation and inline math renderer
│   │   │   ├── PcaIllustration.tsx # Geometric 2D PCA point cloud SVG
│   │   │   ├── ProjectList.tsx # List of practical applied projects
│   │   │   ├── Sidebar.tsx     # Curriculum navigation (clean, no progress tracking)
│   │   │   └── Wave.tsx        # Decorative SVG wave curves
│   │   └── ui/
│   │       └── sheet.tsx       # Radix dialog-based responsive mobile navigation drawer
│   ├── content/                # Master educational content repository
│   │   ├── types.ts            # Typed interfaces for lessons, overviews, and projects
│   │   ├── index.ts            # Central content retrieval API
│   │   ├── modules/            # Curriculum modules 01 through 10
│   │   │   ├── module01.ts     # Introduction (8 topics)
│   │   │   ├── module02.ts     # Mathematical Foundations (19 topics)
│   │   │   ├── module03.ts     # Intuition (12 topics)
│   │   │   ├── module04.ts     # Step-by-Step Algorithm (10 topics)
│   │   │   ├── module05.ts     # Important Terminologies (17 topics)
│   │   │   ├── module06.ts     # Implementation (11 topics)
│   │   │   ├── module07.ts     # When to Use PCA (7 topics)
│   │   │   ├── module08.ts     # When NOT to Use PCA (6 topics)
│   │   │   ├── module10.ts     # References (4 topics)
│   │   │   └── moduleOverviews.ts # Overviews for all 10 modules
│   │   └── projects/           # 5 comprehensive practical projects
│   │       └── index.ts        # Iris, Breast Cancer, Customer Segmentation, Image Compression, ML Pipeline
│   ├── lib/
│   │   ├── curriculum.ts       # Master source of truth for course hierarchy
│   │   └── utils.ts            # Class merging utility (clsx + tailwind-merge)
│   ├── routes/                 # File-based routes (TanStack Router)
│   │   ├── __root.tsx          # Root layout route, HTML shell, and global metadata
│   │   ├── index.tsx           # Home landing page with curriculum roadmap
│   │   ├── learn/
│   │   │   └── $module/
│   │   │       ├── index.tsx   # Module overview page
│   │   │       └── $topic.tsx  # Dynamic topic lesson page
│   │   └── projects/
│   │       ├── index.tsx       # Projects catalog
│   │       └── $slug.tsx       # Project detail page
│   ├── test/                   # Vitest test suites
│   │   ├── app-routing.test.tsx# Route matching tests
│   │   ├── content-validation.test.tsx # Content verification tests
│   │   └── setup.ts            # Vitest DOM setup
│   ├── router.tsx              # TanStack Router instance factory
│   ├── routeTree.gen.ts        # Auto-generated route tree
│   ├── start.ts                # TanStack Start instance configuration
│   └── styles.css              # Design tokens (oklch), KaTeX math wrap, and global CSS
├── eslint.config.js            # ESLint 9 configuration
├── package.json                # Project dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler configuration (strict)
├── vite.config.ts              # Vite configuration (TanStack Start SSG, React, Tailwind)
└── vitest.config.ts            # Vitest configuration
```

---

## License

This project is licensed under the MIT License.
