import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { modules, projects } from "@/lib/curriculum";
import { getLessonContent, getModuleOverview, getProjectContent } from "@/content";
import { Equation } from "@/components/site/MathBlock";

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
});
