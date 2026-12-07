import { lessons } from './lessons';
import { questions as questionBank, groupQuestionsByTopic, type Question } from './questions';
import { getExamQuestions, type ExamQuestion } from './examQuestions';

export type Flashcard = {
  key: string;
  front: string;
  back: string;
};

export type Topic = {
  index: number;
  title: string;
  notesHeading: string;
  notes: string[];
  videoTitle: string;
  videoQuery: string;
  quiz: Question[];
  exam: ExamQuestion | null;
  flashcards: Flashcard[];
};

export type SubjectCurriculum = {
  code: string;
  title: string;
  topics: Topic[];
};

// A short, search-friendly YouTube search string for a topic's video lesson.
function buildVideoQuery(subjectTitle: string, topic: string): string {
  return `${subjectTitle} ${topic} IGCSE A Level revision`;
}

function buildSubject(code: string): SubjectCurriculum | null {
  const lesson = lessons[code];
  const qs = questionBank[code];
  if (!lesson || !qs) return null;

  const groups = groupQuestionsByTopic(qs);
  const exam = getExamQuestions(code);

  const topics: Topic[] = groups.map((group, i) => {
    const section = lesson.sections[i];
    const flashcards: Flashcard[] = group.questions.map((q, qi) => ({
      key: `${code}:${i}:${qi}`,
      front: q.q,
      back: q.options[q.answer],
    }));

    return {
      index: i,
      title: group.topic,
      notesHeading: section?.heading ?? group.topic,
      notes: section?.points ?? [],
      videoTitle: `${lesson.title}: ${group.topic}`,
      videoQuery: buildVideoQuery(lesson.title, group.topic),
      quiz: group.questions,
      exam: exam[i] ?? null,
      flashcards,
    };
  });

  return { code, title: lesson.title, topics };
}

let cache: Record<string, SubjectCurriculum> | null = null;

export function getCurriculumMap(): Record<string, SubjectCurriculum> {
  if (cache) return cache;
  const map: Record<string, SubjectCurriculum> = {};
  Object.keys(lessons).forEach((code) => {
    const built = buildSubject(code);
    if (built) map[code] = built;
  });
  cache = map;
  return map;
}

export function getCurriculum(code: string): SubjectCurriculum | undefined {
  return getCurriculumMap()[code];
}

export function countTopicItems(code: string): {
  topics: number;
  questions: number;
  flashcards: number;
} {
  const c = getCurriculum(code);
  if (!c) return { topics: 0, questions: 0, flashcards: 0 };
  const questions = c.topics.reduce((n, t) => n + t.quiz.length, 0);
  const flashcards = c.topics.reduce((n, t) => n + t.flashcards.length, 0);
  return { topics: c.topics.length, questions, flashcards };
}