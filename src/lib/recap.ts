import { addDays, startOfWeekMonday, toISODate } from '@/lib/plan';

export const XP_STUDY_DAY = 40;
export const XP_PRACTICE_SESSION = 25;
export const XP_CORRECT_ANSWER = 5;
export const XP_WEEK_BONUS = 50;
export const XP_PER_LEVEL = 500;

export type RecapCheck = { check_date: string };
export type RecapPractice = {
  correct: number;
  total: number;
  created_at: string;
  mode?: string | null;
};
export type RecapMastery = { updated_at: string; mastered: boolean | null };

export type RecapBadge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progressLabel: string;
};

export type WeekDayDot = {
  iso: string;
  letter: string;
  active: boolean;
  today: boolean;
  future: boolean;
};

export type WeeklyRecap = {
  weekStartISO: string;
  weekEndISO: string;
  label: string;
  xpWeek: number;
  xpBase: number;
  bonusXp: number;
  totalXp: number;
  level: number;
  levelPct: number;
  xpToNextLevel: number;
  studyDays: number;
  practiceSessions: number;
  questions: number;
  correct: number;
  accuracy: number;
  dayDots: WeekDayDot[];
  badges: RecapBadge[];
  earnedCount: number;
  nextBadge: RecapBadge | null;
};

const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export type RecapInput = {
  checks: RecapCheck[];
  practice: RecapPractice[];
  mastery?: RecapMastery[];
  streak: number;
  now?: Date;
};

export function buildWeeklyRecap({
  checks,
  practice,
  mastery = [],
  streak,
  now = new Date(),
}: RecapInput): WeeklyRecap {
  const weekStart = startOfWeekMonday(now);
  const weekEnd = addDays(weekStart, 6);
  const weekStartISO = toISODate(weekStart);
  const weekEndISO = toISODate(weekEnd);
  const todayISO = toISODate(now);

  const inWeek = (iso: string) => iso >= weekStartISO && iso <= weekEndISO;
  const practiceISO = (row: RecapPractice) => row.created_at.slice(0, 10);

  const weekChecks = checks.filter((c) => inWeek(c.check_date));
  const weekPractice = practice.filter((p) => inWeek(practiceISO(p)));
  const weekMastery = mastery.filter(
    (m) => m.mastered && inWeek(m.updated_at.slice(0, 10))
  );

  const studyDays = new Set(weekChecks.map((c) => c.check_date)).size;
  const practiceSessions = weekPractice.length;
  const questions = weekPractice.reduce((sum, p) => sum + (p.total ?? 0), 0);
  const correct = weekPractice.reduce((sum, p) => sum + (p.correct ?? 0), 0);
  const accuracy = questions > 0 ? Math.round((correct / questions) * 100) : 0;

  const xpBase =
    studyDays * XP_STUDY_DAY +
    practiceSessions * XP_PRACTICE_SESSION +
    correct * XP_CORRECT_ANSWER;
  const bonusXp = questions >= 20 && accuracy >= 80 ? XP_WEEK_BONUS : 0;
  const xpWeek = xpBase + bonusXp;

  const lifetimeCorrect = practice.reduce((sum, p) => sum + (p.correct ?? 0), 0);
  const totalXp =
    checks.length * XP_STUDY_DAY +
    practice.length * XP_PRACTICE_SESSION +
    lifetimeCorrect * XP_CORRECT_ANSWER;

  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = totalXp % XP_PER_LEVEL;
  const levelPct = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);
  const xpToNextLevel = XP_PER_LEVEL - xpIntoLevel;

  const activeDates = new Set<string>([
    ...weekChecks.map((c) => c.check_date),
    ...weekPractice.map(practiceISO),
  ]);

  const dayDots: WeekDayDot[] = DAY_LETTERS.map((letter, i) => {
    const iso = toISODate(addDays(weekStart, i));
    return {
      iso,
      letter,
      active: activeDates.has(iso),
      today: iso === todayISO,
      future: iso > todayISO,
    };
  });

  const badges: RecapBadge[] = [
    {
      id: 'streak-3',
      name: 'On a roll',
      description: 'Study on three days in a row',
      icon: 'ri-fire-line',
      earned: streak >= 3,
      progressLabel: `${Math.min(streak, 3)}/3 day streak`,
    },
    {
      id: 'study-4',
      name: 'Steady learner',
      description: 'Complete four study days this week',
      icon: 'ri-calendar-check-line',
      earned: studyDays >= 4,
      progressLabel: `${Math.min(studyDays, 4)}/4 study days`,
    },
    {
      id: 'cram-3',
      name: 'Cram champion',
      description: 'Finish three practice sessions this week',
      icon: 'ri-flashlight-line',
      earned: practiceSessions >= 3,
      progressLabel: `${Math.min(practiceSessions, 3)}/3 sessions`,
    },
    {
      id: 'xp-300',
      name: 'XP hunter',
      description: 'Earn 300 XP in a single week',
      icon: 'ri-sparkling-2-line',
      earned: xpWeek >= 300,
      progressLabel: `${Math.min(xpWeek, 300)}/300 XP`,
    },
    {
      id: 'sharp-85',
      name: 'Sharp shooter',
      description: 'Score 85% or higher across 20+ questions',
      icon: 'ri-focus-3-line',
      earned: questions >= 20 && accuracy >= 85,
      progressLabel:
        questions >= 20 ? `${accuracy}% accuracy` : `${Math.min(questions, 20)}/20 questions`,
    },
    {
      id: 'perfect-week',
      name: 'Perfect week',
      description: 'Complete five or more study days in one week',
      icon: 'ri-trophy-line',
      earned: studyDays >= 5,
      progressLabel: `${Math.min(studyDays, 5)}/5 study days`,
    },
    {
      id: 'streak-7',
      name: 'Week warrior',
      description: 'Keep a seven-day streak alive',
      icon: 'ri-fire-fill',
      earned: streak >= 7,
      progressLabel: `${Math.min(streak, 7)}/7 day streak`,
    },
    {
      id: 'master-1',
      name: 'Topic master',
      description: 'Master a topic this week',
      icon: 'ri-award-line',
      earned: weekMastery.length >= 1,
      progressLabel: `${Math.min(weekMastery.length, 1)}/1 topic`,
    },
  ];

  const sortedBadges = [
    ...badges.filter((b) => b.earned),
    ...badges.filter((b) => !b.earned),
  ];

  const nextBadge = badges.find((b) => !b.earned) ?? null;

  const rangeLabel = `${weekStart.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  })} – ${weekEnd.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;

  return {
    weekStartISO,
    weekEndISO,
    label: rangeLabel,
    xpWeek,
    xpBase,
    bonusXp,
    totalXp,
    level,
    levelPct,
    xpToNextLevel,
    studyDays,
    practiceSessions,
    questions,
    correct,
    accuracy,
    dayDots,
    badges: sortedBadges,
    earnedCount: badges.filter((b) => b.earned).length,
    nextBadge,
  };
}