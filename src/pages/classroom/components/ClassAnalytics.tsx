import { useMemo, useState } from 'react';
import {
  buildClassAnalytics,
  type TaskSuggestion,
} from '@/lib/analytics';
import type { MemberProfile, MemberRow, TaskResult, TaskRow } from '@/lib/classroom';
import StudentInsightRow from './StudentInsightRow';

function StatTile({
  icon,
  label,
  value,
  hint,
  tone,
}: {
  icon: string;
  label: string;
  value: string;
  hint: string;
  tone: string;
}) {
  return (
    <div className="rounded-xl border border-background-200 bg-white p-4">
      <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${tone}`}>
        <i className={`${icon} text-sm`}></i>
      </span>
      <p className="mt-2 font-heading text-2xl font-bold text-foreground-950 tabular-nums">{value}</p>
      <p className="text-[11px] font-bold uppercase tracking-wide text-foreground-500">{label}</p>
      <p className="mt-1 text-[11px] text-foreground-500 leading-snug">{hint}</p>
    </div>
  );
}

export default function ClassAnalytics({
  members,
  profiles,
  tasks,
  results,
  loading,
  onSetSuggestedTask,
}: {
  members: MemberRow[];
  profiles: Record<string, MemberProfile>;
  tasks: TaskRow[];
  results: TaskResult[];
  loading: boolean;
  onSetSuggestedTask: (suggestion: TaskSuggestion) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const analytics = useMemo(
    () => buildClassAnalytics(members, profiles, tasks, results),
    [members, profiles, tasks, results]
  );

  const struggling = analytics.students.filter((s) => s.pct !== null && s.pct < 70).length;
  const untouched = analytics.students.filter((s) => s.attempts === 0).length;

  if (loading) {
    return (
      <section className="rounded-xl border border-background-200 bg-white p-6">
        <p className="text-sm text-foreground-500">Loading class progress…</p>
      </section>
    );
  }

  if (members.length === 0) {
    return (
      <section className="rounded-xl border border-background-200 bg-white p-6">
        <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
          <i className="ri-line-chart-line"></i>
          Class progress
        </h3>
        <p className="mt-3 rounded-lg border border-dashed border-background-300 px-4 py-8 text-center text-sm text-foreground-500">
          Progress appears here once students join with your class code and start their tasks.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-background-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
            <i className="ri-line-chart-line"></i>
            Class progress overview
          </h3>
          <p className="mt-1 text-xs text-foreground-500">
            Averages across every quiz you have set, weakest first. Open a student to see their subject
            breakdown and a ready-made task to close the gap.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background-100 px-2.5 py-1 text-[11px] font-semibold text-foreground-700">
          <i className="ri-group-line"></i>
          {members.length} student{members.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatTile
          icon="ri-percent-line"
          label="Class average"
          value={analytics.classAverage === null ? '—' : `${analytics.classAverage}%`}
          hint={`Across ${analytics.students.reduce((n, s) => n + s.total, 0)} answered questions`}
          tone="bg-primary-100 text-primary-700"
        />
        <StatTile
          icon="ri-task-line"
          label="Quizzes handed in"
          value={`${analytics.completedQuizzes}/${analytics.assignedQuizzes}`}
          hint={`${analytics.completionPct}% of everything you set`}
          tone="bg-secondary-100 text-secondary-700"
        />
        <StatTile
          icon="ri-alert-line"
          label="Below target"
          value={`${struggling}`}
          hint={struggling === 1 ? '1 student under 70%' : `${struggling} students under 70%`}
          tone="bg-accent-100 text-accent-700"
        />
        <StatTile
          icon="ri-user-unfollow-line"
          label="Not started"
          value={`${untouched}`}
          hint="Students with no quiz score yet"
          tone="bg-background-100 text-foreground-600"
        />
      </div>

      {analytics.weakTopics.length > 0 && (
        <div className="mt-4 rounded-xl border border-accent-200 bg-accent-50 p-4">
          <h4 className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-accent-900">
            <i className="ri-focus-3-line"></i>
            Where the class struggles most
          </h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {analytics.weakTopics.map((topic) => (
              <li
                key={topic.key}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-foreground-800 border border-accent-200"
              >
                <span className="text-foreground-500">{topic.subjectTitle} ·</span>
                {topic.subtopicTitle ? `${topic.topicTitle} → ${topic.subtopicTitle}` : topic.topicTitle}
                <span className="rounded-full bg-accent-100 px-1.5 py-0.5 text-[10px] font-bold text-accent-800">
                  {topic.pct}%
                </span>
                <span className="text-[10px] text-foreground-500">
                  {topic.struggling} student{topic.struggling === 1 ? '' : 's'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="mt-3 divide-y divide-background-100">
        {analytics.students.map((student) => (
          <StudentInsightRow
            key={student.studentId}
            student={student}
            expanded={expandedId === student.studentId}
            onToggle={() =>
              setExpandedId((current) => (current === student.studentId ? null : student.studentId))
            }
            onSetSuggestedTask={onSetSuggestedTask}
          />
        ))}
      </ul>
    </section>
  );
}