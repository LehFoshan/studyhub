import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getCurriculum } from '@/data/curriculum';
import { getEnrolledSubjects, type ProfileLike, type UserSubjectRow } from '@/lib/plan';

type Subject = {
  id: number;
  code: string;
  name: string;
  level: string;
  is_mandatory: boolean;
  exam_boards: string[];
};

type Board = {
  key: string;
  label: string;
  name: string;
  pastPapersUrl: string;
  short: string;
  tone: string;
};

const BOARDS: Board[] = [
  {
    key: 'caie',
    label: 'Cambridge (CAIE)',
    name: 'Cambridge International',
    pastPapersUrl: 'https://www.cambridgeinternational.org/programmes-and-qualifications/',
    short: 'CAIE',
    tone: 'bg-primary-100 text-primary-800',
  },
  {
    key: 'edexcel',
    label: 'Edexcel (Pearson)',
    name: 'Pearson Edexcel',
    pastPapersUrl: 'https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html',
    short: 'Edexcel',
    tone: 'bg-accent-100 text-accent-800',
  },
  {
    key: 'aqa',
    label: 'AQA',
    name: 'AQA',
    pastPapersUrl: 'https://www.aqa.org.uk/subjects',
    short: 'AQA',
    tone: 'bg-secondary-100 text-secondary-800',
  },
  {
    key: 'ocr',
    label: 'OCR',
    name: 'OCR',
    pastPapersUrl: 'https://www.ocr.org.uk/qualifications/past-paper-finder/',
    short: 'OCR',
    tone: 'bg-background-200 text-foreground-800',
  },
];

function boardForLabel(label: string): Board | undefined {
  return BOARDS.find((b) => b.label === label);
}

