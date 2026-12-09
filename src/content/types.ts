export interface EquationWhereItem {
  symbol: string;
  description: string;
}

export interface LessonEquation {
  label?: string;
  tex: string;
  caption?: string;
  where?: EquationWhereItem[];
}

export interface LessonCode {
  filename?: string;
  language?: string;
  code: string;
}

export interface LessonCallout {
  type?: "note" | "warning" | "tip" | "misconception";
  title: string;
  text: string;
}

export interface LessonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LessonSection {
  title: string;
  paragraphs: string[];
  equations?: LessonEquation[];
  tables?: LessonTable[];
  code?: LessonCode;
  callout?: LessonCallout;
}

export interface LessonContent {
  slug: string;
  title: string;
  introduction: string;
  objectives: string[];
  sections: LessonSection[];
  takeaways: string[];
}

export interface ProjectContent {
  slug: string;
  title: string;
  tag: string;
  level: string;
  problemStatement: string[];
  dataset: {
    description: string;
    features: { name: string; type: string; description: string }[];
    samples: number;
    dimensions: string;
  };
  objectives: string[];
  mathematicalConcepts: {
    name: string;
    description: string;
    formula?: string;
  }[];
  implementation: {
    filename: string;
    code: string;
    explanation: string;
  };
  results: {
    metrics: { label: string; value: string }[];
    visualizationsDescription: string;
    insights: string[];
  };
  takeaways: string[];
}

export interface ModuleOverview {
  slug: string;
  num: string;
  title: string;
  summary: string;
  detailedOverview: string[];
  prerequisites: string[];
  whatYouWillLearn: string[];
}
