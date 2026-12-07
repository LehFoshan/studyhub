import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getCurriculumMap } from '@/data/curriculum';
import { computeStreak, getEnrolledSubjects, toISODate } from '@/lib/plan';
import { isDue, type ReviewCard } from '@/lib/spacedRepetition';

type Profile = { id: string; display_name: string | null; level: string };
type Subject = {
  id: number;
  code: string;
  name: string;
  level: string;
  is_mandatory: boolean;
};
type UserSubject = { subject_id: number; level: string; tier: number | null; exam_board: string | null };
type TopicProgress = {
  subject_code: string;
  topic_index: number;
  quiz_score: number | null;
  quiz_total: number | null;
  mastered: boolean;
};
type Diagnostic = { subject_id: number; score: number; self_rating: number };
type PracticeRow = {
  id: number;
  mode: string;
  subject_codes: string[];
  correct: number;
  total: number;
  duration_seconds: number;
  created_at: string;
};

type Mode = 'cram' | 'daily';

export default function Practice() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialMode = params.get('mode') === 'daily' ? 'daily' : 'cram';

  const [mode, setMode] = useState<Mode>(initialMode);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubject[]>([]);
  const [progress, setProgress] = useState<TopicProgress[]>([]);
  const [diagnostics, setDiagnostics] = useState<Diagnostic[]>([]);
  const [sessions, setSessions] = useState<PracticeRow[]>([]);
  const [reviews, setReviews] = useState<ReviewCard[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [cramSubject, setCramSubject] = useState('mixed');
  const [cramCount, setCramCount] = useState(12);
  const [cramMinutes, setCramMinutes] = useState(8);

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
      const [profRes, subjRes, usRes, progRes, diagRes, sessRes, revRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user!.id).maybeSingle(),
        supabase.from('subjects').select('*').order('sort_order'),
        supabase.from('user_subjects').select('*').eq('user_id', user!.id),
        supabase.from('topic_progress').select('*').eq('user_id', user!.id),
        supabase.from('diagnostic_results').select('*').eq('user_id', user!.id),
        supabase
          .from('practice_sessions')
          .select('*')
          .eq('user_id', user!.id)
          .order('created_at', { ascending: false })
          .limit(12),
        supabase.from('flashcard_reviews').select('*').eq('user_id', user!.id),
      ]);
      if (profRes.error) throw profRes.error;
      if (subjRes.error) throw subjRes.error;
      if (usRes.error) throw usRes.error;
      if (progRes.error) throw progRes.error;
      if (diagRes.error) throw diagRes.error;
      if (sessRes.error) throw sessRes.error;
      if (revRes.error) throw revRes.error;

      setProfile(profRes.data as Profile);
      setSubjects((subjRes.data as Subject[]) ?? []);
      setUserSubjects((usRes.data as UserSubject[]) ?? []);
      setProgress((progRes.data as TopicProgress[]) ?? []);
      setDiagnostics((diagRes.data as Diagnostic[]) ?? []);
      setSessions((sessRes.data as PracticeRow[]) ?? []);
      setReviews((revRes.data as ReviewCard[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load your practice hub.');
    } finally {
      setLoading(false);
    }
  }

  const enrolled = useMemo(
    () => getEnrolledSubjects(profile, subjects, userSubjects),
    [profile, subjects, userSubjects]
  );

  const curriculum = getCurriculumMap();

  // Weakest-first subject ranking used for personal recommendations.
  const subjectRanking = useMemo(() => {
    const scoreMap: Record<string, { sum: number; n: number }> = {};
    progress.forEach((row) => {
      if (!row.quiz_total) return;
      const pct = ((row.quiz_score ?? 0) / row.quiz_total) * 100;
      const entry = scoreMap[row.subject_code] ?? { sum: 0, n: 0 };
      entry.sum += pct;
      entry.n += 1;
      scoreMap[row.subject_code] = entry;
    });

    const diagMap: Record<number, number> = {};
    diagnostics.forEach((d) => {
      diagMap[d.subject_id] = Math.round(d.score * 0.6 + ((d.self_rating - 1) / 4) * 100 * 0.4);
    });

    return enrolled
      .map((s) => {
        const quiz = scoreMap[s.code];
        const pct = quiz && quiz.n > 0 ? Math.round(quiz.sum / quiz.n) : diagMap[s.id] ?? null;
        return { ...s, pct };
      })
      .sort((a, b) => {
        if (a.pct == null && b.pct == null) return 0;
        if (a.pct == null) return 1;
        if (b.pct == null) return -1;
        return a.pct - b.pct;
      });
  }, [enrolled, progress, diagnostics]);

  const weakest = subjectRanking.find((s) => s.pct != null) ?? subjectRanking[0];
  const dueCards = reviews.filter((r) => isDue(r)).length;

  const stats = useMemo(() => {
    const totalTests = sessions.length;
    const totalCorrect = sessions.reduce((n, s) => n + s.correct, 0);
    const totalQuestions = sessions.reduce((n, s) => n + s.total, 0);
    const accuracy = totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const streak = computeStreak(sessions.map((s) => s.created_at.slice(0, 10)));
    return { totalTests, accuracy, streak };
  }, [sessions]);

  const week = useMemo(() => {
    const counts: { label: string; iso: string; count: number }[] = [];
    const today = new Date();
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const iso = toISODate(d);
      counts.push({
        label: d.toLocaleDateString('en-GB', { weekday: 'short' }).charAt(0),
        iso,
        count: sessions.filter((s) => s.created_at.slice(0, 10) === iso).length,
      });
    }
    return counts;
  }, [sessions]);

  const maxWeek = Math.max(1, ...week.map((w) => w.count));

  function startSession() {
    const query = new URLSearchParams();
    query.set('mode', mode);
    if (mode === 'cram') {
      if (cramSubject !== 'mixed') query.set('subject', cramSubject);
      query.set('count', String(cramCount));
      query.set('minutes', String(cramMinutes));
    } else {
      query.set('count', '10');
    }
    navigate(`/practice/session?${query.toString()}`);
  }

  const firstName =
    profile?.display_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';
  const levelLabel = profile?.level === 'a_level' ? 'A Level' : 'IGCSE';

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Loading your practice hub...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-100 text-accent-800 text-xs font-semibold">
              <i className="ri-flashlight-line"></i>
              Practice lab · {levelLabel}
            </span>
            <h1 className="mt-3 font-heading text-3xl md:text-4xl font-extrabold text-foreground-950">
              Hi {firstName}, ready to practise?
            </h1>
            <p className="mt-2 text-foreground-600 max-w-2xl">
              Two ways to get sharper: a fast timed <strong>cram test</strong> before an exam, or a
              steady <strong>daily practice</strong> routine that targets your weakest topics.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500 text-white text-sm font-bold whitespace-nowrap self-start">
            <i className="ri-fire-line"></i>
            {stats.streak}-day streak
          </span>
        </div>

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={loadData} className="font-semibold underline whitespace-nowrap ml-3">
              Retry
            </button>
          </div>
        )}

        {/* Personal recommendation */}
        {weakest && (
          <section className="mt-8 rounded-xl border border-accent-200 bg-accent-50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-11 h-11 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                <i className="ri-focus-3-line text-lg"></i>
              </span>
              <div>
                <p className="font-heading font-semibold text-accent-900">
                  Focus next: {weakest.name}
                  {weakest.pct != null && <span className="font-normal"> · {weakest.pct}%</span>}
                </p>
                <p className="text-sm text-accent-800">
                  {weakest.pct != null
                    ? 'Your weakest subject right now — daily practice will weight questions here.'
                    : 'New subject — daily practice will start with the fundamentals.'}
                  {dueCards > 0 && ` ${dueCards} flashcards are also due.`}
                </p>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link
                to={`/learn/${weakest.code}`}
                className="px-4 py-2 rounded-full bg-white border border-accent-300 text-sm font-semibold text-accent-900 hover:bg-accent-100 transition-colors whitespace-nowrap"
              >
                Learn it
              </Link>
              <Link
                to="/flashcards"
                className="px-4 py-2 rounded-full bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-colors whitespace-nowrap"
              >
                Flashcards
              </Link>
            </div>
          </section>
        )}

        {/* Mode chooser */}
        <section className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setMode('cram')}
            className={`text-left rounded-xl border p-5 transition-all ${
              mode === 'cram'
                ? 'border-primary-400 bg-white ring-2 ring-primary-200'
                : 'border-background-200 bg-white hover:border-primary-300'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center">
                <i className="ri-flashlight-line text-2xl"></i>
              </span>
              <span
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  mode === 'cram' ? 'border-primary-500 bg-primary-500' : 'border-background-300'
                }`}
              >
                {mode === 'cram' && <i className="ri-check-line text-white text-sm"></i>}
              </span>
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-foreground-950">Cram test</h2>
            <p className="mt-1 text-sm text-foreground-600">
              A timed, rapid-fire sprint across one subject or everything at once. Perfect the day
              before an exam.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-foreground-500">
              <span className="inline-flex items-center gap-1 bg-background-100 px-2.5 py-1 rounded-full">
                <i className="ri-timer-line"></i>5–12 min
              </span>
              <span className="inline-flex items-center gap-1 bg-background-100 px-2.5 py-1 rounded-full">
                <i className="ri-question-line"></i>10–15 questions
              </span>
              <span className="inline-flex items-center gap-1 bg-background-100 px-2.5 py-1 rounded-full">
                <i className="ri-flashlight-line"></i>Instant scoring
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMode('daily')}
            className={`text-left rounded-xl border p-5 transition-all ${
              mode === 'daily'
                ? 'border-secondary-400 bg-white ring-2 ring-secondary-200'
                : 'border-background-200 bg-white hover:border-secondary-300'
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="w-12 h-12 rounded-xl bg-secondary-100 text-secondary-700 flex items-center justify-center">
                <i className="ri-calendar-check-line text-2xl"></i>
              </span>
              <span
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  mode === 'daily' ? 'border-secondary-500 bg-secondary-500' : 'border-background-300'
                }`}
              >
                {mode === 'daily' && <i className="ri-check-line text-white text-sm"></i>}
              </span>
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-foreground-950">
              Daily practice
            </h2>
            <p className="mt-1 text-sm text-foreground-600">
              A short, untimed set mixed across your subjects. Questions adapt to your quiz history,
              so weak topics come up more often.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-foreground-500">
              <span className="inline-flex items-center gap-1 bg-background-100 px-2.5 py-1 rounded-full">
                <i className="ri-repeat-line"></i>10 questions
              </span>
              <span className="inline-flex items-center gap-1 bg-background-100 px-2.5 py-1 rounded-full">
                <i className="ri-brain-line"></i>Adaptive
              </span>
              <span className="inline-flex items-center gap-1 bg-background-100 px-2.5 py-1 rounded-full">
                <i className="ri-fire-line"></i>Streak-friendly
              </span>
            </div>
          </button>
        </section>

        {/* Setup */}
        <section className="mt-4 rounded-xl border border-background-200 bg-white p-5 md:p-6">
          {mode === 'cram' ? (
            <>
              <div className="flex items-center gap-2">
                <i className="ri-settings-3-line text-primary-600"></i>
                <h3 className="font-heading font-semibold text-foreground-950">Set up your cram test</h3>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-foreground-700 mb-2">Subject</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setCramSubject('mixed')}
                      className={`px-4 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-colors ${
                        cramSubject === 'mixed'
                          ? 'bg-primary-500 border-primary-500 text-white'
                          : 'border-background-300 text-foreground-700 hover:border-primary-400'
                      }`}
                    >
                      Mixed
                    </button>
                    {enrolled.map((s) => (
                      <button
                        key={s.code}
                        type="button"
                        onClick={() => setCramSubject(s.code)}
                        className={`px-4 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-colors ${
                          cramSubject === s.code
                            ? 'bg-primary-500 border-primary-500 text-white'
                            : 'border-background-300 text-foreground-700 hover:border-primary-400'
                        }`}
                      >
                        {s.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <p className="text-sm font-medium text-foreground-700 mb-2">Questions</p>
                    <div className="flex flex-wrap gap-2">
                      {[10, 12, 15].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setCramCount(n)}
                          className={`px-4 py-2 rounded-full text-sm font-semibold border whitespace-nowrap transition-colors ${
                            cramCount === n
                              ? 'bg-secondary-500 border-secondary-500 text-white'
                              : 'border-background-300 text-foreground-700 hover:border-secondary-400'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground-700 mb-2">Time limit</p>
                    <div className="flex flex-wrap gap-2">
                      {[5, 8, 12].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setCramMinutes(m)}
                          className={`px-4 py-2 rounded-full text-sm font-semibold border whitespace-nowrap transition-colors ${
                            cramMinutes === m
                              ? 'bg-accent-500 border-accent-500 text-white'
                              : 'border-background-300 text-foreground-700 hover:border-accent-400'
                          }`}
                        >
                          {m} min
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <i className="ri-settings-3-line text-secondary-600"></i>
                <h3 className="font-heading font-semibold text-foreground-950">Your daily set</h3>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-background-50 border border-background-200 p-4">
                  <p className="text-xs text-foreground-500">Subjects included</p>
                  <p className="mt-1 font-heading font-bold text-foreground-950">
                    {enrolled.length} enrolled
                  </p>
                </div>
                <div className="rounded-lg bg-background-50 border border-background-200 p-4">
                  <p className="text-xs text-foreground-500">Questions</p>
                  <p className="mt-1 font-heading font-bold text-foreground-950">10, adaptive</p>
                </div>
                <div className="rounded-lg bg-background-50 border border-background-200 p-4">
                  <p className="text-xs text-foreground-500">Weakest focus</p>
                  <p className="mt-1 font-heading font-bold text-foreground-950 truncate">
                    {weakest?.name ?? 'Pick subjects first'}
                  </p>
                </div>
              </div>
            </>
          )}

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-foreground-500">
              {mode === 'cram'
                ? `About ${cramCount} questions in ${cramMinutes} minutes. Answers are scored instantly.`
                : 'No timer, no pressure. Answer at your own pace and see explanations as you go.'}
            </p>
            <button
              type="button"
              onClick={startSession}
              disabled={enrolled.length === 0}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary-500 text-white text-sm font-bold hover:bg-primary-600 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className={mode === 'cram' ? 'ri-flashlight-line' : 'ri-play-circle-line'}></i>
              {mode === 'cram' ? 'Start cram test' : 'Start daily practice'}
            </button>
          </div>
        </section>

        {enrolled.length === 0 && (
          <div className="mt-4 rounded-lg border border-dashed border-background-300 bg-background-50 p-6 text-center">
            <p className="text-sm text-foreground-600">
              Choose your subjects first so we can build your question sets.
            </p>
            <Link
              to="/subjects"
              className="mt-3 inline-flex px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Choose subjects
            </Link>
          </div>
        )}

        {/* Stats + activity */}
        <section className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-xl border border-background-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-semibold text-foreground-950">Last 7 days</h2>
              <span className="text-xs text-foreground-500">{stats.totalTests} sessions total</span>
            </div>
            <div className="mt-5 flex items-end justify-between gap-2 h-28">
              {week.map((d) => (
                <div key={d.iso} className="flex-1 flex flex-col items-center justify-end gap-2 h-full">
                  <span className="text-xs font-semibold text-foreground-600">{d.count || ''}</span>
                  <div
                    className={`w-full max-w-[42px] rounded-t-md transition-all ${
                      d.count > 0 ? 'bg-primary-500' : 'bg-background-100'
                    }`}
                    style={{ height: `${Math.max(8, (d.count / maxWeek) * 80)}%` }}
                  ></div>
                  <span className="text-[11px] font-medium text-foreground-400">{d.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-background-200 bg-white p-5 flex flex-col justify-between">
            <div>
              <h2 className="font-heading font-semibold text-foreground-950">Accuracy</h2>
              <p className="mt-1 text-xs text-foreground-500">Across your recent sessions</p>
            </div>
            <div className="mt-4">
              <p className="font-heading text-4xl font-extrabold text-foreground-950">
                {stats.accuracy}%
              </p>
              <div className="mt-3 h-2 rounded-full bg-background-100 overflow-hidden">
                <div
                  className="h-full bg-secondary-500 transition-all"
                  style={{ width: `${stats.accuracy}%` }}
                ></div>
              </div>
            </div>
            <p className="mt-4 text-xs text-foreground-500">
              {stats.totalTests === 0
                ? 'Your first practice session sets the baseline.'
                : 'Keep the streak going — little and often beats one big session.'}
            </p>
          </div>
        </section>

        {/* Recent sessions */}
        <section className="mt-8">
          <h2 className="font-heading text-xl font-bold text-foreground-950">Recent practice</h2>
          {sessions.length === 0 ? (
            <div className="mt-3 rounded-lg border border-dashed border-background-300 bg-background-50 p-8 text-center">
              <i className="ri-history-line text-2xl text-foreground-400"></i>
              <p className="mt-2 text-sm text-foreground-600">
                No sessions yet. Your results will appear here so you can see yourself improve.
              </p>
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sessions.slice(0, 6).map((s) => {
                const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
                return (
                  <div
                    key={s.id}
                    className="rounded-lg border border-background-200 bg-white p-4 flex items-center gap-4"
                  >
                    <span
                      className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                        s.mode === 'cram'
                          ? 'bg-primary-100 text-primary-700'
                          : 'bg-secondary-100 text-secondary-700'
                      }`}
                    >
                      <i className={s.mode === 'cram' ? 'ri-flashlight-line' : 'ri-calendar-check-line'}></i>
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground-900 capitalize">
                        {s.mode === 'cram' ? 'Cram test' : 'Daily practice'}
                      </p>
                      <p className="text-xs text-foreground-500 truncate">
                        {new Date(s.created_at).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                        })}{' '}
                        · {s.correct}/{s.total} correct
                      </p>
                    </div>
                    <span
                      className={`text-sm font-bold whitespace-nowrap ${
                        pct >= 70 ? 'text-primary-700' : pct >= 40 ? 'text-accent-700' : 'text-foreground-500'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}