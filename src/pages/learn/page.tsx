import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FilterHeader from './components/FilterHeader';
import { getCurriculumMap } from '@/data/curriculum';

type Subject = {
  id: number;
  code: string;
  name: string;
  level: string;
  is_mandatory: boolean;
  exam_boards: string[];
  description: string;
};

type TopicProgress = {
  subject_code: string;
  topic_index: number;
  mastered: boolean;
};

const CARD_ACCENTS = [
  'bg-primary-100 text-primary-700',
  'bg-secondary-100 text-secondary-700',
  'bg-accent-100 text-accent-700',
] as const;

export default function Learn() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [progress, setProgress] = useState<TopicProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedBoard, setSelectedBoard] = useState('all');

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
      const [subjRes, progRes] = await Promise.all([
        supabase.from('subjects').select('*').order('sort_order'),
        supabase
          .from('topic_progress')
          .select('subject_code, topic_index, mastered')
          .eq('user_id', user!.id),
      ]);
      if (subjRes.error) throw subjRes.error;
      if (progRes.error) throw progRes.error;
      setSubjects((subjRes.data as Subject[]) ?? []);
      setProgress((progRes.data as TopicProgress[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load the learning hub.');
    } finally {
      setLoading(false);
    }
  }

  const boards = useMemo(() => {
    const set = new Set<string>();
    subjects.forEach((s) => (s.exam_boards ?? []).forEach((b) => set.add(b)));
    return Array.from(set);
  }, [subjects]);

  const masteredBySubject = useMemo(() => {
    const map: Record<string, number> = {};
    progress.forEach((p) => {
      if (p.mastered) map[p.subject_code] = (map[p.subject_code] ?? 0) + 1;
    });
    return map;
  }, [progress]);

  const totalMastered = useMemo(
    () => progress.filter((p) => p.mastered).length,
    [progress]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return subjects.filter((s) => {
      if (selectedLevel !== 'all' && s.level !== 'both' && s.level !== selectedLevel) return false;
      if (selectedBoard !== 'all' && !(s.exam_boards ?? []).includes(selectedBoard)) return false;
      if (selectedSubject !== 'all' && s.code !== selectedSubject) return false;
      if (!q) return true;
      if (s.name.toLowerCase().includes(q)) return true;
      const cur = curriculum[s.code];
      return (
        !!cur &&
        cur.topics.some(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.subtopics.some((st) => st.title.toLowerCase().includes(q))
        )
      );
    });
  }, [subjects, selectedLevel, selectedBoard, selectedSubject, search, curriculum]);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      {loading && <div className="h-0.5 bg-primary-500/70 animate-pulse" />}

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-100 text-accent-800 text-sm font-medium">
            <i className="ri-list-check-2"></i>
            Focused subtopics, notes, quizzes & flashcards
          </span>
          <h1 className="mt-5 font-heading text-3xl md:text-5xl font-extrabold text-foreground-950">
            Learn every topic, step by step
          </h1>
          <p className="mt-4 text-foreground-600">
            Pick a subject, work through topic-by-topic lessons with notes and quizzes — then lock it in
            with spaced-repetition flashcards.
          </p>
        </div>

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={loadData} className="font-semibold underline whitespace-nowrap ml-3">
              Retry
            </button>
          </div>
        )}

        {/* Progress strip */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg border border-background-200 bg-white p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
              <i className="ri-book-2-line text-lg"></i>
            </span>
            <div>
              <p className="font-heading text-2xl font-bold text-foreground-950">{subjects.length}</p>
              <p className="text-sm text-foreground-500">Subjects available</p>
            </div>
          </div>
          <div className="rounded-lg border border-background-200 bg-white p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center">
              <i className="ri-checkbox-circle-line text-lg"></i>
            </span>
            <div>
              <p className="font-heading text-2xl font-bold text-foreground-950">{totalMastered}</p>
              <p className="text-sm text-foreground-500">Topics mastered</p>
            </div>
          </div>
          <Link
            to="/progress"
            className="rounded-lg border border-background-200 bg-white p-5 flex items-center justify-between gap-4 hover:border-primary-300 transition-colors group"
          >
            <div className="flex items-center gap-4">
              <span className="w-11 h-11 rounded-lg bg-secondary-100 text-secondary-700 flex items-center justify-center">
                <i className="ri-line-chart-line text-lg"></i>
              </span>
              <div>
                <p className="font-heading font-semibold text-foreground-950">My progress</p>
                <p className="text-sm text-foreground-500">See topic mastery</p>
              </div>
            </div>
            <i className="ri-arrow-right-line text-foreground-400 group-hover:text-primary-600"></i>
          </Link>
        </div>

        {/* Filter header */}
        <div className="mt-8">
          <FilterHeader
            subjects={subjects.map((s) => ({ code: s.code, name: s.name }))}
            boards={boards}
            search={search}
            onSearch={setSearch}
            selectedSubject={selectedSubject}
            onSubject={setSelectedSubject}
            selectedLevel={selectedLevel}
            onLevel={setSelectedLevel}
            selectedBoard={selectedBoard}
            onBoard={setSelectedBoard}
          />
        </div>

        {/* Subject grid */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl font-bold text-foreground-950">
              {selectedSubject === 'all' ? 'Browse subjects' : 'Subject topics'}
            </h2>
            <span className="text-sm text-foreground-500">
              {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-lg border border-background-200 bg-white p-5 animate-pulse">
                  <div className="w-11 h-11 rounded-lg bg-background-100"></div>
                  <div className="mt-4 h-4 w-2/3 rounded bg-background-100"></div>
                  <div className="mt-2 h-3 w-full rounded bg-background-100"></div>
                  <div className="mt-1.5 h-3 w-4/5 rounded bg-background-100"></div>
                  <div className="mt-4 h-1.5 w-full rounded bg-background-100"></div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-background-300 bg-background-50 p-10 text-center">
              <i className="ri-search-eye-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                No subjects match your filters. Try clearing the search or picking another board.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((s, i) => {
                const cur = curriculum[s.code];
                const topicCount = cur?.topics.length ?? 0;
                const mastered = masteredBySubject[s.code] ?? 0;
                const pct = topicCount ? Math.round((mastered / topicCount) * 100) : 0;
                const accentClass = CARD_ACCENTS[i % CARD_ACCENTS.length];
                return (
                  <Link
                    key={s.id}
                    to={`/learn/${s.code}`}
                    className="rounded-lg border border-background-200 bg-white p-5 hover:-translate-y-1 hover:border-primary-300 transition-all flex flex-col"
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`w-11 h-11 rounded-lg flex items-center justify-center ${accentClass}`}
                      >
                        <i className="ri-book-open-line text-lg"></i>
                      </span>
                      <span className="text-xs font-medium text-foreground-500 bg-background-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                        {s.level === 'both' ? 'IGCSE & A Level' : s.level === 'igcse' ? 'IGCSE' : 'A Level'}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading font-semibold text-lg text-foreground-950">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-sm text-foreground-600 line-clamp-2 flex-1">
                      {s.description}
                    </p>

                    <div className="mt-4 flex items-center gap-3 text-xs text-foreground-500">
                      <span className="inline-flex items-center gap-1">
                        <i className="ri-stack-line"></i>
                        {topicCount} topics
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <i className="ri-question-line"></i>
                        {cur?.topics.reduce((n, t) => n + t.quiz.length, 0) ?? 0} questions
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-xs text-foreground-500 mb-1">
                        <span>Mastery</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-background-100 overflow-hidden">
                        <div className="h-full bg-primary-500 transition-all" style={{ width: `${pct}%` }}></div>
                      </div>
                    </div>
                  </Link>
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