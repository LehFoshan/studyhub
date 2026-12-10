export type MathMcq = {
  q: string;
  options: string[];
  answer: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  explanation?: string;
};

export type MathSubtopic = {
  title: string;
  // Edexcel grade band shown on the subtopic pill, e.g. "Level 4-5".
  level: string;
  notes: string[];
  mcqs: MathMcq[];
};

export type MathSectionSeed = {
  section: number;
  title: string;
  overview: string;
  objectives: string[];
  examTip: string;
  subtopics: MathSubtopic[];
};