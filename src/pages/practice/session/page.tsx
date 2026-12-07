import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import {
  formatClock,
  pickCram,
  pickDaily,
  type PoolQuestion,
  type TopicScore,
} from '@/lib/practice';
import { getEnrolledSubjects, type ProfileLike, type SubjectRow, type UserSubjectRow } from '@/lib/plan';
import SessionResults from '@/pages/practice/components/SessionResults';

type Mode = 'cram' | 'daily';

export default function PracticeSession() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const mode: Mode = params.get('mode') === 'daily' ? 'daily' : 'cram';
  const subjectParam = params.get('subject');
  const requestedCount = Number(params.get('count')) || (mode === 'cram' ? 12 : 10);
  const totalCount = Math.min(25, Math.max(5, requestedCount));
  const minutes = Math.min(30, Math.max(1, Number(params.get('minutes')) || 8));

  const [questions, setQuestions] = useState<PoolQuestion[]>([]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);
  const [duration, setDuration] = useState(0);
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const [enrolledCodes, setEnrolledCodes] = useState<string[]>([]);
  const [progress, setProgress] = useState<TopicScore[]>([]);
  const [ready, setReady] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const answersRef = useRef<number[]>([]);
  const finishedRef = useRef(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading]);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [profRes, subjRes, usRes, progRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user!.id).maybeSingle(),
        supabase.from('subjects').select('*').order('sort_order'),
        supabase.from('user_subjects').select('*').eq('user_id', user!.id),
        supabase.from('topic_progress').select('*').eq('user_id', user!.id),
      ]);
      if (profRes.error) throw profRes.error;
      if (subjRes.error) throw subjRes.error;
      if (usRes.error) throw usRes.error;
      if (progRes.error) throw progRes.error;

      const enrolled = getEnrolledSubjects(
        profRes.data as ProfileLike,
        (subjRes.data as SubjectRow[]) ?? [],
        (usRes.data as UserSubjectRow[]) ?? []
      );
      setEnrolledCodes(enrolled.map((s) => s.code));
      setProgress((progRes.data as TopicScore[]) ?? []);
      setReady(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to build your practice set.');
    } finally {
      setLoading(false);
    }
  }

  // Build a fresh set whenever we start or retry.
  useEffect(() => {
    if (!ready) return;
    const codes = mode === 'cram' && subjectParam ? [subjectParam] : enrolledCodes;
    const nextQuestions =
      mode === 'cram'
        ? pickCram(codes, totalCount)
        : pickDaily(codes, progress, totalCount);

    setQuestions(nextQuestions);
    setAnswers(new Array(nextQuestions.length).fill(-1));
    answersRef.current = new Array(nextQuestions.length).fill(-1);
    setIndex(0);
    setFinished(false);
    finishedRef.current = false;
    setSaved(false);
    setDuration(0);
    setTimeLeft(minutes * 60);
    setStartedAt(Date.now());
  }, [ready, attempt, mode, subjectParam, enrolledCodes, progress, totalCount, minutes]);

  const questionsRef = useRef<PoolQuestion[]>([]);
  questionsRef.current = questions;

  function finish() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFinished(true);

    const elapsed = Math.round((Date.now() - startedAt) / 1000);
    setDuration(elapsed);

    const current = answersRef.current;
    const total = questionsRef.current.length;
    const correct = questionsRef.current.reduce(
      (n, q, i) => (current[i] === q.answer ? n + 1 : n),
      0
    );

    const codes = Array.from(new Set(questionsRef.current.map((q) => q.subjectCode)));

    (async () => {
      try {
        const { error: insertError } = await supabase.from('practice_sessions').insert({
          user_id: user!.id,
          mode,
          subject_codes: codes,
          correct,
          total,
          duration_seconds: elapsed,
        });
        setSaved(!insertError);
      } catch {
        setSaved(false);
      }
    })();
  }

  const finishRef = useRef(finish);
  finishRef.current = finish;

  // Countdown for cram tests.
  useEffect(() => {
    if (mode !== 'cram' || finished || questions.length === 0) return undefined;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          finishRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, finished, questions.length]);

  // Fast auto-advance between cram questions.
  const advanceTimer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
    },
    []
  );

  function selectAnswer(optionIndex: number) {
    if (finished || answers[index] !== -1) return;
    const next = [...answers];
    next[index] = optionIndex;
    setAnswers(next);
    answersRef.current = next;

    if (mode === 'cram') {
      if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
      advanceTimer.current = window.setTimeout(() => {
        if (index < questions.length - 1) {
          setIndex((i) => i + 1);
        } else {
          finishRef.current();
        }
      }, 700);
    }
  }

  function nextQuestion() {
    if (answers[index] === -1) return;
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
    } else {
      finish();
    }
  }

  function retry() {
    setAttempt((a) => a + 1);
  }

  const current = questions[index];
  const answered = !!current && answers[index] !== -1;
  const progressPct = questions.length ? ((index + 1) / questions.length) * 100 : 0;

  const subjectLabel = useMemo(() => {
    if (mode === 'cram') {
      return subjectParam
        ? questions[0]?.subjectName ?? 'Cram test'
        : 'Mixed subjects';
    }
    return 'Adaptive · all subjects';
  }, [mode, subjectParam, questions]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Preparing your questions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 md:px-6 py-16 text-center">
          <i className="ri-error-warning-line text-4xl text-accent-500"></i>
          <h1 className="mt-3 font-heading text-xl font-bold text-foreground-950">
            We couldn&apos;t build your practice set
          </h1>
          <p className="mt-2 text-sm text-foreground-600">{error}</p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={loadData}
              className="px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Retry
            </button>
            <Link
              to="/practice"
              className="px-5 py-2.5 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              Back to practice
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 md:px-6 py-16 text-center">
          <span className="w-14 h-14 mx-auto rounded-2xl bg-background-100 text-foreground-500 flex items-center justify-center">
            <i className="ri-question-answer-line text-2xl"></i>
          </span>
          <h1 className="mt-4 font-heading text-xl font-bold text-foreground-950">
            No questions available yet
          </h1>
          <p className="mt-2 text-sm text-foreground-600">
            Choose your subjects first, then come back and we&apos;ll build a practice set from your
            syllabus topics.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/subjects"
              className="px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Choose subjects
            </Link>
            <Link
              to="/practice"
              className="px-5 py-2.5 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              Back to practice
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {finished ? (
          <SessionResults
            questions={questions}
            answers={answers}
            mode={mode}
            durationSeconds={duration}
            saved={saved}
            onRetry={retry}
          />
        ) : (
          <>
            {/* Top bar */}
            <div className="flex items-center justify-between gap-3">
              <Link
                to="/practice"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
              >
                <i className="ri-arrow-left-line"></i>
                Exit practice
              </Link>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                  mode === 'cram'
                    ? 'bg-primary-100 text-primary-800'
                    : 'bg-secondary-100 text-secondary-800'
                }`}
              >
                <i className={mode === 'cram' ? 'ri-flashlight-line' : 'ri-calendar-check-line'}></i>
                {subjectLabel}
              </span>
            </div>

            {/* Progress + timer */}
            <div className="mt-5 flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs font-medium text-foreground-500 mb-1.5">
                  <span>
                    Question {index + 1} of {questions.length}
                  </span>
                  <span>{Math.round((index / questions.length) * 100)}% done</span>
                </div>
                <div className="h-2 rounded-full bg-background-200 overflow-hidden">
                  <div
                    className="h-full bg-primary-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  ></div>
                </div>
              </div>
              {mode === 'cram' && (
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-mono text-sm font-bold whitespace-nowrap ${
                    timeLeft <= 60
                      ? 'bg-accent-100 text-accent-800 animate-pulse'
                      : 'bg-white border border-background-200 text-foreground-800'
                  }`}
                >
                  <i className="ri-timer-line"></i>
                  {formatClock(timeLeft)}
                </div>
              )}
            </div>

            {/* Question card */}
            <section className="mt-6 rounded-xl border border-background-200 bg-white p-6 md:p-8 animate-fade-in">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-background-100 text-xs font-semibold text-foreground-700">
                  {current.subjectName}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-secondary-100 text-xs font-medium text-secondary-800">
                  {current.topic}
                </span>
              </div>

              <h1 className="mt-4 font-heading text-lg md:text-xl font-semibold leading-relaxed text-foreground-950">
                {current.q}
              </h1>

              <div className="mt-6 space-y-2.5">
                {current.options.map((option, i) => {
                  const chosen = answers[index] === i;
                  const correctOption = i === current.answer;
                  let tone = 'border-background-300 text-foreground-700 hover:border-primary-300';
                  if (answered) {
                    if (correctOption) tone = 'border-primary-500 bg-primary-50 text-foreground-900';
                    else if (chosen) tone = 'border-accent-500 bg-accent-50 text-foreground-900';
                    else tone = 'border-background-200 text-foreground-400';
                  }
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => selectAnswer(i)}
                      disabled={answered}
                      className={`w-full text-left rounded-lg border px-4 py-3.5 text-sm transition-colors flex items-start gap-3 ${tone} ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                          answered && correctOption
                            ? 'bg-primary-500 text-white'
                            : answered && chosen
                              ? 'bg-accent-500 text-white'
                              : 'bg-background-100 text-foreground-600'
                        }`}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="flex-1">{option}</span>
                      {answered && correctOption && (
                        <i className="ri-check-line text-primary-600 mt-0.5"></i>
                      )}
                      {answered && chosen && !correctOption && (
                        <i className="ri-close-line text-accent-600 mt-0.5"></i>
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  className={`mt-5 rounded-lg px-4 py-3 text-sm font-medium flex items-center gap-2 animate-fade-in ${
                    answers[index] === current.answer
                      ? 'bg-primary-50 text-primary-800'
                      : 'bg-accent-50 text-accent-800'
                  }`}
                >
                  <i
                    className={
                      answers[index] === current.answer
                        ? 'ri-checkbox-circle-line'
                        : 'ri-lightbulb-line'
                    }
                  ></i>
                  {answers[index] === current.answer
                    ? 'Correct — nice one.'
                    : `Not quite. The answer is ${current.options[current.answer]}.`}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3">
                {mode === 'cram' ? (
                  <>
                    <span className="text-xs text-foreground-500">
                      <i className="ri-flashlight-line mr-1"></i>
                      Auto-advancing — keep the pace up
                    </span>
                    <button
                      type="button"
                      onClick={finish}
                      className="px-4 py-2 rounded-full border border-background-300 text-xs font-semibold text-foreground-600 hover:border-accent-400 hover:text-accent-700 transition-colors whitespace-nowrap"
                    >
                      Finish early
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setIndex((i) => Math.max(0, i - 1))}
                      disabled={index === 0}
                      className="px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      <i className="ri-arrow-left-line mr-1"></i>Back
                    </button>
                    <button
                      type="button"
                      onClick={nextQuestion}
                      disabled={!answered}
                      className="px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                      {index === questions.length - 1 ? 'See results' : 'Next question'}
                      <i className="ri-arrow-right-line ml-1"></i>
                    </button>
                  </>
                )}
              </div>
            </section>

            <p className="mt-4 text-center text-xs text-foreground-400">
              {mode === 'cram'
                ? 'Tip: if you get stuck, pick your best guess and move on — the review at the end explains everything.'
                : 'No timer here. Read carefully; every miss is a chance to learn.'}
            </p>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}