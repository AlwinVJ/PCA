# PCA Learning Platform

An interactive educational web platform dedicated to teaching Principal Component Analysis (PCA) — from foundational linear algebra (vectors, matrices, covariance, eigenvalues, and eigenvectors) to geometric intuition, the step-by-step mathematical algorithm, Python implementations (from scratch with NumPy and via Scikit-Learn), and applied machine learning projects.

---

## Technology Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (Full-stack React with file-based routing via TanStack Router)
- **UI Library**: [React 19](https://react.dev) (`react` & `react-dom` 19.x)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) with `@tailwindcss/vite` and `tw-animate-css`
- **Math Typesetting**: [KaTeX](https://katex.org) (Server-rendered via `renderToString` with mobile-responsive line-wrapping)
- **Syntax Highlighting**: [prism-react-renderer](https://github.com/FormidableLabs/prism-react-renderer) with custom CSS token themes and copy functionality
- **Icons**: [Lucide React](https://lucide.dev)
- **UI Primitives**: [Radix UI Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) (powers the responsive navigation drawer in `sheet.tsx`)
- **Build Engine**: [Vite 8](https://vite.dev) with native `tsconfigPaths` resolution
- **Server Engine**: [Nitro](https://nitro.unjs.io) (powers server-side rendering builds)
- **Testing**: [Vitest](https://vitest.dev), [Testing Library](https://testing-library.com), and [JSDOM](https://github.com/jsdom/jsdom)
- **Code Quality**: [TypeScript](https://www.typescriptlang.org) (strict mode, no unused locals/params), [ESLint](https://eslint.org) flat config, and [Prettier](https://prettier.io)

---

## Project Structure

```text
├── public/                     # Static assets served at root (favicon.svg, robots.txt)
├── src/
│   ├── components/
│   │   ├── site/               # Site-level UI components
│   │   │   ├── AppShell.tsx    # Responsive application shell (desktop sidebar + mobile drawer)
│   │   │   ├── CodeBlock.tsx   # Syntax-highlighted code block with line numbers & copy button
│   │   │   ├── Footer.tsx      # Site footer with curriculum links and formulas
│   │   │   ├── LessonTemplate.tsx # Universal template for topic lessons (breadcrumbs, math, code)
│   │   │   ├── Logo.tsx        # Vector PCA logo mark
│   │   │   ├── MathBlock.tsx   # KaTeX equation block and inline math renderer
│   │   │   ├── PcaIllustration.tsx # Geometric 2D PCA point cloud SVG with PC1/PC2 vectors
│   │   │   ├── ProjectList.tsx # List of practical applied projects
│   │   │   ├── Sidebar.tsx     # Collapsible hierarchical curriculum navigation
│   │   │   └── Wave.tsx        # Organic divider SVG curves
│   │   └── ui/                 # Reusable primitive UI components
│   │       └── sheet.tsx       # Accessible slide-over drawer for mobile navigation
│   ├── lib/
│   │   ├── curriculum.ts       # Central source of truth for course modules, topics & projects
│   │   ├── error-capture.ts    # Server-side error capturing and cause chain preservation
│   │   ├── error-page.ts       # Standalone fallback 500 error page template
│   │   └── utils.ts            # Class merging utility (clsx + tailwind-merge)
│   ├── routes/                 # File-based routes (TanStack Router)
│   │   ├── __root.tsx          # Root layout route, HTML shell, and global metadata
│   │   ├── index.tsx           # Platform landing page (hero, roadmap, concepts, projects)
│   │   ├── learn/
│   │   │   └── $module/
│   │   │       ├── index.tsx   # Module overview page listing all module topics
│   │   │       └── $topic.tsx  # Dynamic topic lesson page rendering LessonTemplate
│   │   └── projects/
│   │       ├── index.tsx       # Applied projects directory
│   │       └── $slug.tsx       # Individual project brief page
│   ├── test/                   # Test configuration and suites
│   │   ├── app-routing.test.tsx# Routing and route matching tests
│   │   └── setup.ts            # Jest-DOM matchers setup for Vitest
│   ├── router.tsx              # QueryClient and TanStack Router instance factory
│   ├── routeTree.gen.ts        # Auto-generated route tree (do not edit manually)
│   ├── server.ts               # SSR entry point and catastrophic error handler
│   ├── start.ts                # TanStack Start instance configuration & middleware
│   └── styles.css              # Tailwind v4 theme, design tokens (oklch), and base styles
├── components.json             # Shadcn UI configuration file
├── eslint.config.js            # ESLint 9 flat configuration
├── package.json                # Project dependencies and npm scripts
├── tsconfig.json               # TypeScript compiler options (strict, ES2022, bundler)
├── vite.config.ts              # Vite configuration (TanStack Start, React, Tailwind, Nitro)
└── vitest.config.ts            # Vitest unit test configuration
```

---

## Getting Started

### Prerequisites

- **Node.js**: `v20.0.0` or higher (tested on `v22.17.1`)
- **Package Manager**: `npm` `v10.0.0` or higher

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

---

## Development Workflow

### Start Development Server

Run Vite in development mode:

```bash
npm run dev
```

The server will start locally (default: `http://localhost:5173/`).

### Type Checking

Verify all TypeScript types:

```bash
npm run typecheck
```

### Linting & Formatting

Check code quality with ESLint:

```bash
npm run lint
```

Format the codebase with Prettier:

```bash
npm run format
```

### Running Tests

Execute test suites with Vitest:

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch
```

---

## Production Build

Compile and bundle the application for production:

```bash
npm run build
```

This creates:

- Client-side bundles in `.output/public/`
- Server-side rendering bundle in `.output/server/`

To preview the production build locally:

```bash
npm run preview
```

---

## Architecture and Guidelines

### 1. Curriculum as Single Source of Truth

The entire course outline (modules, topics, slugs, reading order, and practical projects) lives solely in [`src/lib/curriculum.ts`](file:///d:/Projects/Learning%20Labs/PCA/src/lib/curriculum.ts). The navigation sidebar, module landing pages, lesson routes, and previous/next pagers all derive dynamically from this file. New topics or modules should be declared here without needing manual navigation edits.

### 2. Consistency via Universal Templates

All educational lessons are rendered uniformly through [`src/components/site/LessonTemplate.tsx`](file:///d:/Projects/Learning%20Labs/PCA/src/components/site/LessonTemplate.tsx) mounted at `/learn/$module/$topic`. Applied projects are structured via [`src/routes/projects/$slug.tsx`](file:///d:/Projects/Learning%20Labs/PCA/src/routes/projects/$slug.tsx).

### 3. Responsive Typography and Math

Mathematical expressions are rendered using KaTeX. To ensure responsive behavior on smaller devices without horizontal scrollbars, mathematical expressions are wrapped within `.math-wrap` containers configured to wrap formulas.

### 4. Design System Tokens

The design system uses modern `oklch` color tokens declared in [`src/styles.css`](file:///d:/Projects/Learning%20Labs/PCA/src/styles.css):

- `deep` (`oklch(0.27 0.05 200)`): Deep teal background for headers, code figures, and roadmap.
- `primary` (`oklch(0.38 0.07 201)`): Brand teal.
- `interactive` (`oklch(0.65 0.11 203)`): Vibrant cyan for active links, buttons, and highlights.
- `highlight` (`oklch(0.47 0.11 38)`): Terracotta for badges, eyebrows, and secondary vectors.
- `pale` (`oklch(0.88 0.04 212)`): Soft cyan-pale for accents and badges.

### 5. Dependency Management

- Keep dependencies minimal. Only install packages that are actively required by the project.
- Additional Shadcn UI primitives can be added on demand using `npx shadcn add <component>`.
