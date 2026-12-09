import type { BusinessMcq, UnitSeed } from './business/types';
import { businessUnit1 } from './business/unit1';
import { businessUnit2 } from './business/unit2';
import { businessUnit3 } from './business/unit3';
import { businessUnit4 } from './business/unit4';
import { businessUnit5 } from './business/unit5';
import { businessUnit6 } from './business/unit6';

export type { BusinessMcq } from './business/types';

// Cambridge IGCSE Business Studies (0450) — six units, thirty-one chapters.
// Content lives in ./business/unitN.ts so each file stays small and maintainable.
export const businessUnits: UnitSeed[] = [
  businessUnit1,
  businessUnit2,
  businessUnit3,
  businessUnit4,
  businessUnit5,
  businessUnit6,
];

// Flat question list, grouped by unit, ready for the curriculum builder.
export const businessQuestionBank: BusinessMcq[] = businessUnits.flatMap((unit) =>
  unit.chapters.flatMap((chapter) => chapter.mcqs.map((m) => ({ ...m, topic: unit.title })))
);

export type BusinessSubtopicDef = {
  title: string;
  questions: number[];
  notes: string[];
};

// Chapter-level subtopics with question indices computed from the unit order,
// so the bank can grow without hand-maintaining index lists.
export const businessSubtopics: Record<string, BusinessSubtopicDef[]> = businessUnits.reduce(
  (acc, unit) => {
    let offset = 0;
    acc[unit.title] = unit.chapters.map((chapter) => {
      const def: BusinessSubtopicDef = {
        title: `Ch ${chapter.number}: ${chapter.title}`,
        questions: chapter.mcqs.map((_, i) => offset + i),
        notes: chapter.notes,
      };
      offset += chapter.mcqs.length;
      return def;
    });
    return acc;
  },
  {} as Record<string, BusinessSubtopicDef[]>
);

export function getBusinessChapterCount(): number {
  return businessUnits.reduce((n, u) => n + u.chapters.length, 0);
}

export function getBusinessQuestionCount(): number {
  return businessQuestionBank.length;
}

// Teaching lessons for every unit, consumed by the lesson renderer so the Notes
// tab teaches concept, method, worked example and common mistake rather than
// listing bullet points.
export type BusinessDeepLesson = {
  code: string;
  topic: string;
  objectives: string[];
  blocks: {
    subtopic: string;
    concept: string;
    steps: string[];
    example: string;
    mistake: string;
  }[];
  examTip: string;
};

export const businessDeepLessons: BusinessDeepLesson[] = businessUnits.map((unit) => ({
  code: 'business',
  topic: unit.title,
  objectives: unit.objectives,
  examTip: unit.examTip,
  blocks: unit.chapters.map((chapter) => ({
    subtopic: `Ch ${chapter.number}: ${chapter.title}`,
    concept: chapter.teach.concept,
    steps: chapter.teach.steps,
    example: chapter.teach.example,
    mistake: chapter.teach.mistake,
  })),
}));

// Unit-level lesson overview, consumed by the curriculum builder. Each section
// heading matches a unit title so topics and subtopics line up exactly.
export const businessLesson = {
  code: 'business',
  title: 'Business Studies (0450)',
  intro:
    'Cambridge IGCSE Business Studies is built around four assessment objectives and six units. Knowledge and application secure the early marks; analysis and evaluation earn the higher ones. Every chapter below has focused teaching notes, a knowledge check and exam-style questions at 2, 4, 6, 8 and 12 marks.',
  sections: businessUnits.map((unit) => ({
    heading: unit.title,
    points: unit.chapters.slice(0, 3).map(
      (chapter) => `Ch ${chapter.number} ${chapter.title}: ${chapter.notes[0]}`
    ),
  })),
};