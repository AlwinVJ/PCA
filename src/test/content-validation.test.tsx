import { describe, expect, it } from "vitest";
import { modules, projects } from "@/lib/curriculum";
import { getLessonContent, getModuleOverview, getProjectContent } from "@/content";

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
});
