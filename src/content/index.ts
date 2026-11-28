import type { LessonContent, ModuleOverview, ProjectContent } from "./types";
import { module01Lessons } from "./modules/module01";
import { module02Lessons } from "./modules/module02";
import { module03Lessons } from "./modules/module03";
import { module04Lessons } from "./modules/module04";
import { module05Lessons } from "./modules/module05";
import { module06Lessons } from "./modules/module06";
import { module07Lessons } from "./modules/module07";
import { module08Lessons } from "./modules/module08";
import { module10Lessons } from "./modules/module10";
import { moduleOverviews } from "./modules/moduleOverviews";
import { projectsContent } from "./projects";

const lessonModules: Record<string, Record<string, LessonContent>> = {
  introduction: module01Lessons,
  "mathematical-foundations": module02Lessons,
  intuition: module03Lessons,
  algorithm: module04Lessons,
  terminology: module05Lessons,
  implementation: module06Lessons,
  "when-to-use": module07Lessons,
  "when-not-to-use": module08Lessons,
  references: module10Lessons,
};

export function getLessonContent(moduleSlug: string, topicSlug: string): LessonContent | undefined {
  return lessonModules[moduleSlug]?.[topicSlug];
}

export function getModuleOverview(moduleSlug: string): ModuleOverview | undefined {
  return moduleOverviews[moduleSlug];
}

export function getProjectContent(slug: string): ProjectContent | undefined {
  return projectsContent[slug];
}

export * from "./types";
