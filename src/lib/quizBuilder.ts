import type { Question } from '@/data/questions';

export type QuizSource = 'focus' | 'topic' | 'recall';

export type QuizItem = {
  q: Question;
  source: QuizSource;
};

export const QUIZ_SIZE = 15;

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function uniquePush(target: Question[], seen: Set<string>, items: Question[]) {
  items.forEach((item) => {
    if (seen.has(item.q)) return;
    seen.add(item.q);
    target.push(item);
  });
}

export type QuizLayers = {
  focus: QuizItem[];
  topic: QuizItem[];
  recall: QuizItem[];
};

/**
 * Build a 15-question quiz in three clear layers:
 *  1. focus  — questions written for the selected subtopic
 *  2. topic  — other questions from the same topic
 *  3. recall — spaced recall from the rest of the subject
 * This keeps the quiz focused while guaranteeing real depth on every quiz.
 */
export function buildQuizLayers(opts: {
  focus: Question[];
  topic: Question[];
  all: Question[];
  size?: number;
}): QuizLayers {
  const size = opts.size ?? QUIZ_SIZE;
  const seen = new Set<string>();

  const focusPool: Question[] = [];
  uniquePush(focusPool, seen, shuffle(opts.focus));

  const topicPool: Question[] = [];
  uniquePush(topicPool, seen, shuffle(opts.topic));

  const recallPool: Question[] = [];
  uniquePush(recallPool, seen, shuffle(opts.all));

  const layers: QuizLayers = { focus: [], topic: [], recall: [] };
  let remaining = size;

  (['focus', 'topic', 'recall'] as const).forEach((key) => {
    const pool = key === 'focus' ? focusPool : key === 'topic' ? topicPool : recallPool;
    // Give focus and topic questions room to breathe, then fill with recall.
    const take = Math.min(pool.length, remaining);
    pool.slice(0, take).forEach((q) => layers[key].push({ q, source: key }));
    remaining -= take;
  });

  return layers;
}

export function flattenLayers(layers: QuizLayers): QuizItem[] {
  return [...layers.focus, ...layers.topic, ...layers.recall];
}

export const SOURCE_META: Record<QuizSource, { label: string; icon: string; className: string }> = {
  focus: {
    label: 'Focus',
    icon: 'ri-focus-3-line',
    className: 'bg-primary-100 text-primary-800',
  },
  topic: {
    label: 'Same topic',
    icon: 'ri-list-check',
    className: 'bg-secondary-100 text-secondary-800',
  },
  recall: {
    label: 'Recall',
    icon: 'ri-history-line',
    className: 'bg-background-200 text-foreground-700',
  },
};