export default function Papers() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileLike | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [level, setLevel] = useState<'all' | 'igcse' | 'a_level'>('all');
  const [boardKey, setBoardKey] = useState('all');
  const [mineOnly, setMineOnly] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const subjectsRes = await supabase.from('subjects').select('*').order('sort_order');
        if (subjectsRes.error) throw subjectsRes.error;
        setSubjects((subjectsRes.data as Subject[]) ?? []);

        if (user) {
          const [profRes, usRes] = await Promise.all([
            supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
            supabase.from('user_subjects').select('*').eq('user_id', user.id),
          ]);
          if (profRes.error) throw profRes.error;
          if (usRes.error) throw usRes.error;
          setProfile(profRes.data as ProfileLike);
          const rows = (usRes.data as UserSubjectRow[]) ?? [];
          setUserSubjects(rows);
          if (rows.length > 0) setMineOnly(true);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load past papers.');
      } finally {
        setLoading(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const enrolled = useMemo(
    () => getEnrolledSubjects(profile, subjects, userSubjects),
    [profile, subjects, userSubjects]
  );
  const mineCodes = useMemo(() => new Set(enrolled.map((s) => s.code)), [enrolled]);

  const yourBoards = useMemo(() => {
    const set = new Set<string>();
    enrolled.forEach((s) => {
      if (s.examBoard) set.add(s.examBoard);
      else {
        const found = subjects.find((x) => x.code === s.code);
        (found?.exam_boards ?? []).forEach((b) => set.add(b));
      }
    });
    return set;
  }, [enrolled, subjects]);

  const filtered = useMemo(() => {
    return subjects.filter((s) => {
      if (level !== 'all' && s.level !== 'both' && s.level !== level) return false;
      if (mineOnly && mineCodes.size > 0 && !mineCodes.has(s.code)) return false;
      if (boardKey !== 'all') {
        const board = BOARDS.find((b) => b.key === boardKey);
        if (board && !(s.exam_boards ?? []).includes(board.label)) return false;
      }
      return true;
    });
  }, [subjects, level, boardKey, mineOnly, mineCodes]);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <section className="rounded-2xl bg-gradient-to-br from-primary-800 via-primary-700 to-secondary-800 text-white p-7 md:p-10 relative overflow-hidden">
          <div className="absolute -top-20 right-0 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute bottom-0 left-20 w-44 h-44 rounded-full bg-accent-400/20 blur-2xl"></div>
          <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold">
                <i className="ri-file-text-line"></i>
                Past papers & mark schemes
              </span>
              <h1 className="mt-4 font-heading text-3xl md:text-4xl font-extrabold max-w-2xl">
                Practise on the real thing
              </h1>
              <p className="mt-3 text-white/80 max-w-2xl text-sm md:text-base">
                Direct routes to official past papers for Cambridge, Edexcel, AQA and OCR — filtered
                to the boards and subjects you actually study.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/practice"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-primary-800 text-sm font-bold hover:bg-background-100 transition-colors whitespace-nowrap"
              >
                <i className="ri-flashlight-line"></i>
                Quick cram test
              </Link>
              <Link
                to="/calendar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white/25 transition-colors whitespace-nowrap"
              >
                <i className="ri-calendar-check-line"></i>
                Study calendar
              </Link>
            </div>
          </div>
        </section>

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* Exam board hubs */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl font-bold text-foreground-950">Official board hubs</h2>
            <span className="text-sm text-foreground-500">Past papers + mark schemes</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BOARDS.map((board) => {
              const isYours = yourBoards.has(board.label);
              return (
                <a
                  key={board.key}
                  href={board.pastPapersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-xl border bg-white p-5 hover:-translate-y-1 transition-all group ${
                    isYours ? 'border-primary-300 ring-1 ring-primary-200' : 'border-background-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${board.tone}`}>
                      {board.short}
                    </span>
                    {isYours && (
                      <span className="text-[10px] font-bold uppercase tracking-wide text-primary-700">
                        Your board
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-heading font-semibold text-foreground-950 group-hover:text-primary-800">
                    {board.name}
                  </h3>
                  <p className="mt-1 text-xs text-foreground-500">
                    Papers, mark schemes and examiner reports.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-700">
                    Open portal
                    <i className="ri-external-link-line group-hover:translate-x-0.5 transition-transform"></i>
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Filters */}
        <section className="mt-8 rounded-xl border border-background-200 bg-white p-4 md:p-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-1.5">
              {[
                { key: 'all', label: 'All levels' },
                { key: 'igcse', label: 'IGCSE' },
                { key: 'a_level', label: 'A Level' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setLevel(opt.key as 'all' | 'igcse' | 'a_level')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    level === opt.key
                      ? 'bg-foreground-950 text-background-50'
                      : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="h-5 w-px bg-background-200 hidden sm:block"></div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setBoardKey('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  boardKey === 'all'
                    ? 'bg-secondary-600 text-white'
                    : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                }`}
              >
                All boards
              </button>
              {BOARDS.map((b) => (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setBoardKey(b.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    boardKey === b.key
                      ? 'bg-secondary-600 text-white'
                      : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                  }`}
                >
                  {b.short}
                </button>
              ))}
            </div>

            {enrolled.length > 0 && (
              <button
                type="button"
                onClick={() => setMineOnly((v) => !v)}
                className={`ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap ${
                  mineOnly
                    ? 'bg-primary-500 border-primary-500 text-white'
                    : 'border-background-300 text-foreground-700 hover:border-primary-400'
                }`}
              >
                <i className={mineOnly ? 'ri-checkbox-circle-fill' : 'ri-checkbox-circle-line'}></i>
                My subjects
              </button>
            )}
          </div>
        </section>

        {/* Subject papers */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl font-bold text-foreground-950">Papers by subject</h2>
            <span className="text-sm text-foreground-500">
              {filtered.length} {filtered.length === 1 ? 'subject' : 'subjects'}
            </span>
          </div>

          {loading ? (
            <div className="rounded-lg border border-background-200 bg-white p-10 text-center">
              <i className="ri-loader-4-line text-2xl text-primary-500 animate-spin"></i>
              <p className="mt-2 text-sm text-foreground-500">Loading subjects...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-background-300 bg-background-50 p-10 text-center">
              <i className="ri-file-search-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                No subjects match those filters. Try a different board or level.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((subject) => {
                const boards = (subject.exam_boards ?? [])
                  .map(boardForLabel)
                  .filter((b): b is Board => !!b);
                const curriculum = getCurriculum(subject.code);
                const topicCount = curriculum?.topics.length ?? 0;
                const primaryBoard = boards[0];

                return (
                  <div
                    key={subject.id}
                    className="rounded-xl border border-background-200 bg-white p-5 flex flex-col"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-heading font-semibold text-foreground-950">
                            {subject.name}
                          </h3>
                          {mineCodes.has(subject.code) && (
                            <span className="px-2 py-0.5 rounded-full bg-primary-50 text-primary-700 text-[10px] font-bold uppercase tracking-wide">
                              Yours
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-foreground-500">
                          {subject.level === 'both'
                            ? 'IGCSE & A Level'
                            : subject.level === 'igcse'
                              ? 'IGCSE'
                              : 'A Level'}{' '}
                          · {topicCount} topics
                        </p>
                      </div>
                      <span className="w-10 h-10 rounded-lg bg-background-100 text-foreground-600 flex items-center justify-center shrink-0">
                        <i className="ri-file-text-line"></i>
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {boards.map((board) => (
                        <a
                          key={board.key}
                          href={board.pastPapersUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold hover:opacity-80 transition-opacity whitespace-nowrap ${board.tone}`}
                        >
                          {board.short} papers
                        </a>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-background-100 flex items-center justify-between gap-3">
                      <Link
                        to={`/learn/${subject.code}`}
                        className="text-xs font-semibold text-secondary-700 hover:text-secondary-800 inline-flex items-center gap-1"
                      >
                        <i className="ri-book-open-line"></i>
                        Revise the topics
                      </Link>
                      {primaryBoard && (
                        <a
                          href={primaryBoard.pastPapersUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-500 text-white text-xs font-bold hover:bg-primary-600 transition-colors whitespace-nowrap"
                        >
                          Find papers
                          <i className="ri-arrow-right-up-line"></i>
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Exam technique */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-xl border border-background-200 bg-white p-6">
            <h2 className="font-heading text-xl font-bold text-foreground-950">
              Turn past papers into marks
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  icon: 'ri-timer-line',
                  title: 'Time it properly',
                  text: 'Use the real paper duration. Pause the clock only if you genuinely need to.',
                },
                {
                  icon: 'ri-file-list-3-line',
                  title: 'Mark with the scheme',
                  text: 'Be strict. Log marks lost to method, accuracy and presentation separately.',
                },
                {
                  icon: 'ri-error-warning-line',
                  title: 'Redo your misses',
                  text: 'Re-attempt wrong questions a week later — that is where the real gains are.',
                },
                {
                  icon: 'ri-line-chart-line',
                  title: 'Track the trend',
                  text: 'Record scores per paper so you can see improvement, not guess it.',
                },
              ].map((tip) => (
                <div key={tip.title} className="rounded-lg bg-background-50 border border-background-100 p-4">
                  <span className="w-9 h-9 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
                    <i className={`${tip.icon}`}></i>
                  </span>
                  <h3 className="mt-2.5 font-heading font-semibold text-sm text-foreground-950">
                    {tip.title}
                  </h3>
                  <p className="mt-1 text-xs text-foreground-600 leading-relaxed">{tip.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-foreground-950 text-background-50 p-6 flex flex-col justify-between">
            <div>
              <span className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center">
                <i className="ri-flashlight-line text-xl"></i>
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold">Exam tomorrow?</h2>
              <p className="mt-2 text-sm text-background-50/70">
                Don&apos;t start a new topic. Run a timed cram test on your weakest subject, then
                review every miss.
              </p>
            </div>
            <Link
              to="/practice?mode=cram"
              className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-accent-500 text-white text-sm font-bold hover:bg-accent-600 transition-colors whitespace-nowrap"
            >
              Start cram test
              <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}