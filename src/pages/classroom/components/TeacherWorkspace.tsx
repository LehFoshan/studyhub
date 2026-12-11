import { useCallback, useEffect, useState } from 'react';
import {
  deleteClassTask,
  ensureTeacherClass,
  fetchClassMembers,
  fetchMemberProfiles,
  fetchTaskResults,
  fetchTeacherClass,
  fetchTeacherTasks,
  type ClassRow,
  type MemberProfile,
  type MemberRow,
  type TaskResult,
  type TaskRow,
} from '@/lib/classroom';
import { describeTaskTarget } from '@/lib/taskQuiz';
import type { TaskSuggestion } from '@/lib/analytics';
import ClassAnalytics from './ClassAnalytics';
import TaskBuilder, { type TaskPreset } from './TaskBuilder';

const KIND_META: Record<string, { label: string; icon: string; className: string }> = {
  quiz: { label: 'Website quiz', icon: 'ri-book-open-line', className: 'bg-primary-100 text-primary-800' },
  custom: { label: 'Own questions', icon: 'ri-edit-2-line', className: 'bg-secondary-100 text-secondary-800' },
  text: { label: 'Instructions', icon: 'ri-file-text-line', className: 'bg-background-100 text-foreground-700' },
};

export default function TeacherWorkspace({
  teacherId,
  displayName,
}: {
  teacherId: string;
  displayName: string;
}) {
  const [klass, setKlass] = useState<ClassRow | null>(null);
  const [members, setMembers] = useState<MemberRow[]>([]);
  const [profiles, setProfiles] = useState<Record<string, MemberProfile>>({});
  const [tasks, setTasks] = useState<TaskRow[]>([]);
  const [results, setResults] = useState<TaskResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [preset, setPreset] = useState<TaskPreset | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      let row = await fetchTeacherClass(teacherId);
      if (!row) {
        row = await ensureTeacherClass(teacherId, displayName, 'teacher');
        if (row) row = await fetchTeacherClass(teacherId);
      }
      setKlass(row);
      const memberRows = await fetchClassMembers(teacherId);
      setMembers(memberRows);
      setProfiles(await fetchMemberProfiles(memberRows.map((m) => m.student_id)));
      setTasks(await fetchTeacherTasks(teacherId));
      setResults(await fetchTaskResults());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load your class.');
    } finally {
      setLoading(false);
    }
  }, [teacherId, displayName]);

  useEffect(() => {
    void load();
  }, [load]);

  async function copyCode() {
    if (!klass) return;
    try {
      await navigator.clipboard.writeText(klass.class_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard can be blocked; the code stays visible
    }
  }

  async function removeTask(taskId: number) {
    try {
      await deleteClassTask(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      setResults((prev) => prev.filter((r) => r.task_id !== taskId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove the task.');
    }
  }

  function memberName(studentId: string | null) {
    if (!studentId) return 'Whole class';
    return profiles[studentId]?.display_name ?? 'Student';
  }

  function handleSuggestedTask(suggestion: TaskSuggestion) {
    setPreset({
      key: `${suggestion.key}:${Date.now()}`,
      studentId: suggestion.studentId,
      subjectCode: suggestion.subjectCode,
      topicIndex: suggestion.topicIndex,
      subtopicIndex: suggestion.subtopicIndex,
      hint: suggestion.title,
    });
    setTimeout(() => {
      document
        .getElementById('set-task-panel')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  }

  function resultsFor(taskId: number) {
    return results.filter((r) => r.task_id === taskId);
  }

  return (
    <div className="space-y-5">
      {/* Class code */}
      <section className="rounded-2xl border border-primary-200 bg-primary-50 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-800">
              <i className="ri-team-line"></i>
              Your class
            </span>
            <h2 className="mt-2 font-heading text-lg font-bold text-primary-950">
              Share this class code with your students
            </h2>
            <p className="mt-1 text-sm text-primary-900/70">
              Students enter it once in Classroom to join you. They never need the teacher code again.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-3xl font-bold tracking-[0.3em] text-primary-950 tabular-nums">
              {loading ? '••••••' : klass?.class_code ?? '------'}
            </span>
            <button
              onClick={() => void copyCode()}
              disabled={!klass}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer"
            >
              <i className={copied ? 'ri-check-line' : 'ri-file-copy-line'}></i>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-accent-300 bg-accent-50 px-4 py-3 text-sm text-accent-900">{error}</div>
      )}

      <ClassAnalytics
        members={members}
        profiles={profiles}
        tasks={tasks}
        results={results}
        loading={loading}
        onSetSuggestedTask={handleSuggestedTask}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Roster */}
        <section className="rounded-xl border border-background-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
              <i className="ri-group-line"></i>
              Students in your class
            </h3>
            <span className="rounded-full bg-background-100 px-2.5 py-1 text-xs font-semibold text-foreground-700">
              {members.length}
            </span>
          </div>

          {loading ? (
            <p className="mt-4 text-sm text-foreground-500">Loading roster…</p>
          ) : members.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-background-300 px-4 py-8 text-center text-sm text-foreground-500">
              Nobody has joined yet. Share your class code above.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-background-100">
              {members.map((member) => {
                const profile = profiles[member.student_id];
                const assigned = tasks.filter((t) => t.student_id === member.student_id).length;
                return (
                  <li key={member.id} className="flex items-center gap-3 py-2.5">
                    <span className="w-8 h-8 shrink-0 rounded-full bg-secondary-100 text-secondary-800 flex items-center justify-center text-xs font-bold">
                      {(profile?.display_name ?? 'S')[0]?.toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground-900 truncate">
                        {profile?.display_name ?? 'Student'}
                      </p>
                      <p className="text-[11px] text-foreground-500">
                        Joined {new Date(member.joined_at).toLocaleDateString()} · {assigned} personal task{assigned === 1 ? '' : 's'}
                      </p>
                    </div>
                    <span className="rounded-full bg-background-100 px-2 py-0.5 text-[10px] font-bold uppercase text-foreground-600">
                      {profile?.level ?? 'igcse'}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <TaskBuilder
          teacherId={teacherId}
          members={members}
          profiles={profiles}
          preset={preset}
          onCreated={(task) =>
            setTasks((prev) => [task, ...prev.filter((t) => t.id !== task.id)])
          }
        />
      </div>

      {/* Task list */}
      <section className="rounded-xl border border-background-200 bg-white p-5">
        <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
          <i className="ri-list-check-2"></i>
          Tasks you have set
        </h3>
        {tasks.length === 0 ? (
          <p className="mt-3 text-sm text-foreground-500">No tasks yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-background-100">
            {tasks.map((task) => {
              const meta = KIND_META[task.task_type] ?? KIND_META.text;
              const taskResults = resultsFor(task.id);
              return (
                <li key={task.id} className="flex items-start gap-3 py-3">
                  <span className={`mt-0.5 w-7 h-7 shrink-0 rounded-full flex items-center justify-center ${meta.className}`}>
                    <i className={`${meta.icon} text-xs`}></i>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground-900">{task.title}</p>
                    <p className="mt-0.5 text-xs text-foreground-600">{describeTaskTarget(task)}</p>
                    {task.details && <p className="mt-0.5 text-xs text-foreground-600">{task.details}</p>}
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-foreground-500">
                      <span className="rounded-full bg-background-100 px-2 py-0.5 font-semibold text-foreground-700">
                        {memberName(task.student_id)}
                      </span>
                      {task.due_date && <span>Due {new Date(task.due_date).toLocaleDateString()}</span>}
                      <span>Set {new Date(task.created_at).toLocaleDateString()}</span>
                    </p>

                    {taskResults.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {taskResults.map((r) => {
                          const pct = r.total ? Math.round((r.correct / r.total) * 100) : 0;
                          return (
                            <span
                              key={r.id}
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                pct >= 70
                                  ? 'bg-primary-100 text-primary-800'
                                  : pct >= 40
                                    ? 'bg-secondary-100 text-secondary-800'
                                    : 'bg-accent-100 text-accent-800'
                              }`}
                            >
                              <i className="ri-user-line"></i>
                              {profiles[r.student_id]?.display_name ?? 'Student'} · {r.correct}/{r.total}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => void removeTask(task.id)}
                    className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full text-foreground-500 hover:bg-background-100 cursor-pointer"
                    aria-label="Remove task"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}