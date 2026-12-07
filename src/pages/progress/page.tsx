import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import WeeklyRecapCard from '@/components/feature/WeeklyRecapCard';
import { getCurriculumMap } from '@/data/curriculum';
import { computeStreak } from '@/lib/plan';
import { isDue, type ReviewCard } from '@/lib/spacedRepetition';

type Subject = { id: number; code: string; name: string };

type TopicProgress = {
  subject_code: string;
  topic_index: number;
  quiz_score: number | null;
  quiz_total: number | null;
  mastered: boolean;
  updated_at?: string | null;
};

type CheckRow = { check_date: string; subject_code: string };
type PracticeRow = {
  correct: number;
  total: number;
  created_at: string;
  mode?: string | null;
};

export default function Progress() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [progress, setProgress] = useState<TopicProgress[]>([]);
  const [reviews, setReviews] = useState<ReviewCard[]>([]);
  const [checks, setChecks] = useState<CheckRow[]>([]);
  const [practice, setPractice] = useState<PracticeRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const curriculum = getCurriculumMap();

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
      const [subjRes, progRes, revRes] = await Promise.all([
        supabase.from('subjects').select('id, code, name').order('sort_order'),
        supabase.from('topic_progress').select('*').eq('user_id', user!.id),
        supabase.from('flashcard_reviews').select('*').eq('user_id', user!.id),
      ]);
      const [checksRes, practiceRes] = await Promise.all([
        supabase
          .from('calendar_checks')
          .select('check_date, subject_code')
          .eq('user_id', user!.id),
        supabase
          .from('practice_sessions')
          .select('correct, total, created_at, mode')
          .eq('user_id', user!.id),
      ]);

      if (subjRes.error) throw subjRes.error;
      if (progRes.error) throw progRes.error;
      if (revRes.error) throw revRes.error;
      if (checksRes.error) throw checksRes.error;
      if (practiceRes.error) throw practiceRes.error;

      setSubjects((subjRes.data as Subject[]) ?? []);
      setProgress((progRes.data as TopicProgress[]) ?? []);
      setReviews((revRes.data as ReviewCard[]) ?? []);
      setChecks((checksRes.data as CheckRow[]) ?? []);
      setPractice((practiceRes.data as PracticeRow[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load your progress.');
    } finally {
      setLoading(false);
    }
  }

  const stats = useMemo(() => {
    const totalTopics = Object.values(curriculum).reduce((n, c) => n + c.topics.length, 0);
    const mastered = progress.filter((p) => p.mastered).length;
    const quizzes = progress.filter((p) => p.quiz_total);
    const avgScore = quizzes.length
      ? Math.round(
          quizzes.reduce((n, p) => n + ((p.quiz_score ?? 0) / (p.quiz_total || 1)) * 100, 0) /
            quizzes.length
        )
      : 0;
    const dueNow = reviews.filter((r) => isDue(r)).length;
    const learnedCards = reviews.filter((r) => r.reps >= 2).length;
    return { totalTopics, mastered, quizzes: quizzes.length, avgScore, dueNow, learnedCards, cards: reviews.length };
  }, [progress, reviews, curriculum]);

  const perSubject = useMemo(() => {
    return subjects
      .filter((s) => curriculum[s.code])
      .map((s) => {
        const topics = curriculum[s.code].topics;
        const rows = progress.filter((p) => p.subject_code === s.code);
        const mastered = rows.filter((r) => r.mastered).length;
        const started = rows.length;
        const pct = topics.length ? Math.round((mastered / topics.length) * 100) : 0;
        return { subject: s, total: topics.length, mastered, started, pct, topics, rows };
      })
      .filter((x) => x.started > 0 || x.mastered > 0);
  }, [subjects, progress, curriculum]);

  const topSubjects = useMemo(
    () => [...perSubject].sort((a, b) => b.pct - a.pct || b.mastered - a.mastered).slice(0, 6),
    [perSubject]
  );

  const streak = useMemo(
    () =>
      computeStreak([
        ...checks.map((c) => c.check_date),
        ...practice.map((p) => p.created_at.slice(0, 10)),
      ]),
    [checks, practice]
  );

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Loading your progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              My progress
            </h1>
            <p className="mt-2 text-foreground-600">
              Everything you&apos;ve studied — topics mastered, quiz scores and cards learned.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/learn"
              className="px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              <i className="ri-book-open-line mr-1"></i>Learn
            </Link>
            <Link
              to="/flashcards"
              className="px-4 py-2 rounded-full bg-secondary-500 text-white text-sm font-semibold hover:bg-secondary-600 transition-colors whitespace-nowrap"
            >
              <i className="ri-stack-line mr-1"></i>Flashcards
            </Link>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={loadData} className="font-semibold underline whitespace-nowrap ml-3">
              Retry
            </button>
          </div>
        )}

        {/* Stat cards */}
        <section className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: 'ri-checkbox-circle-line',
              tone: 'bg-primary-100 text-primary-700',
              value: `${stats.mastered}/${stats.totalTopics}`,
              label: 'Topics mastered',
            },
            {
              icon: 'ri-question-answer-line',
              tone: 'bg-accent-100 text-accent-700',
              value: stats.quizzes,
              label: 'Quizzes taken',
            },
            {
              icon: 'ri-percent-line',
              tone: 'bg-secondary-100 text-secondary-700',
              value: `${stats.avgScore}%`,
              label: 'Average quiz score',
            },
            {
              icon: 'ri-stack-line',
              tone: 'bg-primary-100 text-primary-700',
              value: stats.cards,
              label: 'Cards in rotation',
            },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-background-200 bg-white p-5">
              <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.tone}`}>
                <i className={`${s.icon} text-lg`}></i>
              </span>
              <p className="mt-3 font-heading text-2xl font-bold text-foreground-950">{s.value}</p>
              <p className="text-sm text-foreground-500">{s.label}</p>
            </div>
          ))}
        </section>

        {/* Weekly recap */}
        <section className="mt-6">
          <WeeklyRecapCard
            checks={checks}
            practice={practice}
            mastery={progress.map((p) => ({
              updated_at: p.updated_at ?? '',
              mastered: p.mastered,
            }))}
            streak={streak}
          />
        </section>

        {/* Review reminder */}
        {stats.dueNow > 0 && (
          <div className="mt-6 rounded-lg border border-accent-200 bg-accent-50 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center">
                <i className="ri-alarm-line text-lg"></i>
              </span>
              <div>
                <p className="font-heading font-semibold text-accent-900">
                  {stats.dueNow} flashcards due for review
                </p>
                <p className="text-sm text-accent-800">
                  A quick daily review is the fastest way to remember more.
                </p>
              </div>
            </div>
            <Link
              to="/flashcards"
              className="px-5 py-2.5 rounded-full bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-colors whitespace-nowrap text-center"
            >
              Review now
            </Link>
          </div>
        )}

        {/* Per-subject mastery */}
        <section className="mt-10">
          <h2 className="font-heading text-xl font-bold text-foreground-950">Mastery by subject</h2>

          {perSubject.length === 0 ? (
            <div className="mt-4 rounded-lg border border-dashed border-background-300 bg-background-50 p-10 text-center">
              <i className="ri-line-chart-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                You haven&apos;t started any topics yet.
              </p>
              <Link
                to="/learn"
                className="mt-4 inline-flex px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                Start learning
              </Link>
            </div>
          ) : (
            <>
              {/* Top subjects */}
              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-5">
                {perSubject.map((x) => (
                  <div key={x.subject.id} className="rounded-lg border border-background-200 bg-white p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
                          <i className="ri-book-open-line"></i>
                        </span>
                        <div>
                          <h3 className="font-heading font-semibold text-foreground-950">
                            {x.subject.name}
                          </h3>
                          <p className="text-xs text-foreground-500">
                            {x.mastered} of {x.total} topics mastered
                          </p>
                        </div>
                      </div>
                      <span className="font-heading text-lg font-bold text-foreground-950">{x.pct}%</span>
                    </div>

                    <div className="mt-4 h-2 rounded-full bg-background-100 overflow-hidden">
                      <div
                        className="h-full bg-primary-500 transition-all"
                        style={{ width: `${x.pct}%` }}
                      ></div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {x.topics.map((t, i) => {
                        const row = x.rows.find((r) => r.topic_index === i);
                        const isMastered = !!row?.mastered;
                        return (
                          <Link
                            key={i}
                            to={`/learn/${x.subject.code}/${i}`}
                            title={t.title}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                              isMastered
                                ? 'bg-primary-100 text-primary-800'
                                : row
                                  ? 'bg-secondary-100 text-secondary-800'
                                  : 'bg-background-100 text-foreground-500 hover:bg-background-200'
                            }`}
                          >
                            <i
                              className={`mr-1 ${
                                isMastered
                                  ? 'ri-checkbox-circle-fill'
                                  : row
                                    ? 'ri-loader-2-line'
                                    : 'ri-circle-line'
                              }`}
                            ></i>
                            {t.title.length > 22 ? `${t.title.slice(0, 22)}…` : t.title}
                          </Link>
                        );
                      })}
                    </div>

                    <Link
                      to={`/learn/${x.subject.code}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800"
                    >
                      Continue studying <i className="ri-arrow-right-line"></i>
                    </Link>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm text-foreground-500">
                Legend:{' '}
                <span className="inline-flex items-center gap-1 text-primary-800">
                  <i className="ri-checkbox-circle-fill"></i>mastered
                </span>{' '}
                ·{' '}
                <span className="inline-flex items-center gap-1 text-secondary-800">
                  <i className="ri-loader-2-line"></i>in progress
                </span>{' '}
                ·{' '}
                <span className="inline-flex items-center gap-1 text-foreground-500">
                  <i className="ri-circle-line"></i>not started
                </span>
              </p>
            </>
          )}
        </section>

        {/* Suggested next */}
        {topSubjects.length > 0 && (
          <section className="mt-10 rounded-lg border border-background-200 bg-white p-6">
            <h2 className="font-heading font-semibold text-lg text-foreground-950">
              Weakest subjects
            </h2>
            <p className="mt-1 text-sm text-foreground-600">
              These have the most room to improve — a great place to focus next.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[...perSubject]
                .sort((a, b) => a.pct - b.pct)
                .slice(0, 3)
                .map((x) => (
                  <Link
                    key={x.subject.id}
                    to={`/learn/${x.subject.code}`}
                    className="px-4 py-2 rounded-full bg-accent-50 border border-accent-200 text-sm font-medium text-accent-900 hover:bg-accent-100 whitespace-nowrap"
                  >
                    {x.subject.name} · {x.pct}%
                  </Link>
                ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}