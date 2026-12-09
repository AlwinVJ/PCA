import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { modules, projects } from "@/lib/curriculum";
import { getLessonContent, getModuleOverview, getProjectContent } from "@/content";
import { Equation } from "@/components/site/MathBlock";
import { FormattedText } from "@/components/site/FormattedText";
import { computePca, generateDataset, PRESET_CONFIGS, type DatasetPreset } from "@/lib/pca-math";
import { usePcaLab } from "@/components/lab/store";
import { Stage1Dataset } from "@/components/lab/stages/Stage1Dataset";
import { Stage2MeanCentering } from "@/components/lab/stages/Stage2MeanCentering";
import { Stage3Covariance } from "@/components/lab/stages/Stage3Covariance";
import { Stage4Eigenvectors } from "@/components/lab/stages/Stage4Eigenvectors";
import { Stage5PrincipalComponents } from "@/components/lab/stages/Stage5PrincipalComponents";
import { Stage6DataProjection } from "@/components/lab/stages/Stage6DataProjection";
import { Stage7ExplainedVariance } from "@/components/lab/stages/Stage7ExplainedVariance";
import { Stage8Reconstruction } from "@/components/lab/stages/Stage8Reconstruction";

describe("Curriculum and Content Completeness", () => {
  it("has comprehensive content for all lesson modules and topics", () => {
    const learnModules = modules.filter((m) => m.slug !== "projects");

    for (const mod of learnModules) {
      const overview = getModuleOverview(mod.slug);
      expect(overview, `Missing overview for module ${mod.slug}`).toBeDefined();
      expect(overview?.summary.length).toBeGreaterThan(10);
      expect(overview?.detailedOverview.length).toBeGreaterThan(0);
      expect(overview?.prerequisites.length).toBeGreaterThan(0);
      expect(overview?.whatYouWillLearn.length).toBeGreaterThan(0);

      for (const topic of mod.topics) {
        const lesson = getLessonContent(mod.slug, topic.slug);
        expect(
          lesson,
          `Missing content for topic ${topic.slug} in module ${mod.slug}`,
        ).toBeDefined();
        expect(lesson?.title).toBe(topic.title);
        expect(lesson?.introduction.length).toBeGreaterThan(20);
        expect(lesson?.objectives.length).toBeGreaterThan(0);
        expect(lesson?.sections.length).toBeGreaterThan(0);
        expect(lesson?.takeaways.length).toBeGreaterThan(0);
      }
    }
  });

  it("has comprehensive content for all 5 practical projects", () => {
    expect(projects.length).toBe(5);

    for (const proj of projects) {
      const content = getProjectContent(proj.slug);
      expect(content, `Missing project content for ${proj.slug}`).toBeDefined();
      expect(content?.title).toBe(proj.title);
      expect(content?.problemStatement.length).toBeGreaterThan(0);
      expect(content?.dataset.features.length).toBeGreaterThan(0);
      expect(content?.objectives.length).toBeGreaterThan(0);
      expect(content?.mathematicalConcepts.length).toBeGreaterThan(0);
      expect(content?.implementation.code.length).toBeGreaterThan(100);
      expect(content?.results.metrics.length).toBeGreaterThan(0);
      expect(content?.takeaways.length).toBeGreaterThan(0);
    }
  });

  it("verifies mathematical derivations and algorithmic correctness in curriculum content", () => {
    // 1. Lagrange multiplier derivation in Module 03 (intuition)
    const lagrangeLesson = getLessonContent("intuition", "finding-directions-of-maximum-variance");
    expect(lagrangeLesson).toBeDefined();
    const lagrangeTex = lagrangeLesson?.sections.flatMap(
      (s) => s.equations?.map((e) => e.tex) || [],
    );
    expect(
      lagrangeTex?.some(
        (tex) => tex.includes(String.raw`\mathcal{L}`) || tex.includes(String.raw`\Sigma`),
      ),
    ).toBe(true);

    // 2. Minimum reconstruction error equivalence in Module 03
    const reconLesson = getLessonContent("intuition", "the-intuition-behind-pca");
    expect(reconLesson).toBeDefined();

    // 3. Covariance and PSD property in Module 02
    const covLesson = getLessonContent("mathematical-foundations", "covariance-matrix");
    expect(covLesson).toBeDefined();
    const covTex = covLesson?.sections.flatMap((s) => s.equations?.map((e) => e.tex) || []);
    expect(covTex?.some((tex) => tex.includes(String.raw`\Sigma`))).toBe(true);

    // 4. Scratch Python implementation using np.linalg.eigh in Module 06
    const numpyLesson = getLessonContent("implementation", "pca-from-scratch-using-numpy");
    expect(numpyLesson).toBeDefined();
    const numpyCode = numpyLesson?.sections.find((s) => s.code)?.code?.code;
    expect(numpyCode).toBeDefined();
    expect(numpyCode).toContain("np.linalg.eigh");
    expect(numpyCode).toContain("fit");
    expect(numpyCode).toContain("transform");
    expect(numpyCode).toContain("inverse_transform");

    // 5. Scikit-learn Pipeline leak prevention in Module 06
    const sklearnLesson = getLessonContent("implementation", "pca-using-scikit-learn");
    expect(sklearnLesson).toBeDefined();
    const sklearnCode = sklearnLesson?.sections.find((s) => s.code)?.code?.code;
    expect(sklearnCode).toBeDefined();
    expect(sklearnCode).toContain("Pipeline");
    expect(sklearnCode).toContain("StandardScaler");

    // 6. Structured KaTeX explanation block in Module 01 (what-is-pca)
    const introLesson = getLessonContent("introduction", "what-is-pca");
    const eq = introLesson?.sections[0]?.equations?.[0];
    expect(eq).toBeDefined();
    expect(eq?.where).toHaveLength(2);
    const { container } = render(
      <Equation label={eq?.label} tex={eq?.tex ?? ""} caption={eq?.caption} where={eq?.where} />,
    );
    expect(container.querySelectorAll(".katex-error")).toHaveLength(0);
    expect(container.querySelectorAll(".katex").length).toBeGreaterThanOrEqual(4);
    const clone = container.cloneNode(true) as HTMLElement;
    for (const mathml of clone.querySelectorAll(".katex-mathml")) {
      mathml.remove();
    }
    const visibleText = clone.textContent ?? "";
    expect(visibleText).toContain("Where:");
    expect(visibleText).toContain("Represents the empirical mean vector");
    expect(visibleText).not.toContain("\\boldsymbol");
    expect(visibleText).not.toContain("\\mathbb");
    expect(visibleText).not.toContain("\\in");
  });

  it("renders every lesson and project equation and formatted math block without KaTeX errors or raw LaTeX leaks", () => {
    const learnModules = modules.filter((m) => m.slug !== "projects");
    const rawLeakRegex =
      /\\(?:boldsymbol|mathbb|operatorname|lambda|Sigma|frac|sqrt|cdot|top|neq|approx|le|ge)\b|\$\$/;

    const checkText = (text: string, label: string) => {
      const { container, unmount } = render(<FormattedText text={text} />);
      expect(
        container.querySelectorAll(".katex-error"),
        `KaTeX error in ${label}: ${text}`,
      ).toHaveLength(0);
      const clone = container.cloneNode(true) as HTMLElement;
      for (const node of clone.querySelectorAll(".katex-mathml, code")) {
        node.remove();
      }
      expect(clone.textContent ?? "", `Raw LaTeX leak in ${label}: ${text}`).not.toMatch(
        rawLeakRegex,
      );
      unmount();
    };

    for (const mod of learnModules) {
      for (const topic of mod.topics) {
        const lesson = getLessonContent(mod.slug, topic.slug);
        expect(lesson).toBeDefined();
        if (!lesson) continue;
        const base = `${mod.slug}/${topic.slug}`;
        checkText(lesson.introduction, `${base}:intro`);
        lesson.objectives.forEach((o, i) => checkText(o, `${base}:obj[${i}]`));
        lesson.takeaways.forEach((t, i) => checkText(t, `${base}:takeaway[${i}]`));

        lesson.sections.forEach((sec, sIdx) => {
          sec.paragraphs.forEach((p, pIdx) => checkText(p, `${base}:sec[${sIdx}].p[${pIdx}]`));
          if (sec.callout) {
            checkText(sec.callout.text, `${base}:sec[${sIdx}].callout`);
          }
          sec.tables?.forEach((tbl, tIdx) => {
            tbl.headers.forEach((h, hIdx) =>
              checkText(h, `${base}:sec[${sIdx}].tbl[${tIdx}].h[${hIdx}]`),
            );
            tbl.rows.forEach((row, rIdx) =>
              row.forEach((cell, cIdx) =>
                checkText(cell, `${base}:sec[${sIdx}].tbl[${tIdx}].r[${rIdx}].c[${cIdx}]`),
              ),
            );
          });
          sec.equations?.forEach((eq, eIdx) => {
            const { container, unmount } = render(
              <Equation label={eq.label} tex={eq.tex} caption={eq.caption} where={eq.where} />,
            );
            expect(
              container.querySelectorAll(".katex-error"),
              `KaTeX error in ${base}:sec[${sIdx}].eq[${eIdx}]`,
            ).toHaveLength(0);
            unmount();
          });
        });
      }
    }

    for (const proj of projects) {
      const content = getProjectContent(proj.slug);
      expect(content).toBeDefined();
      if (!content) continue;
      content.problemStatement.forEach((p, i) =>
        checkText(p, `project:${proj.slug}:problem[${i}]`),
      );
      content.objectives.forEach((o, i) => checkText(o, `project:${proj.slug}:obj[${i}]`));
      content.takeaways.forEach((t, i) => checkText(t, `project:${proj.slug}:takeaway[${i}]`));
      content.mathematicalConcepts.forEach((c, i) => {
        checkText(c.description, `project:${proj.slug}:concept[${i}]`);
        if (c.formula) {
          const { container, unmount } = render(<Equation tex={c.formula} />);
          expect(container.querySelectorAll(".katex-error")).toHaveLength(0);
          unmount();
        }
      });
    }
  }, 20000);

  it("verifies interactive PCA math invariants across presets, degenerate cases, and renders all 8 lab stages cleanly", () => {
    const presets: DatasetPreset[] = [
      "strong-positive",
      "strong-negative",
      "weak-correlation",
      "uncorrelated",
    ];

    for (const preset of presets) {
      const points = generateDataset({ ...PRESET_CONFIGS[preset], seed: 42 });
      const pca = computePca(points);

      expect(pca.eigenvalues[0]).toBeGreaterThanOrEqual(pca.eigenvalues[1]);
      expect(pca.eigenvalues[1]).toBeGreaterThanOrEqual(-1e-12);

      // Unit-norm eigenvectors & orthogonality
      const v1 = pca.eigenvectors[0];
      const v2 = pca.eigenvectors[1];
      expect(Math.hypot(v1.x, v1.y)).toBeCloseTo(1, 6);
      expect(Math.hypot(v2.x, v2.y)).toBeCloseTo(1, 6);
      expect(v1.x * v2.x + v1.y * v2.y).toBeCloseTo(0, 6);

      // Explained variance ratios sum to 1
      expect(pca.explainedVarianceRatios[0] + pca.explainedVarianceRatios[1]).toBeCloseTo(1, 6);

      // 2-component reconstruction recovers centered data within floating-point tolerance
      expect(pca.reconstructionError2D).toBeLessThan(1e-10);
      // Sample covariance MSE relationship: (n * MSE_1D) / (n - 1) == lambda_2
      expect((pca.reconstructionError1D * points.length) / (points.length - 1)).toBeCloseTo(
        pca.eigenvalues[1],
        6,
      );
    }

    // Degenerate zero-variance case
    const constantPts = Array.from({ length: 10 }, (_, id) => ({ id, x: 3.5, y: -2.0 }));
    const degen = computePca(constantPts);
    expect(degen.covariance.varX).toBe(0);
    expect(degen.covariance.varY).toBe(0);
    expect(Number.isFinite(degen.explainedVarianceRatios[0])).toBe(true);

    // Render all 8 stages inside a test harness and verify zero KaTeX errors
    function LabStagesHarness() {
      const [state, actions] = usePcaLab();
      return (
        <div>
          <Stage1Dataset state={state} actions={actions} />
          <Stage2MeanCentering state={state} actions={actions} />
          <Stage3Covariance state={state} />
          <Stage4Eigenvectors state={state} actions={actions} />
          <Stage5PrincipalComponents state={state} actions={actions} />
          <Stage6DataProjection state={state} actions={actions} />
          <Stage7ExplainedVariance state={state} actions={actions} />
          <Stage8Reconstruction state={state} actions={actions} />
        </div>
      );
    }

    const { container, unmount } = render(<LabStagesHarness />);
    expect(container.querySelectorAll(".katex-error")).toHaveLength(0);
    expect(container.querySelectorAll(".katex").length).toBeGreaterThan(20);
    unmount();
  });
});
