export type ScienceFact = { term: string; definition: string };

export type ScienceMcq = {
  q: string;
  options: string[];
  answer: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  explanation?: string;
};

export type ScienceChapter = {
  number: number;
  title: string;
  notes: string[];
  facts: ScienceFact[];
  mcqs: ScienceMcq[];
};

export type ScienceUnit = {
  title: string;
  overview: string;
  objectives: string[];
  examTip: string;
  chapters: ScienceChapter[];
};

export type ScienceMcqSeed = (ch: ScienceChapter) => ScienceMcq[];