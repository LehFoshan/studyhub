import { useCallback, useEffect, useState } from 'react';
import {
  addClassTask,
  deleteClassTask,
  ensureTeacherClass,
  fetchClassMembers,
  fetchMemberProfiles,
  fetchTeacherClass,
  fetchTeacherTasks,
  type ClassRow,
  type MemberProfile,
  type MemberRow,
  type TaskRow,
} from '@/lib/classroom';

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [target, setTarget] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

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

  async function assignTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      await addClassTask({
        teacherId,
        studentId: target || null,
        title,
        details,
        dueDate: dueDate || null,
      });
      setTitle('');
      setDetails('');
      setDueDate('');
      setFeedback(target ? 'Task set for that student.' : 'Task set for the whole class.');
      setTasks(await fetchTeacherTasks(teacherId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not set the task.');
    } finally {
      setSaving(false);
    }
  }

  async function removeTask(taskId: number) {
    try {
      await deleteClassTask(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove the task.');
    }
  }

  function memberName(studentId: string | null) {
    if (!studentId) return 'Whole class';
    return profiles[studentId]?.display_name ?? 'Student';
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

        {/* Set a task */}
        <section className="rounded-xl border border-background-200 bg-white p-5">
          <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
            <i className="ri-task-line"></i>
            Set a task
          </h3>
          <form onSubmit={assignTask} className="mt-3 space-y-3">
            <div>
              <label className="block text-xs font-medium text-foreground-600 mb-1">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={120}
                placeholder="e.g. Finish Algebra practice set 2"
                className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground-600 mb-1">Details (optional)</label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value.slice(0, 500))}
                rows={2}
                placeholder="Chapter, question numbers or anything they need to know"
                className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
              ></textarea>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-foreground-600 mb-1">Assign to</label>
                <select
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  <option value="">Whole class</option>
                  {members.map((m) => (
                    <option key={m.student_id} value={m.student_id}>
                      {profiles[m.student_id]?.display_name ?? 'Student'}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground-600 mb-1">Due date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={saving || !title.trim()}
              className="w-full py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer"
            >
              {saving ? 'Setting…' : 'Set task'}
            </button>
            {feedback && <p className="text-xs font-semibold text-primary-700">{feedback}</p>}
          </form>
        </section>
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
            {tasks.map((task) => (
              <li key={task.id} className="flex items-start gap-3 py-3">
                <span className="mt-0.5 w-7 h-7 shrink-0 rounded-full bg-primary-100 text-primary-800 flex items-center justify-center">
                  <i className="ri-checkbox-circle-line text-xs"></i>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground-900">{task.title}</p>
                  {task.details && <p className="mt-0.5 text-xs text-foreground-600">{task.details}</p>}
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-foreground-500">
                    <span className="rounded-full bg-background-100 px-2 py-0.5 font-semibold text-foreground-700">
                      {memberName(task.student_id)}
                    </span>
                    {task.due_date && <span>Due {new Date(task.due_date).toLocaleDateString()}</span>}
                    <span>Set {new Date(task.created_at).toLocaleDateString()}</span>
                  </p>
                </div>
                <button
                  onClick={() => void removeTask(task.id)}
                  className="w-8 h-8 shrink-0 flex items-center justify-center rounded-full text-foreground-500 hover:bg-background-100 cursor-pointer"
                  aria-label="Remove task"
                >
                  <i className="ri-delete-bin-line"></i>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}