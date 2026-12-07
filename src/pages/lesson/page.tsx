import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getLesson, type Lesson } from '@/data/lessons';
import { questions as questionBank, type Question } from '@/data/questions';

type SessionRow = {
  id: number;
  subject_id: number | null;
  subject_code: string | null;
  subject_name: string | null;
  duration_minutes: number;
  status: string;
};

type Step = 'info' | 'reference' | 'quiz' | 'done';

export default function Lesson() {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [session, setSession] = useState<SessionRow | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [step, setStep] = useState<Step>('info');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    loadSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading, id]);

  async function loadSession() {
    setLoading(true);
    setError('');
    try {
      const { data, error: sessErr } = await supabase
        .from('study_sessions')
        .select('*')
        .eq('id', id)
        .eq('user_id', user!.id)
        .maybeSingle();
      if (sessErr) throw sessErr;
      if (!data) throw new Error('Session not found.');

      setSession(data as SessionRow);
      const code = (data as SessionRow).subject_code;
      if (code) {
        setLesson(getLesson(code) ?? null);
        setQuestions(questionBank[code] ?? []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load this lesson.');
    } finally {
      setLoading(false);
    }
  }

  function startQuiz() {
    setAnswers(new Array(questions.length).fill(-1));
    setCurrentIdx(0);
    setStep('quiz');
  }

  const correctCount = answers.reduce((n, a, i) => (a === questions[i]?.answer ? n + 1 : n), 0);
  const scorePct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

  async function finishQuiz() {
    setSaving(true);
    try {
      await supabase.from('study_sessions').update({ status: 'completed' }).eq('id', session!.id);
    } catch {
      // ignore completion error, still show results
    } finally {
      setSaving(false);
      setStep('done');
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Loading your lesson...</p>
        </div>
      </div>
    );
  }

  if (!session || !lesson) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
          <i className="ri-emotion-sad-line text-4xl text-foreground-400"></i>
          <h1 className="mt-4 font-heading text-xl font-bold text-foreground-950">
            Lesson not found
          </h1>
          <p className="mt-2 text-foreground-600">
            {error || 'This session is no longer available.'}
          </p>
          <Link
            to="/plan"
            className="mt-6 inline-flex px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            Back to study plan
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Progress steps */}
        <div className="flex items-center gap-2 mb-6 text-xs font-medium text-foreground-500">
          <span className={step === 'info' ? 'text-primary-700 font-semibold' : ''}>1. Info</span>
          <i className="ri-arrow-right-s-line"></i>
          <span className={step === 'reference' ? 'text-primary-700 font-semibold' : ''}>
            2. Learn
          </span>
          <i className="ri-arrow-right-s-line"></i>
          <span className={step === 'quiz' ? 'text-primary-700 font-semibold' : ''}>3. Quiz</span>
          <i className="ri-arrow-right-s-line"></i>
          <span className={step === 'done' ? 'text-primary-700 font-semibold' : ''}>4. Done</span>
        </div>

        {/* Info */}
        {step === 'info' && (
          <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
            <span className="w-12 h-12 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center">
              <i className="ri-book-open-line text-xl"></i>
            </span>
            <h1 className="mt-4 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              {lesson.title}
            </h1>
            <p className="mt-1 text-sm text-foreground-500">
              {session.subject_name} · {session.duration_minutes} min session
            </p>
            <p className="mt-4 text-foreground-600 leading-relaxed">{lesson.intro}</p>

            <div className="mt-6 rounded-lg bg-background-50 border border-background-200 p-4">
              <p className="text-sm font-medium text-foreground-800">
                In this lesson you&apos;ll:
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-foreground-600">
                <li>
                  <i className="ri-checkbox-circle-line text-primary-500 mr-2"></i>
                  Review key information and reference material
                </li>
                <li>
                  <i className="ri-checkbox-circle-line text-primary-500 mr-2"></i>
                  Test yourself with {questions.length}{' '}
                  {questions.length === 1 ? 'question' : 'questions'}
                </li>
                <li>
                  <i className="ri-checkbox-circle-line text-primary-500 mr-2"></i>
                  Mark this session as complete
                </li>
              </ul>
            </div>

            <button
              onClick={() => setStep('reference')}
              className="mt-6 px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Start learning
            </button>
          </div>
        )}

        {/* Reference material */}
        {step === 'reference' && (
          <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
            <h1 className="font-heading text-2xl font-bold text-foreground-950">Reference material</h1>
            <p className="mt-2 text-foreground-600">Read through these key points before the quiz.</p>

            <div className="mt-6 space-y-6">
              {lesson.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-heading font-semibold text-foreground-950 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-primary-100 text-primary-700 flex items-center justify-center text-sm shrink-0">
                      <i className="ri-file-text-line"></i>
                    </span>
                    {section.heading}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {section.points.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground-700">
                        <i className="ri-checkbox-blank-circle-fill text-[6px] text-secondary-500 mt-1.5 shrink-0"></i>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setStep('info')}
                className="px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 whitespace-nowrap"
              >
                <i className="ri-arrow-left-line mr-1"></i>Back
              </button>
              <button
                onClick={startQuiz}
                className="px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                Take the quiz
              </button>
            </div>
          </div>
        )}

        {/* Quiz */}
        {step === 'quiz' && currentQ && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-foreground-600">
                Question {currentIdx + 1} of {questions.length}
              </span>
              <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                {lesson.title}
              </span>
            </div>
            <div className="h-2 rounded-full bg-background-100 overflow-hidden mb-6">
              <div
                className="h-full bg-primary-500 transition-all"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
              <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground-950">
                {currentQ.q}
              </h2>
              <div className="mt-6 space-y-3">
                {currentQ.options.map((opt, i) => {
                  const selected = answers[currentIdx] === i;
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        setAnswers((prev) => {
                          const next = [...prev];
                          next[currentIdx] = i;
                          return next;
                        });
                      }}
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
                    if (currentIdx < questions.length - 1) {
                      setCurrentIdx((i) => i + 1);
                    } else {
                      finishQuiz();
                    }
                  }}
                  disabled={answers[currentIdx] === -1 || saving}
                  className="px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {currentIdx === questions.length - 1
                    ? saving
                      ? 'Finishing...'
                      : 'Finish'
                    : 'Next'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Done */}
        {step === 'done' && (
          <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8 text-center">
            <span className="w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center mx-auto">
              <i className="ri-checkbox-circle-line text-3xl"></i>
            </span>
            <h1 className="mt-4 font-heading text-2xl font-bold text-foreground-950">
              Lesson complete!
            </h1>
            <p className="mt-2 text-foreground-600">
              You got {correctCount} out of {questions.length} correct ({scorePct}%).
            </p>

            <div className="mt-6 inline-flex items-center gap-3 rounded-lg bg-background-50 border border-background-200 px-6 py-4">
              <span className="text-3xl font-bold text-primary-600">{scorePct}%</span>
              <span className="text-sm text-foreground-600 text-left">
                {scorePct >= 80
                  ? 'Great work — you\u2019ve mastered this.'
                  : scorePct >= 60
                    ? 'Nice one — review the tricky bits and retry.'
                    : 'Good effort — re-read the material and try again.'}
              </span>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/plan"
                className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                Back to study plan
              </Link>
              <button
                onClick={() => {
                  setStep('info');
                  setAnswers(new Array(questions.length).fill(-1));
                  setCurrentIdx(0);
                }}
                className="px-6 py-3 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 whitespace-nowrap"
              >
                Review again
              </button>
            </div>
          </div>
        )}

        {error && step !== 'info' && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3">
            {error}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}