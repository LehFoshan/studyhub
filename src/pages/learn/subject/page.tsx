import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getCurriculum } from '@/data/curriculum';
import { lessons } from '@/data/lessons';

type TopicProgress = {
  topic_index: number;
  video_done: boolean;
  notes_done: boolean;
  quiz_score: number | null;
  quiz_total: number | null;
  mastered: boolean;
};

export default function LearnSubject() {
  const { code } = useParams<{ code: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [progress, setProgress] = useState<TopicProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const curriculum = code ? getCurriculum(code) : undefined;
  const lesson = code ? lessons[code] : undefined;

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading, code]);

  async function loadData() {
    if (!code) return;
    setLoading(true);
    setError('');
    try {
      const progRes = await supabase
        .from('topic_progress')
        .select('*')
        .eq('user_id', user!.id)
        .eq('subject_code', code);
      if (progRes.error) throw progRes.error;
      setProgress((progRes.data as TopicProgress[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load this subject.');
    } finally {
      setLoading(false);
    }
  }

  const progressMap = useMemo(() => {
    const map = new Map<number, TopicProgress>();
    progress.forEach((p) => map.set(p.topic_index, p));
    return map;
  }, [progress]);

  if (!curriculum) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
          <i className="ri-emotion-sad-line text-4xl text-foreground-400"></i>
          <h1 className="mt-4 font-heading text-xl font-bold text-foreground-950">
            Subject not available
          </h1>
          <p className="mt-2 text-foreground-600">
            {error || "We couldn't find lessons for this subject yet."}
          </p>
          <Link
            to="/learn"
            className="mt-6 inline-flex px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            Back to learning hub
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const masteredCount = progress.filter((p) => p.mastered).length;
  const totalTopics = curriculum.topics.length;
  const totalSubtopics = curriculum.topics.reduce((n, t) => n + t.subtopics.length, 0);
  const pct = totalTopics ? Math.round((masteredCount / totalTopics) * 100) : 0;

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      {loading && <div className="h-0.5 bg-primary-500/70 animate-pulse" />}

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <Link
          to="/learn"
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
        >
          <i className="ri-arrow-left-line"></i>Learning hub
        </Link>

        {/* Subject header */}
        <header className="mt-5 rounded-2xl border border-background-200 bg-white p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-center gap-4">
              <span className="w-14 h-14 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                <i className="ri-book-open-line text-2xl"></i>
              </span>
              <div>
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
                  {curriculum.title}
                </h1>
                <p className="mt-1 text-sm text-foreground-500">
                  {totalTopics} topics · {totalSubtopics} subtopics ·{' '}
                  {curriculum.topics.reduce((n, t) => n + t.quiz.length, 0)} quiz questions
                </p>
              </div>
            </div>
            <Link
              to={`/flashcards?subject=${curriculum.code}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-secondary-500 text-white text-sm font-semibold hover:bg-secondary-600 transition-colors whitespace-nowrap"
            >
              <i className="ri-stack-line"></i>
              Flashcard deck
            </Link>
          </div>

          <p className="mt-5 text-foreground-600 leading-relaxed">{lesson?.intro}</p>

          <div className="mt-5">
            <div className="flex items-center justify-between text-sm text-foreground-500 mb-1.5">
              <span>Mastery — {masteredCount} of {totalTopics} topics</span>
              <span>{pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-background-100 overflow-hidden">
              <div className="h-full bg-primary-500 transition-all" style={{ width: `${pct}%` }}></div>
            </div>
          </div>
        </header>

        {curriculum.code === 'business' && (
          <section className="mt-7 rounded-xl border border-primary-200 bg-primary-50 p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-500 text-white text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
                <i className="ri-award-line"></i>
                Cambridge 0450
              </span>
              <h2 className="mt-2 font-heading text-lg font-bold text-primary-900">
                Marked the Cambridge way
              </h2>
              <p className="mt-1 text-sm text-primary-900/85 max-w-xl leading-relaxed">
                Every chapter has exam-style questions at 2, 4, 6, 8 and 12 marks, with mark
                schemes split by assessment objective so you can mark your own answers.
              </p>
            </div>
            <Link
              to="/business-0450"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary-600 text-white text-sm font-bold hover:bg-primary-700 transition-colors whitespace-nowrap shrink-0"
            >
              Open exam bank
              <i className="ri-arrow-right-line"></i>
            </Link>
          </section>
        )}

        {curriculum.code === 'chemistry' && (
          <section className="mt-7 rounded-xl border border-secondary-200 bg-secondary-50 p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-500 text-white text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
                <i className="ri-flask-line"></i>
                Interactive tool
              </span>
              <h2 className="mt-2 font-heading text-lg font-bold text-secondary-950">
                Periodic table &amp; compound explorer
              </h2>
              <p className="mt-1 text-sm text-secondary-900/85 max-w-xl leading-relaxed">
                Tap any of the 118 elements for its atomic number, mass number, electron shells and
                atomic model, then type a formula such as NaCl, H&#8322;O or HCl to see its bonding,
                functional groups and why it has the properties it does.
              </p>
            </div>
            <Link
              to="/periodic-table"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-secondary-600 text-white text-sm font-bold hover:bg-secondary-700 transition-colors whitespace-nowrap shrink-0"
            >
              Open periodic table
              <i className="ri-arrow-right-line"></i>
            </Link>
          </section>
        )}

        {/* Topics */}
        <section className="mt-10">
          <h2 className="font-heading text-xl font-bold text-foreground-950">Topics</h2>
          <p className="mt-1 text-sm text-foreground-600">
            Each topic breaks into focused subtopics, so you can study and quiz one idea at a time.
          </p>

          <div className="mt-5 space-y-4">
            {curriculum.topics.map((topic) => {
              const tp = progressMap.get(topic.index);
              const quizPct =
                tp && tp.quiz_total ? Math.round(((tp.quiz_score ?? 0) / tp.quiz_total) * 100) : null;
              return (
                <div
                  key={topic.index}
                  className="rounded-lg border border-background-200 bg-white p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-background-100 text-foreground-700 flex items-center justify-center shrink-0 font-heading font-semibold text-sm">
                        {topic.index + 1}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading font-semibold text-foreground-950">
                          {topic.title}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-foreground-500">
                          <span className="inline-flex items-center gap-1">
                            <i className="ri-list-check-2"></i>
                            {topic.subtopics.length} subtopics
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <i className="ri-file-text-line"></i>
                            {topic.notes.length} notes
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <i className="ri-question-line"></i>
                            {topic.quiz.length} questions
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <i className="ri-stack-line"></i>
                            {topic.flashcards.length} cards
                          </span>
                        </div>

                        {topic.subtopics.length > 1 && (
                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            {topic.subtopics.slice(0, 6).map((st, si) => (
                              <Link
                                key={st.index}
                                to={`/learn/${curriculum.code}/${topic.index}?subtopic=${si}`}
                                className="inline-flex items-center gap-1 rounded-full bg-background-100 text-foreground-600 px-2.5 py-1 text-xs font-medium hover:bg-primary-100 hover:text-primary-700 transition-colors"
                              >
                                {st.title}
                                <span className="text-foreground-400">{st.quiz.length}</span>
                              </Link>
                            ))}
                            {topic.subtopics.length > 6 && (
                              <Link
                                to={`/learn/${curriculum.code}/${topic.index}`}
                                className="inline-flex items-center gap-1 rounded-full bg-primary-50 text-primary-700 px-2.5 py-1 text-xs font-semibold hover:bg-primary-100 transition-colors whitespace-nowrap"
                              >
                                +{topic.subtopics.length - 6} more
                              </Link>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {tp?.mastered ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-700 bg-primary-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                          <i className="ri-checkbox-circle-line"></i>Mastered
                        </span>
                      ) : quizPct !== null ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-secondary-800 bg-secondary-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                          Quiz {quizPct}%
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-foreground-500 bg-background-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                          Not started
                        </span>
                      )}
                      <Link
                        to={`/learn/${curriculum.code}/${topic.index}`}
                        className="inline-flex items-center gap-1 px-5 py-2 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                      >
                        Start
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}