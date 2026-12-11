import type { ExamQuestion } from './examQuestions';
import type { Lesson } from './lessons';
import type { MathMcq, MathSectionSeed } from './math/types';
import { mathSection1 } from './math/unit1';
import { mathSection2 } from './math/unit2';
import { mathSection3 } from './math/unit3';
import { mathSection4 } from './math/unit4';
import { mathSection5 } from './math/unit5';
import { mathSection6 } from './math/unit6';
import { mathSection7 } from './math/unit7';
import { mathSection8 } from './math/unit8';
import { buildNumberDrills } from './math/drills/numbers';
import { buildCoreDrills } from './math/drills/core';

// Edexcel GCSE Mathematics — eight strands, each broken into its topics.
// Practice sets are merged in per subtopic so a quiz only ever asks about the
// topic it belongs to, and every subtopic carries a full 15-question deck.
const withDrills = (section: MathSectionSeed): MathSectionSeed => ({
  ...section,
  subtopics: section.subtopics.map((subtopic) => ({
    ...subtopic,
    mcqs: [
      ...subtopic.mcqs,
      ...(section.title === 'Numbers'
        ? buildNumberDrills(subtopic.title, subtopic.level)
        : buildCoreDrills(subtopic.title, subtopic.level, section.title)),
    ],
  })),
});

// Edexcel GCSE Mathematics — eight strands, each broken into its topics.
// Content lives in ./math/unitN.ts so each file stays small and maintainable.
export const mathSections: MathSectionSeed[] = [
  mathSection1,
  mathSection2,
  mathSection3,
  mathSection4,
  mathSection5,
  mathSection6,
  mathSection7,
  mathSection8,
].map(withDrills);

// Flat question list, grouped by strand, ready for the curriculum builder.
export type MathQuestion = MathMcq & { topic: string };

export const mathQuestionBank: MathQuestion[] = mathSections.flatMap((section) =>
  section.subtopics.flatMap((subtopic) =>
    subtopic.mcqs.map((m): MathQuestion => ({ ...m, topic: section.title }))
  )
);

export type MathSubtopicDef = {
  title: string;
  questions: number[];
  notes: string[];
  level: string;
};

// Subtopic definitions with question indices computed from the strand order,
// so the question bank can grow without hand-maintaining index lists.
export const mathSubtopics: Record<string, MathSubtopicDef[]> = mathSections.reduce(
  (acc, section) => {
    let offset = 0;
    acc[section.title] = section.subtopics.map((subtopic) => {
      const def: MathSubtopicDef = {
        title: subtopic.title,
        questions: subtopic.mcqs.map((_, i) => offset + i),
        notes: subtopic.notes,
        level: subtopic.level,
      };
      offset += subtopic.mcqs.length;
      return def;
    });
    return acc;
  },
  {} as Record<string, MathSubtopicDef[]>
);

// Strand-level lesson overview, consumed by the curriculum builder.
export const mathLesson: Lesson = {
  code: 'math',
  title: 'Mathematics (Edexcel GCSE)',
  intro:
    'Edexcel GCSE Mathematics is organised into eight strands: Numbers, Algebra, Graphs, Ratio, Geometry, Trigonometry, Probability and Statistics. Each strand below breaks into its individual topics with a grade band, so you can start at the level that matches your target tier, teach yourself the method, then check it with a full 15-question quiz.',
  sections: mathSections.map((section) => ({
    heading: section.title,
    points: [
      section.overview,
      ...section.subtopics.slice(0, 2).map((s) => `${s.title}: ${s.notes[0]}`),
    ],
  })),
};

