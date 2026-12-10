import { lessons } from './lessons';
import { questions as questionBank, groupQuestionsByTopic, type Question } from './questions';
import { getExamQuestions, type ExamQuestion } from './examQuestions';
import { getSubtopicDefs } from './subtopics';

export type Flashcard = {
  key: string;
  front: string;
  back: string;
};

export type Subtopic = {
  index: number;
  title: string;
  notesHeading: string;
  notes: string[];
  quiz: Question[];
  flashcards: Flashcard[];
  // Edexcel grade band, when the subject supplies one.
  level?: string;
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
  subtopics: Subtopic[];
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

function buildSubtopicFlashcards(
  code: string,
  topicIndex: number,
  subtopicIndex: number,
  qs: Question[]
): Flashcard[] {
  return qs.map((q, qi) => ({
    key: `${code}:${topicIndex}:s${subtopicIndex}:${qi}`,
    front: q.q,
    back: q.options[q.answer],
  }));
}

function buildSubtopics(
  code: string,
  topicIndex: number,
  topicTitle: string,
  topicQuestions: Question[],
  fallbackNotes: string[]
): Subtopic[] {
  const defs = getSubtopicDefs(code, topicTitle);

  if (defs.length === 0) {
    return [
      {
        index: 0,
        title: topicTitle,
        notesHeading: topicTitle,
        notes: fallbackNotes,
        quiz: topicQuestions,
        flashcards: buildSubtopicFlashcards(code, topicIndex, 0, topicQuestions),
      },
    ];
  }

  const used = new Set<number>();
  const built: Subtopic[] = [];

  defs.forEach((def) => {
    const qs = def.questions
      .filter((qi) => topicQuestions[qi] !== undefined)
      .map((qi) => {
        used.add(qi);
        return topicQuestions[qi];
      });

    if (qs.length === 0) return;

    built.push({
      index: built.length,
      title: def.title,
      notesHeading: def.title,
      notes: def.notes.length > 0 ? def.notes : fallbackNotes,
      quiz: qs,
      flashcards: buildSubtopicFlashcards(code, topicIndex, built.length, qs),
      level: def.level,
    });
  });

  // Any questions not claimed by a subtopic stay reachable under extra practice.
  const leftovers = topicQuestions.filter((_, qi) => !used.has(qi));
  if (leftovers.length > 0) {
    built.push({
      index: built.length,
      title: 'Extra practice',
      notesHeading: topicTitle,
      notes: fallbackNotes,
      quiz: leftovers,
      flashcards: buildSubtopicFlashcards(code, topicIndex, built.length, leftovers),
    });
  }

  return built;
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
      subtopics: buildSubtopics(code, i, group.topic, group.questions, section?.points ?? []),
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
  subtopics: number;
  questions: number;
  flashcards: number;
} {
  const c = getCurriculum(code);
  if (!c) return { topics: 0, subtopics: 0, questions: 0, flashcards: 0 };
  const questions = c.topics.reduce((n, t) => n + t.quiz.length, 0);
  const flashcards = c.topics.reduce((n, t) => n + t.flashcards.length, 0);
  const subtopics = c.topics.reduce((n, t) => n + t.subtopics.length, 0);
  return { topics: c.topics.length, subtopics, questions, flashcards };
}