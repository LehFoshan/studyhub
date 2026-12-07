import { Link } from 'react-router-dom';
import { formatDuration, type CalendarDay } from '@/lib/plan';
import { toneForSubject } from './MonthGrid';

type Props = {
  day: CalendarDay | null;
  saving: boolean;
  onToggle: (day: CalendarDay, subjectCode: string, checked: boolean) => void;
};

export default function DayDetail({ day, saving, onToggle }: Props) {
  if (!day) {
    return (
      <div className="rounded-xl border border-dashed border-background-300 bg-background-50 p-6 text-center text-sm text-foreground-500">
        Pick a day to see what you&apos;re learning.
      </div>
    );
  }

  const label = day.date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="rounded-xl border border-background-200 bg-white p-5 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground-400">
            {day.isToday ? 'Today' : 'Your plan'}
          </p>
          <h3 className="mt-1 font-heading text-lg font-bold text-foreground-950">{label}</h3>
        </div>
        <span className="w-10 h-10 rounded-lg bg-background-100 text-foreground-600 flex items-center justify-center shrink-0">
          <i className="ri-calendar-2-line text-lg"></i>
        </span>
      </div>

      {day.entries.length === 0 ? (
        <div className="mt-5 rounded-lg bg-background-50 border border-background-200 p-5 text-center">
          <i className="ri-cup-line text-2xl text-accent-500"></i>
          <p className="mt-2 text-sm font-semibold text-foreground-800">Rest day</p>
          <p className="mt-1 text-sm text-foreground-500">
            No scheduled session. A 10-minute flashcard review keeps things ticking over.
          </p>
          <Link
            to="/flashcards"
            className="mt-4 inline-flex px-4 py-2 rounded-full bg-accent-500 text-white text-xs font-semibold hover:bg-accent-600 transition-colors whitespace-nowrap"
          >
            Quick review
          </Link>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {day.entries.map((entry) => {
            const tone = toneForSubject(entry.subjectCode);
            return (
              <div
                key={`${entry.subjectCode}-${entry.topicIndex}`}
                className="rounded-lg border border-background-200 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${tone.chip}`}>
                    {entry.subjectName}
                  </span>
                  <span className="text-xs text-foreground-500 whitespace-nowrap">
                    <i className="ri-time-line mr-1"></i>
                    {formatDuration(entry.durationMinutes)}
                  </span>
                </div>

                <h4 className="mt-3 font-heading font-semibold text-foreground-950">
                  {entry.topicTitle}
                </h4>
                <p className="mt-1 text-xs text-foreground-500">
                  Topic {entry.topicIndex + 1} · notes, video and quiz
                </p>

                <div className="mt-4 flex flex-col sm:flex-row gap-2">
                  <Link
                    to={`/learn/${entry.subjectCode}/${entry.topicIndex}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                  >
                    <i className="ri-play-circle-line"></i>
                    {entry.checked ? 'Revisit lesson' : 'Start lesson'}
                  </Link>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => onToggle(day, entry.subjectCode, !entry.checked)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border text-sm font-semibold transition-colors whitespace-nowrap disabled:opacity-60 ${
                      entry.checked
                        ? 'border-primary-300 bg-primary-50 text-primary-800 hover:bg-primary-100'
                        : 'border-background-300 text-foreground-700 hover:border-primary-400'
                    }`}
                  >
                    <i className={entry.checked ? 'ri-checkbox-circle-fill' : 'ri-checkbox-circle-line'}></i>
                    {entry.checked ? 'Done' : 'Mark done'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}