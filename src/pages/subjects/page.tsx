import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import SubjectCard from './components/SubjectCard';

type Profile = {
  id: string;
  level: string;
};

type Subject = {
  id: number;
  code: string;
  name: string;
  description: string;
  level: string;
  is_mandatory: boolean;
  exam_boards: string[];
  tier: number;
};

type UserSubject = {
  id: number;
  subject_id: number;
  level: string;
  exam_board: string | null;
  tier: number | null;
};

export default function Subjects() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<number | null>(null);

  const level = profile?.level ?? 'igcse';
  const isALevel = level === 'a_level';
  const levelLabel = isALevel ? 'A Level' : 'IGCSE';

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
      const [profileRes, subjectsRes, usRes] = await Promise.all([
        supabase.from('profiles').select('id, level').eq('id', user!.id).maybeSingle(),
        supabase.from('subjects').select('*').order('sort_order'),
        supabase.from('user_subjects').select('*').eq('user_id', user!.id),
      ]);
      if (profileRes.error) throw profileRes.error;
      if (subjectsRes.error) throw subjectsRes.error;
      if (usRes.error) throw usRes.error;

      setProfile(profileRes.data as Profile);
      setSubjects((subjectsRes.data as Subject[]) ?? []);
      setUserSubjects((usRes.data as UserSubject[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load subjects.');
    } finally {
      setLoading(false);
    }
  }

  const availableAtLevel = (s: Subject) => s.level === 'both' || s.level === level;
  const mandatory = subjects.filter((s) => s.is_mandatory && availableAtLevel(s) && !isALevel);
  const mandatoryIds = new Set(mandatory.map((s) => s.id));
  const optional = subjects.filter((s) => availableAtLevel(s) && !mandatoryIds.has(s.id));

  const enrolled = userSubjects.filter((us) => us.level === level);
  const enrolledMap = new Map(enrolled.map((us) => [us.subject_id, us]));

  const optionalSelected = optional.filter((o) => enrolledMap.has(o.id));
  const selectedCount = mandatory.length + optionalSelected.length;

  const currentTier = (s: Subject) => enrolledMap.get(s.id)?.tier ?? s.tier;

  // Toggle a subject on/off instantly, then sync in the background.
  async function toggleSubject(s: Subject) {
    const existing = enrolledMap.get(s.id);
    const snapshot = userSubjects;
    setBusyId(s.id);

    if (existing) {
      setUserSubjects((prev) => prev.filter((us) => us.id !== existing.id));
    }

    try {
      if (existing) {
        const { error } = await supabase.from('user_subjects').delete().eq('id', existing.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('user_subjects')
          .insert({
            user_id: user!.id,
            subject_id: s.id,
            level,
            exam_board: s.exam_boards[0] ?? '',
            tier: s.tier,
          })
          .select('*')
          .single();
        if (error) throw error;
        setUserSubjects((prev) => [...prev, data as UserSubject]);
      }
    } catch (err) {
      setUserSubjects(snapshot);
      setError(err instanceof Error ? err.message : 'Failed to update subjects.');
    } finally {
      setBusyId(null);
    }
  }

  // Save an exam board instantly, then sync in the background.
  async function setBoard(s: Subject, board: string) {
    const existing = enrolledMap.get(s.id);
    const snapshot = userSubjects;
    setBusyId(s.id);

    try {
      if (existing) {
        setUserSubjects((prev) =>
          prev.map((us) => (us.id === existing.id ? { ...us, exam_board: board } : us))
        );
        const { error } = await supabase
          .from('user_subjects')
          .update({ exam_board: board })
          .eq('id', existing.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('user_subjects')
          .insert({
            user_id: user!.id,
            subject_id: s.id,
            level,
            exam_board: board,
            tier: s.tier,
          })
          .select('*')
          .single();
        if (error) throw error;
        setUserSubjects((prev) => [...prev, data as UserSubject]);
      }
    } catch (err) {
      setUserSubjects(snapshot);
      setError(err instanceof Error ? err.message : 'Failed to save exam board.');
    } finally {
      setBusyId(null);
    }
  }

  // Save a difficulty tier instantly, then sync in the background.
  async function setTier(s: Subject, tier: number) {
    const existing = enrolledMap.get(s.id);
    const snapshot = userSubjects;
    setBusyId(s.id);

    try {
      if (existing) {
        setUserSubjects((prev) =>
          prev.map((us) => (us.id === existing.id ? { ...us, tier } : us))
        );
        const { error } = await supabase.from('user_subjects').update({ tier }).eq('id', existing.id);
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('user_subjects')
          .insert({
            user_id: user!.id,
            subject_id: s.id,
            level,
            exam_board: s.exam_boards[0] ?? '',
            tier,
          })
          .select('*')
          .single();
        if (error) throw error;
        setUserSubjects((prev) => [...prev, data as UserSubject]);
      }
    } catch (err) {
      setUserSubjects(snapshot);
      setError(err instanceof Error ? err.message : 'Failed to save level.');
    } finally {
      setBusyId(null);
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Loading your subjects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              Choose your subjects
            </h1>
            <p className="mt-2 text-foreground-600 max-w-2xl">
              {isALevel
                ? 'A Level has no mandatory subjects — pick freely, then set an exam board and difficulty level for each.'
                : 'Your mandatory subjects are locked in. Add optionals and set an exam board and difficulty level for every subject.'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-semibold whitespace-nowrap">
              <i className="ri-graduation-cap-line"></i>
              {levelLabel}
            </span>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              Switch level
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

        {/* Difficulty legend */}
        <div className="mt-8 rounded-lg border border-background-200 bg-white p-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground-600">
          <span className="font-semibold text-foreground-800">Difficulty levels:</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-6 h-6 rounded-md bg-background-100 text-foreground-600 flex items-center justify-center text-xs font-semibold">
              1
            </span>
            Foundation — easier (e.g. Chinese as a Foreign Language)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-6 h-6 rounded-md bg-secondary-100 text-secondary-800 flex items-center justify-center text-xs font-semibold">
              2
            </span>
            Standard (e.g. English as a Second Language)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-6 h-6 rounded-md bg-accent-100 text-accent-800 flex items-center justify-center text-xs font-semibold">
              3
            </span>
            Advanced — hardest (e.g. Physics)
          </span>
        </div>

        {/* Progress summary */}
        <div className="mt-8 rounded-lg border border-background-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center">
              <i className="ri-book-2-line text-xl"></i>
            </span>
            <div>
              <p className="font-heading font-semibold text-foreground-950">
                {selectedCount} {selectedCount === 1 ? 'subject' : 'subjects'} selected
              </p>
              <p className="text-sm text-foreground-600">
                {isALevel
                  ? 'Most A Level students take 3–4 subjects.'
                  : `${mandatory.length} mandatory + ${optionalSelected.length} optional.`}
              </p>
            </div>
          </div>
          <p className="text-sm text-foreground-500">
            Changes save automatically as you go.
          </p>
        </div>

        {/* Mandatory subjects (IGCSE only) */}
        {!isALevel && (
          <section className="mt-10">
            <h2 className="font-heading font-semibold text-lg text-foreground-950">
              Mandatory subjects
            </h2>
            <p className="mt-1 text-sm text-foreground-600">
              These are required for IGCSE — pick your exam board and difficulty level for each.
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mandatory.map((s) => (
                <SubjectCard
                  key={s.id}
                  subject={s}
                  selected
                  board={enrolledMap.get(s.id)?.exam_board ?? s.exam_boards[0] ?? ''}
                  tier={currentTier(s)}
                  mandatory
                  busy={busyId === s.id}
                  onToggle={() => {}}
                  onBoardChange={(board) => setBoard(s, board)}
                  onTierChange={(tier) => setTier(s, tier)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Optional subjects */}
        <section className="mt-10">
          <h2 className="font-heading font-semibold text-lg text-foreground-950">
            {isALevel ? 'Your subjects' : 'Optional subjects'}
          </h2>
          <p className="mt-1 text-sm text-foreground-600">
            {isALevel
              ? 'Add the subjects you want to study, and set an exam board and difficulty level for each.'
              : 'Add any optional subjects you want to take.'}
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {optional.map((s) => (
              <SubjectCard
                key={s.id}
                subject={s}
                selected={enrolledMap.has(s.id)}
                board={enrolledMap.get(s.id)?.exam_board ?? s.exam_boards[0] ?? ''}
                tier={currentTier(s)}
                mandatory={false}
                busy={busyId === s.id}
                onToggle={() => toggleSubject(s)}
                onBoardChange={(board) => setBoard(s, board)}
                onTierChange={(tier) => setTier(s, tier)}
              />
            ))}
          </div>
        </section>

        {/* Next step */}
        <section className="mt-10 rounded-lg border border-background-200 bg-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground-950">
              Ready to build your study plan?
            </h2>
            <p className="mt-1 text-sm text-foreground-600">
              Take a short diagnostic to generate personalised goals and tasks.
            </p>
          </div>
          <Link
            to="/diagnostic"
            className="px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap text-center"
          >
            Take diagnostic
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}