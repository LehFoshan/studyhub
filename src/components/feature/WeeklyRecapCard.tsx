import { useMemo } from 'react';
import {
  buildWeeklyRecap,
  type RecapCheck,
  type RecapMastery,
  type RecapPractice,
} from '@/lib/recap';

type WeeklyRecapCardProps = {
  checks: RecapCheck[];
  practice: RecapPractice[];
  mastery?: RecapMastery[];
  streak: number;
  className?: string;
};

export default function WeeklyRecapCard({
  checks,
  practice,
  mastery = [],
  streak,
  className = '',
}: WeeklyRecapCardProps) {
  const recap = useMemo(
    () => buildWeeklyRecap({ checks, practice, mastery, streak }),
    [checks, practice, mastery, streak]
  );

  const earnedBadges = recap.badges.filter((b) => b.earned);

  return (
    <section
      className={`rounded-2xl border border-background-200 bg-white overflow-hidden ${className}`}
    >
      {/* XP header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-800 text-white px-5 py-5 md:px-6 md:py-6">
        <div className="absolute -top-16 -right-10 w-52 h-52 rounded-full bg-white/10 blur-2xl"></div>
        <div className="absolute -bottom-14 left-1/3 w-40 h-40 rounded-full bg-accent-400/20 blur-2xl"></div>

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {/* Level ring */}
            <div
              className="w-[78px] h-[78px] rounded-full flex items-center justify-center shrink-0"
              style={{
                background: `conic-gradient(oklch(var(--accent-400)) ${recap.levelPct}%, oklch(1 0 0 / 0.18) 0)`,
              }}
            >
              <div className="w-[62px] h-[62px] rounded-full bg-primary-700 flex flex-col items-center justify-center leading-none">
                <span className="text-[9px] uppercase tracking-wider text-white/60 font-semibold">
                  Level
                </span>
                <span className="font-heading text-xl font-extrabold">{recap.level}</span>
              </div>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                Weekly recap · {recap.label}
              </p>
              <p className="mt-1 font-heading text-2xl font-extrabold flex items-center gap-2">
                +{recap.xpWeek}
                <span className="text-sm font-bold text-accent-300">XP</span>
                {recap.bonusXp > 0 && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide bg-accent-400 text-primary-900 px-2 py-0.5 rounded-full">
                    <i className="ri-flashlight-fill"></i> accuracy bonus
                  </span>
                )}
              </p>
              <p className="text-xs text-white/70 mt-0.5">
                {recap.xpToNextLevel} XP to reach level {recap.level + 1}
              </p>
            </div>
          </div>

          {/* Day strip */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {recap.dayDots.map((day) => (
              <div key={day.iso} className="flex flex-col items-center gap-1.5">
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] transition-colors ${
                    day.active
                      ? 'bg-accent-400 text-primary-900'
                      : day.future
                        ? 'bg-white/10 text-white/30'
                        : 'bg-white/15 text-white/60'
                  } ${day.today ? 'ring-2 ring-white/80 ring-offset-2 ring-offset-primary-700' : ''}`}
                  title={day.iso}
                >
                  {day.active ? <i className="ri-check-line"></i> : day.letter}
                </span>
                <span className="text-[10px] font-medium text-white/55">{day.letter}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats + badges */}
      <div className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
        <div>
          <div className="grid grid-cols-3 gap-2.5 md:gap-3">
            {[
              {
                icon: 'ri-calendar-check-line',
                value: `${recap.studyDays}/7`,
                label: 'Study days',
              },
              {
                icon: 'ri-flashlight-line',
                value: `${recap.practiceSessions}`,
                label: 'Practice sets',
              },
              {
                icon: 'ri-focus-3-line',
                value: recap.questions > 0 ? `${recap.accuracy}%` : '—',
                label: 'Accuracy',
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-background-200 bg-background-50 p-3"
              >
                <span className="w-7 h-7 rounded-md bg-white text-primary-700 border border-background-200 flex items-center justify-center">
                  <i className={`${stat.icon} text-sm`}></i>
                </span>
                <p className="mt-2 font-heading text-lg font-bold text-foreground-950 leading-none">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] text-foreground-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-sm font-semibold text-foreground-900 flex items-center gap-1.5">
                <i className="ri-medal-line text-accent-600"></i>
                Badges earned
              </h3>
              <span className="text-xs font-medium text-foreground-500">
                {recap.earnedCount}/{recap.badges.length}
              </span>
            </div>

            {earnedBadges.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {earnedBadges.map((badge) => (
                  <span
                    key={badge.id}
                    title={badge.description}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-accent-100 border border-accent-200 text-[11px] font-semibold text-accent-900"
                  >
                    <i className={`${badge.icon} text-accent-700`}></i>
                    {badge.name}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2.5 text-xs text-foreground-500 leading-relaxed">
                No badges yet this week. Tick off a study day or finish a practice set and your first
                badge lands here.
              </p>
            )}
          </div>
        </div>

        {/* Next badge */}
        {recap.nextBadge ? (
          <div className="rounded-lg border border-dashed border-background-300 bg-background-50 p-4 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-foreground-400">
                Next badge
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-full bg-white border border-background-200 text-foreground-400 flex items-center justify-center shrink-0">
                  <i className={`${recap.nextBadge.icon} text-lg`}></i>
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-foreground-950 truncate">
                    {recap.nextBadge.name}
                  </p>
                  <p className="text-[11px] text-foreground-500 leading-snug">
                    {recap.nextBadge.description}
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary-700">
              <i className="ri-arrow-right-up-line"></i>
              {recap.nextBadge.progressLabel}
            </p>
          </div>
        ) : (
          <div className="rounded-lg border border-accent-200 bg-accent-50 p-4 flex flex-col justify-center text-center">
            <span className="mx-auto w-10 h-10 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center">
              <i className="ri-trophy-fill text-lg"></i>
            </span>
            <p className="mt-2 font-heading text-sm font-bold text-accent-900">Full house!</p>
            <p className="text-[11px] text-accent-800">
              Every badge unlocked this week. That is a genuinely strong week.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}