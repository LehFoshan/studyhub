import { useEffect, useMemo, useState } from 'react';
import { getCurriculumMap } from '@/data/curriculum';
import {
  addClassTask,
  type CustomQuestion,
  type MemberProfile,
  type MemberRow,
  type TaskKind,
  type TaskRow,
} from '@/lib/classroom';

const EMPTY_QUESTION: CustomQuestion = { q: '', options: ['', '', '', ''], answer: 0 };

const KIND_TABS: { key: TaskKind; label: string; icon: string; hint: string }[] = [
  { key: 'quiz', label: 'Website quiz', icon: 'ri-book-open-line', hint: 'Pick a subject and topic from StudyHub' },
  { key: 'custom', label: 'My own questions', icon: 'ri-edit-2-line', hint: 'Write your questions and answers' },
  { key: 'text', label: 'Instructions only', icon: 'ri-file-text-line', hint: 'Just a note for the student' },
];

export type TaskPreset = {
  key: string;
  studentId: string;
  subjectCode: string;
  topicIndex: number;
  subtopicIndex: number | null;
  hint: string;
};

export default function TaskBuilder({
  teacherId,
  members,
  profiles,
  onCreated,
  preset,
}: {
  teacherId: string;
  members: MemberRow[];
  profiles: Record<string, MemberProfile>;
  onCreated: (task: TaskRow) => void;
  preset?: TaskPreset | null;
}) {
  const curriculumMap = useMemo(() => getCurriculumMap(), []);
  const subjects = useMemo(
    () =>
      Object.values(curriculumMap).map((c) => ({
        code: c.code,
        title: c.title,
        topics: c.topics,
      })),
    [curriculumMap]
  );

  const [kind, setKind] = useState<TaskKind>('quiz');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [target, setTarget] = useState('');

  const [subjectCode, setSubjectCode] = useState(subjects[0]?.code ?? '');
  const subject = subjects.find((s) => s.code === subjectCode) ?? subjects[0];
  const [topicIndex, setTopicIndex] = useState(0);
  const topic = subject?.topics[topicIndex];
  const [subtopicIndex, setSubtopicIndex] = useState('');

  const [questions, setQuestions] = useState<CustomQuestion[]>([{ ...EMPTY_QUESTION }]);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [presetHint, setPresetHint] = useState('');

  // A suggested quiz from the progress overview pre-fills this form.
  useEffect(() => {
    if (!preset) return;
    setKind('quiz');
    setTarget(preset.studentId);
    setSubjectCode(preset.subjectCode);
    setTopicIndex(preset.topicIndex);
    setSubtopicIndex(preset.subtopicIndex === null ? '' : String(preset.subtopicIndex));
    setTitle('');
    setDetails('');
    setError('');
    setFeedback('');
    setPresetHint(preset.hint);
  }, [preset]);

  function changeSubject(code: string) {
    setSubjectCode(code);
    setTopicIndex(0);
    setSubtopicIndex('');
  }

  function updateQuestion(index: number, patch: Partial<CustomQuestion>) {
    setQuestions((prev) => prev.map((q, i) => (i === index ? { ...q, ...patch } : q)));
  }

  function updateOption(index: number, optionIndex: number, value: string) {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === index ? { ...q, options: q.options.map((o, oi) => (oi === optionIndex ? value : o)) } : q
      )
    );
  }

  function autoTitle(): string {
    if (kind === 'quiz' && subject && topic) {
      const sub = subtopicIndex !== '' ? topic.subtopics[Number(subtopicIndex)] : undefined;
      return sub ? `${topic.title} \u2014 ${sub.title}` : `${subject.title} \u2014 ${topic.title}`;
    }
    if (kind === 'custom') return 'Questions from your teacher';
    return 'Class task';
  }

  function validate(): string {
    if (kind === 'custom') {
      const cleaned = questions.filter((q) => q.q.trim());
      if (cleaned.length === 0) return 'Add at least one question with some text.';
      const incomplete = cleaned.find(
        (q) => q.options.filter((o) => o.trim()).length < 2
      );
      if (incomplete) return 'Every question needs at least two answer options.';
      const missingAnswer = cleaned.find((q) => !q.options[q.answer]?.trim());
      if (missingAnswer) return 'Choose a correct answer for every question.';
    }
    if (kind === 'quiz' && !topic) return 'Choose a topic for this quiz.';
    return '';
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const cleanedQuestions =
        kind === 'custom'
          ? questions
              .filter((q) => q.q.trim())
              .map((q) => ({
                q: q.q.trim(),
                options: q.options.map((o) => o.trim()),
                answer: q.answer,
              }))
          : null;

      const created = await addClassTask({
        teacherId,
        studentId: target || null,
        title: title.trim() || autoTitle(),
        details,
        dueDate: dueDate || null,
        taskType: kind,
        subjectCode: kind === 'quiz' ? subjectCode : null,
        topicIndex: kind === 'quiz' ? topicIndex : null,
        subtopicIndex:
          kind === 'quiz' && subtopicIndex !== '' ? Number(subtopicIndex) : null,
        questions: cleanedQuestions,
      });

      onCreated(created);
      setTitle('');
      setDetails('');
      setDueDate('');
      setQuestions([{ ...EMPTY_QUESTION }]);
      setPresetHint('');
      setFeedback(target ? 'Task set for that student.' : 'Task set for the whole class.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not set the task.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="set-task-panel" className="rounded-xl border border-background-200 bg-white p-5">
      <h3 className="flex items-center gap-2 font-heading font-bold text-foreground-950">
        <i className="ri-task-line"></i>
        Set a task
      </h3>
      <p className="mt-1 text-xs text-foreground-500">
        Link a quiz straight from StudyHub, write your own questions, or just leave instructions.
      </p>

      {presetHint && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-primary-300 bg-primary-50 px-3 py-2 text-[11px] text-primary-900">
          <i className="ri-magic-line mt-0.5"></i>
          <span className="flex-1">
            Pre-filled from your class progress: <strong className="font-semibold">{presetHint}</strong>{' '}
            — review and press Set task.
          </span>
          <button
            type="button"
            onClick={() => setPresetHint('')}
            className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full hover:bg-primary-100 cursor-pointer"
            aria-label="Dismiss suggestion"
          >
            <i className="ri-close-line"></i>
          </button>
        </div>
      )}

      {/* Mode tabs */}
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-background-100 p-1">
        {KIND_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setKind(tab.key)}
            className={`flex flex-col items-center gap-1 px-1 py-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
              kind === tab.key
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-foreground-500 hover:text-foreground-700'
            }`}
          >
            <i className={`${tab.icon} text-base`}></i>
            <span className="text-center leading-tight">{tab.label}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-foreground-500">
        {KIND_TABS.find((t) => t.key === kind)?.hint}
      </p>

      <form onSubmit={submit} className="mt-3 space-y-3">
        {kind === 'quiz' && (
          <div className="space-y-3 rounded-lg border border-background-200 bg-background-50 p-3">
            <div>
              <label className="block text-xs font-medium text-foreground-600 mb-1">Subject</label>
              <select
                value={subjectCode}
                onChange={(e) => changeSubject(e.target.value)}
                className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
              >
                {subjects.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-foreground-600 mb-1">
                Topic
              </label>
              <select
                value={topicIndex}
                onChange={(e) => {
                  setTopicIndex(Number(e.target.value));
                  setSubtopicIndex('');
                }}
                className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
              >
                {(subject?.topics ?? []).map((t, i) => (
                  <option key={t.index} value={i}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            {topic && topic.subtopics.length > 1 && (
              <div>
                <label className="block text-xs font-medium text-foreground-600 mb-1">
                  Narrow it down (optional)
                </label>
                <select
                  value={subtopicIndex}
                  onChange={(e) => setSubtopicIndex(e.target.value)}
                  className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
                >
                  <option value="">Whole topic ({topic.quiz.length} questions)</option>
                  {topic.subtopics.map((st, si) => (
                    <option key={st.index} value={si}>
                      {st.title} ({st.quiz.length} questions)
                    </option>
                  ))}
                </select>
              </div>
            )}

            <p className="text-[11px] text-foreground-500">
              <i className="ri-information-line mr-1"></i>
              Students get up to 15 questions drawn from this selection, freshly shuffled each time.
            </p>
          </div>
        )}

        {kind === 'custom' && (
          <div className="space-y-3">
            {questions.map((question, qi) => (
              <div
                key={qi}
                className="rounded-lg border border-background-200 bg-background-50 p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-foreground-500">
                    Question {qi + 1}
                  </span>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== qi))}
                      className="w-7 h-7 flex items-center justify-center rounded-full text-foreground-500 hover:bg-background-200 cursor-pointer"
                      aria-label="Remove question"
                    >
                      <i className="ri-delete-bin-line text-sm"></i>
                    </button>
                  )}
                </div>
                <textarea
                  value={question.q}
                  onChange={(e) => updateQuestion(qi, { q: e.target.value.slice(0, 300) })}
                  rows={2}
                  placeholder="Type the question"
                  className="mt-2 w-full box-border px-3 py-2 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
                ></textarea>
                <div className="mt-2 space-y-1.5">
                  {question.options.map((option, oi) => (
                    <div key={oi} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuestion(qi, { answer: oi })}
                        className={`w-6 h-6 shrink-0 rounded-md text-[11px] font-bold flex items-center justify-center transition-colors cursor-pointer ${
                          question.answer === oi
                            ? 'bg-primary-500 text-white'
                            : 'bg-background-200 text-foreground-600 hover:bg-primary-100'
                        }`}
                        aria-label={`Mark option ${String.fromCharCode(65 + oi)} as correct`}
                      >
                        {String.fromCharCode(65 + oi)}
                      </button>
                      <input
                        value={option}
                        onChange={(e) => updateOption(qi, oi, e.target.value)}
                        maxLength={200}
                        placeholder={`Option ${String.fromCharCode(65 + oi)}`}
                        className="w-full min-w-0 box-border px-3 py-1.5 rounded-md border border-background-300 bg-white text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] text-foreground-500">
                  Tap a letter to mark the correct answer.
                </p>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setQuestions((prev) => [...prev, { ...EMPTY_QUESTION }])}
              className="w-full py-2 rounded-full border border-dashed border-primary-300 text-xs font-semibold text-primary-700 hover:bg-primary-50 transition-colors cursor-pointer"
            >
              <i className="ri-add-line mr-1"></i>
              Add another question
            </button>
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-foreground-600 mb-1">
            Title {kind === 'text' ? '' : '(optional)'}
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={120}
            placeholder={autoTitle()}
            className="w-full box-border px-3 py-2 rounded-md border border-background-300 bg-background-50 text-sm text-foreground-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-foreground-600 mb-1">
            Details (optional)
          </label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value.slice(0, 500))}
            rows={2}
            placeholder="Anything the student should know before they start"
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

        {error && (
          <p className="rounded-lg border border-accent-300 bg-accent-50 px-3 py-2 text-xs font-medium text-accent-900">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="w-full py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap disabled:opacity-50 cursor-pointer"
        >
          {saving ? 'Setting…' : 'Set task'}
        </button>
        {feedback && <p className="text-xs font-semibold text-primary-700">{feedback}</p>}
      </form>
    </section>
  );
}