// Shared content types for the Chinese (Mandarin) curriculum.
// Each topic is built from subtopics, and each subtopic carries its own
// practice questions. This keeps every quiz genuinely on-topic.

export type MandarinMcq = {
  q: string;
  options: string[];
  answer: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  explanation?: string;
};

export type MandarinSubtopicSeed = {
  title: string;
  // Exam tips and skill-analysis notes shown on the subtopic's Notes tab.
  notes: string[];
  level?: string;
  questions: MandarinMcq[];
};

export type MandarinExam = {
  question: string;
  marks: number;
  scheme: string[];
};

export type MandarinTopicSeed = {
  title: string;
  overview: string;
  subtopics: MandarinSubtopicSeed[];
  exam: MandarinExam;
};