import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getCurriculum } from '@/data/curriculum';
import { getGuide } from '@/data/guides';
import { questions as questionBank } from '@/data/questions';
import { buildQuizLayers, flattenLayers, SOURCE_META } from '@/lib/quizBuilder';
import LessonView from './components/LessonView';

type Tab = 'notes' | 'quiz' | 'exam';

type TopicProgress = {
  video_done: boolean;
  notes_done: boolean;
  quiz_score: number | null;
  quiz_total: number | null;
  mastered: boolean;
};

const emptyProgress: TopicProgress = {
  video_done: false,
  notes_done: false,
  quiz_score: null,
  quiz_total: null,
  mastered: false,
};

export default function LearnTopic() {
  const { code, topicIndex } = useParams<{ code: string; topicIndex: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const index = Number(topicIndex);
  const curriculum = code ? getCurriculum(code) : undefined;
  const topic = curriculum?.topics[index];
  const guide = code ? getGuide(code) : undefined;

  const [progress, setProgress] = useState<TopicProgress>(emptyProgress);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [tab, setTab] = useState<Tab>('notes');

  // Quiz state
  const [answers, setAnswers] = useState<number[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [showScheme, setShowScheme] = useState(false);
  const [order, setOrder] = useState<number[]>([]);

  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedSubtopic, setSelectedSubtopic] = useState<number | null>(() => {
    const raw = Number(searchParams.get('subtopic'));
    return Number.isInteger(raw) && raw >= 0 ? raw : null;
  });

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading, code, topicIndex]);

  async function loadData() {
    if (!code) return;
    setLoading(true);
    setError('');
    try {
      const progRes = await supabase
        .from('topic_progress')
        .select('*')
        .eq('user_id', user!.id)
        .eq('subject_code', code)
        .eq('topic_index', index)
        .maybeSingle();
      if (progRes.error) throw progRes.error;
      if (progRes.data) {
        const p = progRes.data as TopicProgress;
        setProgress({
          video_done: !!p.video_done,
          notes_done: !!p.notes_done,
          quiz_score: p.quiz_score,
          quiz_total: p.quiz_total,
          mastered: !!p.mastered,
        });
      } else {
        setProgress(emptyProgress);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load this topic.');
    } finally {
      setLoading(false);
    }
  }

  async function saveProgress(patch: Partial<TopicProgress>) {
    if (!user || !code) return;
    const next = { ...progress, ...patch };
    setProgress(next);
    try {
      await supabase.from('topic_progress').upsert(
        {
          user_id: user.id,
          subject_code: code,
          topic_index: index,
          video_done: next.video_done,
          notes_done: next.notes_done,
          quiz_score: next.quiz_score,
          quiz_total: next.quiz_total,
          mastered: next.mastered,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,subject_code,topic_index' }
      );
    } catch {
      // progress is non-critical; keep the optimistic UI state
    }
  }

  const subtopics = useMemo(() => topic?.subtopics ?? [], [topic]);
  const activeSubtopic =
    selectedSubtopic !== null ? subtopics[selectedSubtopic] ?? null : null;
  const notesHeading = activeSubtopic?.notesHeading ?? topic?.notesHeading ?? '';
  const notes = activeSubtopic?.notes ?? topic?.notes ?? [];

  const subjectQuestions = useMemo(() => (code ? questionBank[code] ?? [] : []), [code]);
  const focusQuestions = useMemo(
    () => (activeSubtopic ? activeSubtopic.quiz : topic?.quiz ?? []),
    [activeSubtopic, topic]
  );

  // Every quiz is built to 15 questions: focus questions for this subtopic,
  // then the rest of the topic, then spaced recall from the rest of the subject.
  const items = useMemo(
    () =>
      flattenLayers(
        buildQuizLayers({
          focus: focusQuestions,
          topic: topic?.quiz ?? [],
          all: subjectQuestions,
          size: 15,
        })
      ),
    [focusQuestions, topic, subjectQuestions]
  );

  const quiz = useMemo(() => items.map((item) => item.q), [items]);

  // Shuffle the question order on every attempt so repeat quizzes feel fresh.
  const activeItems = useMemo(
    () => (order.length === items.length && items.length > 0 ? order.map((i) => items[i]) : items),
    [order, items]
  );
  const activeQuiz = useMemo(() => activeItems.map((item) => item.q), [activeItems]);

  const correctCount = useMemo(
    () => answers.reduce((n, a, i) => (a === activeQuiz[i]?.answer ? n + 1 : n), 0),
    [answers, activeQuiz]
  );
  const scorePct = quiz.length ? Math.round((correctCount / quiz.length) * 100) : 0;

  function startQuiz(size: number = quiz.length) {
    const idxs = Array.from({ length: size }, (_, i) => i);
    for (let i = idxs.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [idxs[i], idxs[j]] = [idxs[j], idxs[i]];
    }
    setOrder(idxs);
    setAnswers(new Array(size).fill(-1));
    setCurrentIdx(0);
    setQuizDone(false);
  }

  function selectSubtopic(next: number | null) {
    const target = next !== null ? subtopics[next] ?? null : null;
    setSelectedSubtopic(target ? next : null);
    setQuizDone(false);
    setCurrentIdx(0);
    setAnswers([]);
    setOrder([]);

    const params = new URLSearchParams(searchParams);
    if (target) params.set('subtopic', String(next));
    else params.delete('subtopic');
    setSearchParams(params, { replace: true });
  }

  async function finishQuiz() {
    setQuizDone(true);
    // Mastery is tracked at topic level, so subtopic quizzes show results but
    // do not overwrite the full-topic score.
    if (activeSubtopic) return;
    const passed = scorePct >= 67;
    await saveProgress({
      quiz_score: correctCount,
      quiz_total: quiz.length,
      mastered: passed || progress.mastered,
    });
  }

  if (!curriculum || !topic) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
          <i className="ri-emotion-sad-line text-4xl text-foreground-400"></i>
          <h1 className="mt-4 font-heading text-xl font-bold text-foreground-950">
            Topic not found
          </h1>
          <Link
            to={code ? `/learn/${code}` : '/learn'}
            className="mt-6 inline-flex px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            Back to subject
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: 'notes', label: 'Notes', icon: 'ri-file-text-line' },
    { key: 'quiz', label: 'Quiz', icon: 'ri-question-line' },
    { key: 'exam', label: 'Exam question', icon: 'ri-draft-line' },
  ];

  const currentQ = activeQuiz[currentIdx];
  const currentItem = activeItems[currentIdx];
  const sourceMeta = currentItem ? SOURCE_META[currentItem.source] : null;

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      {loading && <div className="h-0.5 bg-primary-500/70 animate-pulse" />}

      <main className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <Link
          to={`/learn/${curriculum.code}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
        >
          <i className="ri-arrow-left-line"></i>
          {curriculum.title}
        </Link>

        {/* Title */}
        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="text-sm text-foreground-500">
              Topic {topic.index + 1} of {curriculum.topics.length}
            </p>
            <h1 className="mt-1 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              {topic.title}
            </h1>
          </div>
          {progress.mastered && (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 bg-primary-100 px-4 py-2 rounded-full whitespace-nowrap self-start">
              <i className="ri-checkbox-circle-line"></i>Mastered
            </span>
          )}
        </div>

        {/* Subtopics */}
        {subtopics.length > 1 && (
          <div className="mt-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-foreground-500">
              <i className="ri-list-check-2"></i>
              Subtopics
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => selectSubtopic(null)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                  activeSubtopic
                    ? 'border-background-300 text-foreground-600 hover:border-primary-400'
                    : 'bg-primary-500 border-primary-500 text-white'
                }`}
              >
                All subtopics
                <span className="opacity-80">{topic.quiz.length}</span>
              </button>
              {subtopics.map((s, si) => (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => selectSubtopic(si)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                    activeSubtopic && si === selectedSubtopic
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : 'border-background-300 text-foreground-600 hover:border-primary-400'
                  }`}
                >
                  {s.title}
                  <span className="opacity-70">{s.quiz.length}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 inline-flex flex-wrap gap-1 rounded-full border border-background-200 bg-white p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => {
                setTab(t.key);
                if (t.key === 'quiz' && answers.length !== quiz.length) startQuiz();
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t.key
                  ? 'bg-primary-500 text-white'
                  : 'text-foreground-600 hover:bg-background-100'
              }`}
            >
              <i className={t.icon}></i>
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Notes */}
        {tab === 'notes' && (
          <section className="mt-6 rounded-lg border border-background-200 bg-white p-6 md:p-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-primary-800">
                  <i className="ri-book-open-line"></i>
                  Lesson
                </span>
                <h2 className="mt-2 font-heading text-xl font-bold text-foreground-950">
                  {notesHeading}
                </h2>
                {activeSubtopic?.level && (
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-secondary-100 px-2.5 py-1 text-[11px] font-bold text-secondary-800 whitespace-nowrap">
                    <i className="ri-bar-chart-grouped-line"></i>
                    {activeSubtopic.level}
                  </span>
                )}
              </div>
            </div>

            {guide && (
              <div className="mt-5 rounded-xl overflow-hidden border border-background-200">
                <img
                  src={guide.image}
                  alt={`${guide.title} illustrated notes`}
                  title={`${guide.title} study notes`}
                  className="w-full h-40 md:h-52 object-cover"
                />
                <p className="px-4 py-2.5 text-xs text-foreground-500 bg-background-50">
                  <i className="ri-book-read-line mr-1"></i>
                  {guide.title} — {guide.tagline}
                </p>
              </div>
            )}

            <LessonView
              code={curriculum.code}
              topicTitle={topic.title}
              subtopicTitle={activeSubtopic ? activeSubtopic.title : null}
              notes={notes}
              focusQuestions={focusQuestions}
              guide={guide}
            />

            {guide && guide.keyTerms.length > 0 && (
              <div className="mt-6 rounded-lg border border-secondary-200 bg-secondary-50 p-5">
                <h3 className="flex items-center gap-2 font-heading font-semibold text-secondary-900">
                  <i className="ri-key-2-line"></i> Key terms
                </h3>
                <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {guide.keyTerms.map((term) => (
                    <div key={term.term} className="text-sm">
                      <dt className="font-semibold text-foreground-900">{term.term}</dt>
                      <dd className="text-foreground-600 leading-relaxed">{term.definition}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  saveProgress({ notes_done: true });
                  setTab('quiz');
                  startQuiz();
                }}
                className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                {progress.notes_done ? 'Back to quiz' : 'Mark as read & start quiz'}
              </button>
              <Link
                to={`/flashcards?subject=${curriculum.code}`}
                className="px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-secondary-400 whitespace-nowrap text-center"
              >
                Practise with flashcards
              </Link>
            </div>
          </section>
        )}

        {/* Quiz */}
        {tab === 'quiz' && (
          <section className="mt-6">
            {quiz.length === 0 ? (
              <div className="rounded-lg border border-dashed border-background-300 bg-background-50 p-10 text-center text-sm text-foreground-600">
                No quiz questions for this topic yet.
              </div>
            ) : !quizDone ? (
              <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-sm font-medium text-foreground-600">
                    Question {currentIdx + 1} of {quiz.length}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {sourceMeta && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full whitespace-nowrap ${sourceMeta.className}`}
                      >
                        <i className={sourceMeta.icon}></i>
                        {sourceMeta.label}
                      </span>
                    )}
                    <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {activeSubtopic ? activeSubtopic.title : topic.title}
                    </span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-background-100 overflow-hidden mb-6">
                  <div
                    className="h-full bg-primary-500 transition-all"
                    style={{ width: `${((currentIdx + 1) / quiz.length) * 100}%` }}
                  ></div>
                </div>

                <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground-950">
                  {currentQ.q}
                </h2>
                <div className="mt-6 space-y-3">
                  {currentQ.options.map((opt, i) => {
                    const selected = answers[currentIdx] === i;
                    return (
                      <button
                        key={i}
                        onClick={() =>
                          setAnswers((prev) => {
                            const next =
                              prev.length === quiz.length
                                ? [...prev]
                                : new Array(quiz.length).fill(-1);
                            next[currentIdx] = i;
                            return next;
                          })
                        }
                        className={`w-full text-left rounded-md border px-4 py-3 text-sm transition-colors ${
                          selected
                            ? 'border-primary-500 bg-primary-50 text-foreground-900'
                            : 'border-background-300 text-foreground-700 hover:border-primary-300'
                        }`}
                      >
                        <span className="font-semibold text-foreground-400 mr-2">
                          {String.fromCharCode(65 + i)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answers[currentIdx] !== -1 && answers[currentIdx] !== undefined && (
                  <div
                    className={`mt-5 rounded-lg border px-4 py-3 text-sm animate-fade-in ${
                      answers[currentIdx] === currentQ.answer
                        ? 'border-primary-200 bg-primary-50 text-primary-900'
                        : 'border-accent-200 bg-accent-50 text-accent-900'
                    }`}
                  >
                    <p className="font-semibold flex items-center gap-1.5">
                      <i
                        className={
                          answers[currentIdx] === currentQ.answer
                            ? 'ri-checkbox-circle-line'
                            : 'ri-close-circle-line'
                        }
                      ></i>
                      {answers[currentIdx] === currentQ.answer
                        ? 'Correct — well done!'
                        : `Not quite. The answer is ${currentQ.options[currentQ.answer]}.`}
                    </p>
                    {answers[currentIdx] !== currentQ.answer && currentQ.explanation && (
                      <p className="mt-1.5 flex items-start gap-1.5 text-foreground-700 leading-relaxed">
                        <i className="ri-lightbulb-line text-accent-500 mt-0.5 shrink-0"></i>
                        <span>Here&apos;s how to do it: {currentQ.explanation}</span>
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between">
                  <button
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    disabled={currentIdx === 0}
                    className="px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <i className="ri-arrow-left-line mr-1"></i>Back
                  </button>
                  <button
                    onClick={() => {
                      if (currentIdx < quiz.length - 1) {
                        setCurrentIdx((i) => i + 1);
                      } else {
                        finishQuiz();
                      }
                    }}
                    disabled={answers[currentIdx] === -1 || answers[currentIdx] === undefined}
                    className="px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {currentIdx === quiz.length - 1 ? 'Finish' : 'Next'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <span className="w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                    <i className="ri-checkbox-circle-line text-3xl"></i>
                  </span>
                  <div>
                    <h2 className="font-heading text-xl font-bold text-foreground-950">Quiz complete</h2>
                    <p className="text-sm text-foreground-600">
                      {correctCount} / {quiz.length} correct ({scorePct}%)
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {activeQuiz.map((q, i) => {
                    const ok = answers[i] === q.answer;
                    return (
                      <div
                        key={i}
                        className={`rounded-md border p-4 ${
                          ok ? 'border-primary-200 bg-primary-50/60' : 'border-accent-200 bg-accent-50/60'
                        }`}
                      >
                        <p className="text-sm font-medium text-foreground-900">{q.q}</p>
                        <p className="mt-2 text-sm text-foreground-700">
                          <i className={`mr-1 ${ok ? 'ri-check-line text-primary-600' : 'ri-close-line text-accent-600'}`}></i>
                          Correct answer: <strong>{q.options[q.answer]}</strong>
                        </p>
                        {!ok && q.explanation && (
                          <p className="mt-2 flex items-start gap-1.5 rounded-md bg-background-50 px-3 py-2 text-xs text-foreground-600">
                            <i className="ri-lightbulb-line text-accent-500 mt-0.5 shrink-0"></i>
                            <span>{q.explanation}</span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => startQuiz()}
                    className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                  >
                    Retry quiz
                  </button>
                  <Link
                    to={`/learn/${curriculum.code}`}
                    className="px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 whitespace-nowrap text-center"
                  >
                    Back to topics
                  </Link>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Exam question */}
        {tab === 'exam' && (
          <section className="mt-6 rounded-lg border border-background-200 bg-white p-6 md:p-8">
            {topic.exam ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-heading text-xl font-bold text-foreground-950">
                    Exam-style question
                  </h2>
                  <span className="text-xs font-semibold text-accent-800 bg-accent-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                    {topic.exam.marks} marks
                  </span>
                </div>
                <p className="mt-4 text-foreground-700 leading-relaxed">{topic.exam.question}</p>

                <button
                  onClick={() => setShowScheme((v) => !v)}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-accent-400 transition-colors whitespace-nowrap"
                >
                  <i className={showScheme ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                  {showScheme ? 'Hide mark scheme' : 'Show mark scheme'}
                </button>

                {showScheme && (
                  <div className="mt-5 rounded-md border border-secondary-200 bg-secondary-50 p-5">
                    <p className="text-sm font-semibold text-secondary-900 mb-3">
                      Mark scheme
                    </p>
                    <ul className="space-y-2">
                      {topic.exam.scheme.map((s, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-secondary-900">
                          <i className="ri-check-line text-secondary-600 mt-0.5 shrink-0"></i>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {curriculum.code === 'business' ? (
                  <Link
                    to="/business-0450"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-800 hover:border-primary-400 transition-colors"
                  >
                    <i className="ri-award-line"></i>
                    Open the full 0450 bank: 2, 4, 6, 8 and 12-mark questions
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                ) : (
                  <Link
                    to={`/exam-bank/${curriculum.code}`}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-800 hover:border-primary-400 transition-colors"
                  >
                    <i className="ri-award-line"></i>
                    Open the {curriculum.title} exam bank with self-marking
                    <i className="ri-arrow-right-line"></i>
                  </Link>
                )}
              </>
            ) : (
              <p className="text-sm text-foreground-600">
                Exam-style questions for this topic are coming soon.
              </p>
            )}
          </section>
        )}

        {/* Topic nav */}
        <div className="mt-8 flex items-center justify-between">
          {topic.index > 0 ? (
            <Link
              to={`/learn/${curriculum.code}/${topic.index - 1}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
            >
              <i className="ri-arrow-left-line"></i>Previous topic
            </Link>
          ) : (
            <span></span>
          )}
          {topic.index < curriculum.topics.length - 1 && (
            <Link
              to={`/learn/${curriculum.code}/${topic.index + 1}`}
              className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
            >
              Next topic<i className="ri-arrow-right-line"></i>
            </Link>
          )}
        </div>

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3">
            {error}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}