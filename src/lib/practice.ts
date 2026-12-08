import { getCurriculumMap } from '@/data/curriculum';

export type PoolQuestion = {
  key: string;
  subjectCode: string;
  subjectName: string;
  topicIndex: number;
  topic: string;
  q: string;
  options: string[];
  answer: number;
  explanation?: string;
};

export type TopicScore = {
  quiz_score: number | null;
  quiz_total: number | null;
  mastered: boolean;
  subject_code?: string;
  topic_index?: number;
};

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildPool(subjectCodes: string[]): PoolQuestion[] {
  const curriculum = getCurriculumMap();
  const pool: PoolQuestion[] = [];

  subjectCodes.forEach((code) => {
    const subject = curriculum[code];
    if (!subject) return;
    subject.topics.forEach((topic) => {
      topic.quiz.forEach((question, qi) => {
        pool.push({
          key: `${code}:${topic.index}:${qi}`,
          subjectCode: code,
          subjectName: subject.title,
          topicIndex: topic.index,
          topic: topic.title,
          q: question.q,
          options: question.options,
          answer: question.answer,
          explanation: question.explanation,
        });
      });
    });
  });

  return pool;
}

export function pickCram(
  subjectCodes: string[],
  count: number
): PoolQuestion[] {
  const pool = buildPool(subjectCodes);
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

// Daily practice favours weak, unseen and not-yet-mastered topics, then
// spreads across as many subjects as possible.
export function pickDaily(
  subjectCodes: string[],
  progress: TopicScore[],
  count: number
): PoolQuestion[] {
  const pool = buildPool(subjectCodes);
  if (pool.length === 0) return [];

  const progressKey = new Map<string, TopicScore>();
  progress.forEach((row) => {
    if (row.subject_code != null && row.topic_index != null) {
      progressKey.set(`${row.subject_code}:${row.topic_index}`, row);
    }
  });

  const weightOf = (question: PoolQuestion): number => {
    const row = progressKey.get(`${question.subjectCode}:${question.topicIndex}`);
    if (!row || row.quiz_total == null || row.quiz_total === 0) {
      return row ? 2.2 : 1.6;
    }
    const pct = ((row.quiz_score ?? 0) / row.quiz_total) * 100;
    if (row.mastered) return 0.6;
    if (pct < 50) return 3.2;
    if (pct < 75) return 2.2;
    return 1.2;
  };

  const remaining = [...pool];
  const selected: PoolQuestion[] = [];

  while (selected.length < Math.min(count, pool.length) && remaining.length > 0) {
    const weights = remaining.map(weightOf);
    const total = weights.reduce((sum, w) => sum + w, 0);
    let target = Math.random() * total;
    let pickIndex = remaining.length - 1;
    for (let i = 0; i < remaining.length; i += 1) {
      target -= weights[i];
      if (target <= 0) {
        pickIndex = i;
        break;
      }
    }
    const [picked] = remaining.splice(pickIndex, 1);
    selected.push(picked);
  }

  return selected;
}

export type SubjectBreakdown = {
  subjectCode: string;
  subjectName: string;
  correct: number;
  total: number;
  pct: number;
};

export function breakdownBySubject(
  questions: PoolQuestion[],
  answers: number[]
): SubjectBreakdown[] {
  const map = new Map<string, SubjectBreakdown>();
  questions.forEach((question, i) => {
    const entry =
      map.get(question.subjectCode) ??
      {
        subjectCode: question.subjectCode,
        subjectName: question.subjectName,
        correct: 0,
        total: 0,
        pct: 0,
      };
    entry.total += 1;
    if (answers[i] === question.answer) entry.correct += 1;
    map.set(question.subjectCode, entry);
  });

  return Array.from(map.values())
    .map((entry) => ({
      ...entry,
      pct: entry.total ? Math.round((entry.correct / entry.total) * 100) : 0,
    }))
    .sort((a, b) => b.pct - a.pct);
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${`${seconds}`.padStart(2, '0')}`;
}