// One exam-style question per strand, ordered to match the topic order.
export const mathSectionExams: ExamQuestion[] = [
  {
    question:
      'A length is measured as 9 cm correct to the nearest centimetre. (a) Write down the lower bound. (b) Write down the upper bound. (c) A box weighs 120 g correct to 2 significant figures \u2014 write down the upper bound of the weight.',
    marks: 4,
    scheme: [
      'Lower bound = 9 \u2212 0.5 = 8.5 cm.',
      'Upper bound = 9 + 0.5 = 9.5 cm.',
      '120 g to 2 s.f. uses a rounding unit of 10 g, so half is 5 g.',
      'Upper bound = 125 g.',
    ],
  },
  {
    question:
      'Solve the simultaneous equations 3x + 5y = 8 and 4x + y = \u22123.5. Show clear algebraic working, then state the coordinates where the two lines cross.',
    marks: 4,
    scheme: [
      'Rearranges one equation to make y (or x) the subject.',
      'Substitutes to form a single equation in one variable.',
      'Obtains x = \u22121.5.',
      'Obtains y = 2.5, so the lines cross at (\u22121.5, 2.5).',
    ],
  },
  {
    question:
      'The curve y = x\u00b2 + 2x + 3 has a minimum point. (a) Complete the square to write it in the form (x + p)\u00b2 + q. (b) Write down the coordinates of the minimum point and the equation of the line of symmetry.',
    marks: 4,
    scheme: [
      'Completes the square: (x + 1)\u00b2 + 2.',
      'Identifies p = 1 and q = 2.',
      'Minimum point is (\u22121, 2).',
      'Line of symmetry is x = \u22121.',
    ],
  },
  {
    question:
      'Pau, Sam and Tia share \u00a3240 in the ratio 3 : 4 : 5. Sam and Tia each give \u00a310 of their share to Pau. Work out the new ratio of their amounts in its simplest form.',
    marks: 4,
    scheme: [
      'One part = 240 \u00f7 12 = \u00a320, so Pau \u00a360, Sam \u00a380, Tia \u00a3100.',
      'After the transfer: Pau \u00a380, Sam \u00a370, Tia \u00a390.',
      'New ratio 80 : 70 : 90.',
      'Simplified to 8 : 7 : 9.',
    ],
  },
  {
    question:
      'A sector of a circle has radius 16 cm and angle 140\u00b0. Calculate the area of the sector, correct to 3 significant figures, and the length of its arc.',
    marks: 4,
    scheme: [
      'Uses area = (140/360) \u00d7 \u03c0 \u00d7 16\u00b2.',
      'Area = 313 cm\u00b2 (3 s.f.).',
      'Uses arc length = (140/360) \u00d7 2 \u00d7 \u03c0 \u00d7 16.',
      'Arc length = 39.1 cm (3 s.f.).',
    ],
  },
  {
    question:
      'In triangle ABC, AB = 7 cm, AC = 9 cm and angle BAC = 40\u00b0. (a) Calculate BC correct to 3 significant figures. (b) Calculate the area of the triangle.',
    marks: 5,
    scheme: [
      'Uses the cosine rule: BC\u00b2 = 7\u00b2 + 9\u00b2 \u2212 2(7)(9)cos 40\u00b0.',
      'BC\u00b2 \u2248 33.5, so BC \u2248 5.79 cm (3 s.f.).',
      'Uses area = \u00bd \u00d7 7 \u00d7 9 \u00d7 sin 40\u00b0.',
      'Area \u2248 20.2 cm\u00b2.',
      'Correct rounding and units throughout.',
    ],
  },
  {
    question:
      'A bag contains 5 red, 3 blue and 2 green counters. Two counters are taken at random without replacement. Find the probability that both counters are red.',
    marks: 4,
    scheme: [
      'Probability the first is red = 5/10.',
      'Recognises the second draw is without replacement: 4/9.',
      'Multiplies: 5/10 \u00d7 4/9.',
      'Final answer = 2/9.',
    ],
  },
  {
    question:
      'The table shows the time taken by 40 students to travel to school: 0 < t \u2264 10 (6 students), 10 < t \u2264 20 (14), 20 < t \u2264 30 (12), 30 < t \u2264 40 (8). Estimate the mean journey time and state why this is only an estimate.',
    marks: 4,
    scheme: [
      'Uses midpoints 5, 15, 25, 35.',
      'Totals: 30 + 210 + 300 + 280 = 820.',
      'Estimated mean = 820 \u00f7 40 = 20.5 minutes.',
      'Explains that midpoints stand in for all values in each class, so the mean is approximate.',
    ],
  },
];

export function getMathSubtopicCount(): number {
  return mathSections.reduce((n, s) => n + s.subtopics.length, 0);
}

export function getMathQuestionCount(): number {
  return mathQuestionBank.length;
}