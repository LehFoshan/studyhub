import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useAuth } from '@/context/AuthContext';
import { fetchClassTask, type TaskRow } from '@/lib/classroom';
import { buildTaskQuiz, describeTaskTarget } from '@/lib/taskQuiz';
import TaskRunner from './components/TaskRunner';

export default function ClassTaskPage() {
  const { taskId } = useParams<{ taskId: string }>();
  const { user, accountLoaded } = useAuth();
  const navigate = useNavigate();

  const [task, setTask] = useState<TaskRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!accountLoaded) return;
    if (!user) {
      navigate('/auth');
      return;
    }

    let cancelled = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const numericId = Number(taskId);
        if (!Number.isFinite(numericId)) throw new Error('This task link is not valid.');
        const row = await fetchClassTask(numericId);
        if (!row) throw new Error('This task is not available to your account.');
        if (!cancelled) setTask(row);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Could not load this task.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [taskId, user, accountLoaded, navigate]);

  const quiz = useMemo(() => (task ? buildTaskQuiz(task) : null), [task]);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <Link
          to="/classroom"
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
        >
          <i className="ri-arrow-left-line"></i>
          Back to classroom
        </Link>

        <div className="mt-5">
          {loading ? (
            <div className="rounded-xl border border-background-200 bg-white p-10 text-center">
              <i className="ri-loader-4-line text-2xl text-primary-500 animate-spin"></i>
              <p className="mt-2 text-sm text-foreground-500">Loading your task…</p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-accent-300 bg-accent-50 p-8 text-center">
              <i className="ri-error-warning-line text-3xl text-accent-600"></i>
              <h1 className="mt-3 font-heading text-lg font-bold text-foreground-950">
                We couldn&apos;t open this task
              </h1>
              <p className="mt-1 text-sm text-foreground-600">{error}</p>
              <Link
                to="/classroom"
                className="mt-5 inline-flex px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                Back to classroom
              </Link>
            </div>
          ) : task && quiz ? (
            task.task_type === 'text' || quiz.questions.length === 0 ? (
              <section className="rounded-xl border border-background-200 bg-white p-6 md:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-secondary-800">
                  <i className="ri-file-text-line"></i>
                  Instructions
                </span>
                <h1 className="mt-3 font-heading text-2xl font-bold text-foreground-950">
                  {task.title}
                </h1>
                <p className="mt-1 text-sm text-foreground-600">{describeTaskTarget(task)}</p>
                {task.details && (
                  <div className="mt-4 rounded-lg bg-background-50 border border-background-200 px-4 py-3 text-sm text-foreground-700 whitespace-pre-line">
                    {task.details}
                  </div>
                )}
                {task.due_date && (
                  <p className="mt-3 text-xs text-foreground-500">
                    Due {new Date(task.due_date).toLocaleDateString()}
                  </p>
                )}
                {quiz.questions.length === 0 && task.task_type !== 'text' && (
                  <p className="mt-3 rounded-lg bg-accent-50 border border-accent-300 px-4 py-3 text-xs text-accent-800">
                    This task has no questions available right now. Ask your teacher to check it.
                  </p>
                )}
              </section>
            ) : (
              <TaskRunner
                taskId={task.id}
                title={task.title}
                label={quiz.label}
                details={task.details}
                dueDate={task.due_date}
                questions={quiz.questions}
                studentId={user!.id}
              />
            )
          ) : null}
        </div>
      </main>
      <Footer />
    </div>
  );
}