import type { Question } from '../questions';
import type { Lesson } from '../lessons';
import type { ExamQuestion } from '../examQuestions';
import type { MandarinSubtopicSeed, MandarinTopicSeed } from './types';
import { writingTopic } from './writing';
import { readingTopic } from './reading';
import { listeningTopic } from './listening';
import { speakingTopic } from './speaking';
import { pinyinTopic } from './pinyin';

// Chinese (Mandarin) curriculum — five topics, each broken into focused
// subtopics. Reading in particular is split into separate micro-skills plus
// full passage exercises so skimming, scanning, inference and speed can be
// trained individually.
export const mandarinTopics: MandarinTopicSeed[] = [
  writingTopic,
  readingTopic,
  listeningTopic,
  speakingTopic,
  pinyinTopic,
];

// Flatten into the shared question shape, tagging each question with its topic.
export const mandarinQuestionBank: Question[] = mandarinTopics.flatMap((topic) =>
  topic.subtopics.flatMap((subtopic) =>
    subtopic.questions.map((question) => ({ ...question, topic: topic.title }))
  )
);

export type MandarinSubtopicDef = {
  title: string;
  questions: number[];
  notes: string[];
  level?: string;
};

// Subtopic definitions with question indices computed from the topic order, so
// the bank can grow without hand-maintaining index lists.
export const mandarinSubtopics: Record<string, MandarinSubtopicDef[]> = mandarinTopics.reduce(
  (acc, topic) => {
    let offset = 0;
    acc[topic.title] = topic.subtopics.map((subtopic: MandarinSubtopicSeed) => {
      const def: MandarinSubtopicDef = {
        title: subtopic.title,
        questions: subtopic.questions.map((_, i) => offset + i),
        notes: subtopic.notes,
        level: subtopic.level,
      };
      offset += subtopic.questions.length;
      return def;
    });
    return acc;
  },
  {} as Record<string, MandarinSubtopicDef[]>
);

// Topic-level lesson overview, consumed by the curriculum builder.
export const mandarinLesson: Lesson = {
  code: 'mandarin',
  title: '中文（普通话）',
  intro:
    '中文（普通话）围绕四项考试技能——写作、阅读、听力和口语——并以拼音作为可选的声音基础。阅读分为略读、扫读、推断、词汇和答题速度等独立微技能，方便你逐项加强，再用完整短文检验。',
  sections: mandarinTopics.map((topic) => ({
    heading: topic.title,
    points: [topic.overview, ...topic.subtopics.slice(0, 2).map((subtopic) => subtopic.notes[0])],
  })),
};

// One exam-style question per topic, ordered to match the topic order.
export const mandarinExams: ExamQuestion[] = mandarinTopics.map((topic) => topic.exam);

export function getMandarinQuestionCount(): number {
  return mandarinQuestionBank.length;
}