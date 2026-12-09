// Shared types for the Cambridge IGCSE Business Studies (0450) syllabus map.

export type BusinessMcq = {
  topic: string;
  q: string;
  options: string[];
  answer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
};

export type ChapterTeach = {
  concept: string;
  steps: string[];
  example: string;
  mistake: string;
};

export type ChapterSeed = {
  number: number;
  title: string;
  notes: string[];
  teach: ChapterTeach;
  mcqs: {
    q: string;
    options: string[];
    answer: number;
    difficulty: 'easy' | 'medium' | 'hard';
    explanation: string;
  }[];
};

export type UnitSeed = {
  unit: number;
  title: string;
  overview: string;
  objectives: string[];
  examTip: string;
  chapters: ChapterSeed[];
};