import { useMemo } from 'react';
import {
  formatRelative,
  suggestionsForStudent,
  type StudentAnalytics,
  type TaskSuggestion,
} from '@/lib/analytics';

function toneFor(pct: number | null): string {
  if (pct === null) return 'bg-background-200 text-foreground-600';
  if (pct >= 70) return 'bg-primary-100 text-primary-800';
  if (pct >= 40) return 'bg-secondary-100 text-secondary-800';
  return 'bg-accent-100 text-accent-800';
}

function barFor(pct: number | null): string {
  if (pct === null) return 'bg-background-300';
  if (pct >= 70) return 'bg-primary-500';
  if (pct >= 40) return 'bg-secondary-500';
  return 'bg-accent-500';
}

export default function StudentInsightRow({
  student,
  expanded,
  onToggle,
  onSetSuggestedTask,
}: {
  student: StudentAnalytics;
  expanded: boolean;
  onToggle: () => void;
  onSetSuggestedTask: (suggestion: TaskSuggestion) => void;
}) {
  const suggestions = useMemo(() => suggestionsForStudent(student), [student]);
  const weakTopics = student.weakestTopics.filter((t) => t.pct < 70);

  return (
    <li className="py-3">
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left flex items-start gap-3 cursor-pointer group"
      >
        <span className="w-9 h-9 shrink-0 rounded-full bg-secondary-100 text-secondary-800 flex items-center justify-center text-sm font-bold">
          {student.name[0]?.toUpperCase() ?? 'S'}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-foreground-900 truncate">{student.name}</p>
            {student.level && (
              <span className="rounded-full bg-background-100 px-2 py-0.5 text-[10px] font-bold uppercase text-foreground-600">
                {student.level}
              </span>
            )}
            {weakTopics.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-accent-100 px-2 py-0.5 text-[10px] font-bold text-accent-800">
                <i className="ri-alert-line"></i>
                {weakTopics.length} weak spot{weakTopics.length === 1 ? '' : 's'}
              </span>
            )}
          </div>

          <div className="mt-1.5 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-background-100 overflow-hidden">
              <div
                className={`h-full ${barFor(student.pct)}`}
                style={{ width: `${student.pct ?? 0}%` }}
              ></div>
            </div>
            <span className="text-[11px] font-semibold text-foreground-600 tabular-nums whitespace-nowrap">
              {student.pct === null ? 'No scores' : `${student.pct}% avg`}
            </span>
          </div>

          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-foreground-500">
            <span className="inline-flex items-center gap-1">
              <i className="ri-checkbox-multiple-line"></i>
              {student.completedQuizzes}/{student.assignedQuizzes} quizzes done
            </span>
            <span className="inline-flex items-center gap-1">
              <i className="ri-time-line"></i>
              {formatRelative(student.lastCompletedAt)}
            </span>
          </p>
        </div>

        <i
          className={`ri-arrow-down-s-line mt-1 text-foreground-400 transition-transform ${
            expanded ? 'rotate-180' : ''
          }`}
        ></i>
      </button>

      {expanded && (
        <div className="mt-3 ml-0 sm:ml-12 space-y-4 rounded-xl border border-background-200 bg-background-50 p-4">
          {student.subjects.length === 0 ? (
            <p className="text-xs text-foreground-600">
              No topic quizzes scored yet. Set a website quiz from a subject below and their subject
              breakdown will appear here.
            </p>
          ) : (
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wide text-foreground-500">
                Accuracy by subject
              </h4>
              <ul className="mt-2 space-y-2">
                {student.subjects.map((sub) => (
                  <li key={sub.code} className="flex items-center gap-2">
                    <span className="w-36 sm:w-48 shrink-0 truncate text-xs font-medium text-foreground-700">
                      {sub.title}
                    </span>
                    <div className="flex-1 min-w-0 h-2 rounded-full bg-background-200 overflow-hidden">
                      <div className={`h-full ${barFor(sub.pct)}`} style={{ width: `${sub.pct}%` }}></div>
                    </div>
                    <span className="w-20 shrink-0 text-right text-[11px] text-foreground-600 tabular-nums">
                      {sub.pct}% · {sub.attempts}x
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {weakTopics.length > 0 && (
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wide text-foreground-500">
                Weak points
              </h4>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {weakTopics.map((t) => (
                  <li
                    key={t.key}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-foreground-700 border border-background-200"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${barFor(t.pct)}`}></span>
                    {t.subtopicTitle ? `${t.subtopicTitle}` : t.topicTitle}
                    <span className="text-foreground-500">· {t.subjectTitle}</span>
                    <span className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] ${toneFor(t.pct)}`}>
                      {t.pct}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-foreground-500">
              <i className="ri-lightbulb-flash-line"></i>
              Suggested task
            </h4>
            {suggestions.length === 0 ? (
              <p className="mt-2 text-xs text-foreground-600">
                {student.attempts === 0
                  ? 'No scores yet. Set any topic quiz to start building their profile.'
                  : 'Nothing below 70% — keep stretching them with the next topic.'}
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {suggestions.map((suggestion) => (
                  <li
                    key={suggestion.key}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-3 py-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-primary-950">{suggestion.title}</p>
                      <p className="mt-0.5 text-[11px] text-primary-900/75">{suggestion.reason}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSetSuggestedTask(suggestion)}
                      className="shrink-0 inline-flex items-center justify-center gap-1 px-3.5 py-1.5 rounded-full bg-primary-600 text-white text-[11px] font-bold hover:bg-primary-700 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <i className="ri-add-line"></i>
                      Set this quiz
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </li>
  );
}