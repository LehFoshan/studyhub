import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchMemberProfiles,
  fetchStudentMembership,
  fetchStudentTasks,
  fetchTaskResults,
  fetchTeacherClass,
  joinClass,
  leaveClass,
  type ClassRow,
  type MemberProfile,
  type MemberRow,
  type TaskResult,
  type TaskRow,
} from '@/lib/classroom';
import { describeTaskTarget } from '@/lib/taskQuiz';

export default function StudentWorkspace({ studentId }: { studentId: string }) {
  const [membership, setMembership] = useState<MemberRow | null>(null);
  const [klass, setKlass] = useState<ClassRow | null>(null);
  const [teacher, setTeacher] = useState<MemberProfile | null>(null);
  const [tasks, setTasks] = useState<TaskRow[]>([]);
  const [results, setResults] = useState<TaskResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [code, setCode] = useState('');
  const [joining, setJoining] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const row = await fetchStudentMembership(studentId);
      setMembership(row);
      if (row) {
        const classRow = await fetchTeacherClass(row.teacher_id);
        setKlass(classRow);
        const map = await fetchMemberProfiles([row.teacher_id]);
        setTeacher(map[row.teacher_id] ?? null);
        setTasks(await fetchStudentTasks(studentId, row.teacher_id));
        setResults(await fetchTaskResults());
      } else {
        setKlass(null);
        setTeacher(null);
        setTasks([]);
        setResults([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load your class.');
    } finally {
      setLoading(false);
    }
  }, [studentId]);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleJoin(e: React.FormEvent) {
    e.preventDefault();
    setJoining(true);
    setError('');
    try {
      await joinClass(studentId, code);
      setCode('');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not join that class.');
    } finally {
      setJoining(false);
    }
  }

  async function handleLeave() {
    try {
      await leaveClass(studentId);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not leave the class.');
    }
  }

  if (loading) {
    return <div className="rounded-xl border border-background-200 bg-white p-8 text-center text-sm text-foreground-500">Loading your class…</div>;
  }

  if (!membership) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-xl border border-primary-200 bg-primary-50 p-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-800">
            <i className="ri-team-line"></i>
            Join your class
          </span>
          <h2 className="mt-2 font-heading text-lg font-bold text-primary-950">
            Enter the class code your teacher shared
          </h2>
          <p className="mt-1 text-sm text-primary-900/70">
            Your teacher can see your name, set you tasks, and check how you are getting on.
          </p>
          <form onSubmit={handleJoin} className="mt-4 space-y-3">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              required
              maxLength={8}
              placeholder="6-character class code"
              className="w-full box-border px-4 py-3 rounded-md border border-primary-300 bg-white text-sm font-semibold tracking-[0.3em] uppercase text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
            />
            <button
              type="submit"
              disabled={joining}
              className="w-full py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer"
            >
              {joining ? 'Joining…' : 'Join class'}
            </button>
          </form>
          {error && <p className="mt-3 text-sm font-semibold text-accent-800">{error}</p>}
        </section>

        <section className="rounded-xl border border-background-200 bg-white p-6">
          <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
            <i className="ri-lightbulb-line"></i>
            No class yet?
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-foreground-600">
            <li className="flex items-start gap-2">
              <i className="ri-check-line text-primary-600 mt-0.5"></i>
              Ask your teacher for their class code — it is six letters and numbers.
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-check-line text-primary-600 mt-0.5"></i>
              You stay in the same class until you choose to leave it.
            </li>
            <li className="flex items-start gap-2">
              <i className="ri-check-line text-primary-600 mt-0.5"></i>
              You can keep studying everything on StudyHub as normal.
            </li>
          </ul>
        </section>
      </div>
    );
  }

  const pending = tasks.filter(
    (t) => t.task_type !== 'text' && !results.some((r) => r.task_id === t.id)
  ).length;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-primary-200 bg-primary-50 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-800">
              <i className="ri-team-line"></i>
              My class
            </span>
            <h2 className="mt-2 font-heading text-lg font-bold text-primary-950">
              {klass?.class_name ?? 'Your class'}
            </h2>
            <p className="mt-1 text-sm text-primary-900/70">
              Teacher: {teacher?.display_name ?? 'Your teacher'} · Class code {klass?.class_code ?? '—'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {pending > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1.5 text-xs font-bold text-white whitespace-nowrap">
                <i className="ri-time-line"></i>
                {pending} to do
              </span>
            )}
            <button
              onClick={() => void handleLeave()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-primary-300 text-xs font-semibold text-primary-800 hover:bg-primary-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-logout-box-r-line"></i>
              Leave class
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-accent-300 bg-accent-50 px-4 py-3 text-sm text-accent-900">{error}</div>
      )}

      <section className="rounded-xl border border-background-200 bg-white p-5">
        <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
          <i className="ri-task-line"></i>
          Tasks from your teacher
        </h3>
        {tasks.length === 0 ? (
          <p className="mt-3 rounded-lg border border-dashed border-background-300 px-4 py-8 text-center text-sm text-foreground-500">
            No tasks yet. They will appear here as soon as your teacher sets one.
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-background-100">
            {tasks.map((task) => {
              const result = results.find((r) => r.task_id === task.id);
              const pct = result && result.total ? Math.round((result.correct / result.total) * 100) : null;
              const hasQuiz = task.task_type === 'quiz' || task.task_type === 'custom';
              return (
                <li key={task.id} className="flex flex-col sm:flex-row sm:items-start gap-3 py-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <span className="mt-0.5 w-7 h-7 shrink-0 rounded-full bg-secondary-100 text-secondary-800 flex items-center justify-center">
                      <i className={hasQuiz ? 'ri-question-answer-line text-xs' : 'ri-file-list-3-line text-xs'}></i>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground-900">{task.title}</p>
                      <p className="mt-0.5 text-xs text-foreground-600">{describeTaskTarget(task)}</p>
                      {task.details && <p className="mt-0.5 text-xs text-foreground-600 whitespace-pre-line">{task.details}</p>}
                      <p className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-foreground-500">
                        <span className="rounded-full bg-background-100 px-2 py-0.5 font-semibold text-foreground-700">
                          {task.student_id ? 'Just for you' : 'Whole class'}
                        </span>
                        {task.due_date && <span>Due {new Date(task.due_date).toLocaleDateString()}</span>}
                      </p>
                    </div>
                  </div>

                  {hasQuiz && (
                    <div className="flex items-center gap-2 shrink-0 sm:pl-2">
                      {pct !== null ? (
                        <>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                              pct >= 70
                                ? 'bg-primary-100 text-primary-800'
                                : pct >= 40
                                  ? 'bg-secondary-100 text-secondary-800'
                                  : 'bg-accent-100 text-accent-800'
                            }`}
                          >
                            <i className="ri-checkbox-circle-line"></i>
                            {result?.correct}/{result?.total}
                          </span>
                          <Link
                            to={`/classroom/task/${task.id}`}
                            className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-primary-300 text-xs font-semibold text-primary-800 hover:bg-primary-50 transition-colors whitespace-nowrap"
                          >
                            Retry
                          </Link>
                        </>
                      ) : (
                        <Link
                          to={`/classroom/task/${task.id}`}
                          className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-primary-500 text-white text-xs font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                        >
                          <i className="ri-play-line"></i>
                          Start quiz
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}