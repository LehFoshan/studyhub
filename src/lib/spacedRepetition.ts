// A lightweight SM-2 style spaced-repetition scheduler for flashcards.
// Grades: 0 = Again, 1 = Hard, 2 = Good, 3 = Easy.

export type ReviewCard = {
  ease: number;
  interval_days: number;
  reps: number;
  lapses: number;
  due_at: string;
};

export type Grade = 0 | 1 | 2 | 3;

export const GRADE_LABELS: { grade: Grade; label: string; hint: string }[] = [
  { grade: 0, label: 'Again', hint: 'Forgot it' },
  { grade: 1, label: 'Hard', hint: 'Tricky' },
  { grade: 2, label: 'Good', hint: 'Got it' },
  { grade: 3, label: 'Easy', hint: 'Too easy' },
];

function addDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

/**
 * Given a card's current state and a grade, return the next state.
 * New cards start with ease 2.5 and an interval of 0 days.
 */
export function scheduleNext(prev: ReviewCard | null, grade: Grade): ReviewCard {
  const state: ReviewCard =
    prev ?? { ease: 2.5, interval_days: 0, reps: 0, lapses: 0, due_at: new Date().toISOString() };

  let { ease, interval_days, reps, lapses } = state;

  if (grade === 0) {
    // Almost forgot — reset the schedule, ease drops.
    reps = 0;
    lapses += 1;
    ease = Math.max(1.3, ease - 0.2);
    interval_days = 0;
  } else {
    reps += 1;
    if (grade === 1) {
      ease = Math.max(1.3, ease - 0.15);
    } else if (grade === 3) {
      ease = Math.min(2.9, ease + 0.1);
    }

    if (reps === 1) {
      interval_days = grade === 1 ? 1 : grade === 2 ? 1 : 3;
    } else if (reps === 2) {
      interval_days = grade === 1 ? 2 : grade === 2 ? 3 : 6;
    } else {
      const factor = grade === 1 ? 1.2 : grade === 3 ? ease * 1.3 : ease;
      interval_days = Math.max(1, interval_days * factor);
    }
  }

  interval_days = Math.round(interval_days * 10) / 10;

  return {
    ease: Math.round(ease * 100) / 100,
    interval_days,
    reps,
    lapses,
    due_at: addDays(interval_days),
  };
}

export function isDue(card: ReviewCard | null): boolean {
  if (!card) return true;
  return new Date(card.due_at).getTime() <= Date.now();
}

export function describeInterval(days: number): string {
  if (days <= 0) return 'due now';
  if (days < 1) return 'in a few hours';
  if (days === 1) return 'in 1 day';
  if (days < 30) return `in ${Math.round(days)} days`;
  const months = Math.round(days / 30);
  return months <= 1 ? 'in 1 month' : `in ${months} months`;
}