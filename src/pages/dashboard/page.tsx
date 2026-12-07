import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import WeeklyRecapCard from '@/components/feature/WeeklyRecapCard';
import {
  buildWeeklySlots,
  computeStreak,
  formatDuration,
  getEnrolledSubjects,
  getTodayEntries,
  type CheckRow,
  type SessionRow,
} from '@/lib/plan';

type Profile = {
  id: string;
  display_name: string | null;
  level: string;
  effort?: string | null;
  session_minutes?: number | null;
  target_university: string | null;
  target_course: string | null;
};

type Subject = {
  id: number;
  code: string;
  name: string;
  level: string;
  category: string;
  is_mandatory: boolean;
  exam_boards: string[];
  description: string;
};

type UserSubject = {
  id: number;
  subject_id: number;
  level: string;
  tier: number | null;
  exam_board: string | null;
};

type PracticeRow = {
  id: number;
  correct: number;
  total: number;
  created_at: string;
};

type MasteryRow = {
  updated_at: string;
  mastered: boolean | null;
};

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubject[]>([]);
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [checks, setChecks] = useState<CheckRow[]>([]);
  const [practice, setPractice] = useState<PracticeRow[]>([]);
  const [mastery, setMastery] = useState<MasteryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [switching, setSwitching] = useState(false);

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
      const [profileRes, subjectsRes, userSubjectsRes, sessionsRes, checksRes, practiceRes] =
        await Promise.all([
          supabase.from('profiles').select('*').eq('id', user!.id).maybeSingle(),
          supabase.from('subjects').select('*').order('sort_order'),
          supabase.from('user_subjects').select('*').eq('user_id', user!.id),
          supabase.from('study_sessions').select('*').eq('user_id', user!.id),
          supabase.from('calendar_checks').select('*').eq('user_id', user!.id),
          supabase
            .from('practice_sessions')
            .select('id, correct, total, created_at')
            .eq('user_id', user!.id),
        ]);

      const masteryRes = await supabase
        .from('topic_progress')
        .select('updated_at, mastered')
        .eq('user_id', user!.id);

      if (profileRes.error) throw profileRes.error;
      if (subjectsRes.error) throw subjectsRes.error;
      if (userSubjectsRes.error) throw userSubjectsRes.error;
      if (sessionsRes.error) throw sessionsRes.error;
      if (checksRes.error) throw checksRes.error;
      if (practiceRes.error) throw practiceRes.error;
      if (masteryRes.error) throw masteryRes.error;

      setProfile(profileRes.data as Profile);
      setSubjects((subjectsRes.data as Subject[]) ?? []);
      setUserSubjects((userSubjectsRes.data as UserSubject[]) ?? []);
      setSessions((sessionsRes.data as SessionRow[]) ?? []);
      setChecks((checksRes.data as CheckRow[]) ?? []);
      setPractice((practiceRes.data as PracticeRow[]) ?? []);
      setMastery((masteryRes.data as MasteryRow[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load your dashboard.');
    } finally {
      setLoading(false);
    }
  }

  async function switchLevel(level: string) {
    if (!profile) return;
    setSwitching(true);
    const previousLevel = profile.level;
    setProfile({ ...profile, level });
    try {
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ level })
        .eq('id', profile.id);
      if (updateError) throw updateError;
    } catch (err) {
      setProfile((p) => (p ? { ...p, level: previousLevel } : p));
      setError(err instanceof Error ? err.message : 'Failed to update level.');
    } finally {
      setSwitching(false);
    }
  }

  const isALevel = profile?.level === 'a_level';
  const mandatorySubjects = isALevel
    ? []
    : subjects.filter((s) => s.is_mandatory);
  const selectedOptionalIds = userSubjects
    .filter((us) => us.level === profile?.level)
    .map((us) => us.subject_id);
  const selectedOptionals = subjects.filter(
    (s) => (isALevel || !s.is_mandatory) && selectedOptionalIds.includes(s.id)
  );
  const levelLabel = isALevel ? 'A Level' : 'IGCSE';

  const enrolledPlan = useMemo(
    () => getEnrolledSubjects(profile, subjects, userSubjects),
    [profile, subjects, userSubjects]
  );

  const checkMap = useMemo(() => {
    const map: Record<string, CheckRow> = {};
    checks.forEach((row) => {
      map[row.check_date] = row;
    });
    return map;
  }, [checks]);

  const slots = useMemo(() => {
    const effort = (profile?.effort ?? 'medium') as 'light' | 'medium' | 'heavy';
    return buildWeeklySlots(sessions, enrolledPlan, effort, profile?.session_minutes ?? 60);
  }, [sessions, enrolledPlan, profile]);

  const todayEntries = useMemo(() => getTodayEntries(slots, checkMap), [slots, checkMap]);
  const todayEntry = todayEntries[0];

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
          <p className="mt-3 text-sm text-foreground-500">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              Hi, {profile?.display_name?.split(' ')[0] || 'student'} 👋
            </h1>
            <p className="mt-1 text-foreground-600">Here's your study setup.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-semibold whitespace-nowrap">
              <i className="ri-graduation-cap-line"></i>
              {levelLabel}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500 text-white text-sm font-bold whitespace-nowrap">
              <i className="ri-fire-line"></i>
              {streak}-day streak
            </span>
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

        {/* Today's focus */}
        <section className="mt-6 rounded-xl bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-800 text-white p-6 md:p-7 relative overflow-hidden">
          <div className="absolute -top-14 -right-8 w-48 h-48 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute bottom-0 left-24 w-32 h-32 rounded-full bg-accent-400/20 blur-2xl"></div>
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                Today ·{' '}
                {new Date().toLocaleDateString('en-GB', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'short',
                })}
              </p>
              {todayEntry ? (
                <>
                  <h2 className="mt-2 font-heading text-xl md:text-2xl font-bold">
                    {todayEntry.subjectName}
                    <span className="text-white/60 font-medium"> · </span>
                    {formatDuration(todayEntry.durationMinutes)}
                  </h2>
                  <p className="mt-1 text-sm text-white/85">{todayEntry.topicTitle}</p>
                  {todayEntry.checked && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
                      <i className="ri-checkbox-circle-fill"></i> Marked complete
                    </p>
                  )}
                </>
              ) : (
                <>
                  <h2 className="mt-2 font-heading text-xl md:text-2xl font-bold">
                    Rest day — recover well
                  </h2>
                  <p className="mt-1 text-sm text-white/80">
                    Nothing scheduled today. A quick flashcard review keeps the streak alive.
                  </p>
                </>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              {todayEntry && (
                <Link
                  to={`/learn/${todayEntry.subjectCode}/${todayEntry.topicIndex}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-primary-800 text-sm font-bold hover:bg-background-100 transition-colors whitespace-nowrap"
                >
                  <i className="ri-play-circle-line"></i>
                  {todayEntry.checked ? 'Revisit lesson' : 'Start today'}
                </Link>
              )}
              <Link
                to={todayEntry ? '/calendar' : '/flashcards'}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/15 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white/25 transition-colors whitespace-nowrap"
              >
                <i className={todayEntry ? 'ri-calendar-2-line' : 'ri-stack-line'}></i>
                {todayEntry ? 'Open calendar' : 'Review cards'}
              </Link>
            </div>
          </div>
        </section>

        {/* Quick actions */}
        <section className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              to: '/calendar',
              icon: 'ri-calendar-check-line',
              label: 'Study calendar',
              note: 'See what to learn',
            },
            {
              to: '/practice?mode=cram',
              icon: 'ri-flashlight-line',
              label: 'Cram test',
              note: 'Timed sprint',
            },
            {
              to: '/resources',
              icon: 'ri-book-open-line',
              label: 'Resources',
              note: 'Books & notes',
            },
            {
              to: '/papers',
              icon: 'ri-file-text-line',
              label: 'Past papers',
              note: 'Official links',
            },
          ].map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className="rounded-lg border border-background-200 bg-white p-4 hover:border-primary-300 hover:-translate-y-0.5 transition-all flex items-center gap-3"
            >
              <span className="w-9 h-9 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center shrink-0">
                <i className={`${action.icon} text-base`}></i>
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-foreground-950 truncate">
                  {action.label}
                </span>
                <span className="block text-xs text-foreground-500 truncate">{action.note}</span>
              </span>
            </Link>
          ))}
        </section>

        {/* Weekly recap */}
        <div className="mt-4">
          <WeeklyRecapCard
            checks={checks}
            practice={practice}
            mastery={mastery}
            streak={streak}
          />
        </div>

        {/* Level selector */}
        <section className="mt-8 rounded-lg border border-background-200 bg-white p-6">
          <h2 className="font-heading font-semibold text-lg text-foreground-950">Your level</h2>
          <p className="mt-1 text-sm text-foreground-600">
            Choose IGCSE or A Level — you can switch anytime.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {['igcse', 'a_level'].map((lv) => {
              const active = profile?.level === lv;
              return (
                <button
                  key={lv}
                  onClick={() => switchLevel(lv)}
                  disabled={switching}
                  className={`px-6 py-3 rounded-lg border text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-primary-500 border-primary-500 text-white'
                      : 'border-background-300 text-foreground-700 hover:border-primary-400'
                  }`}
                >
                  {lv === 'a_level' ? 'A Level' : 'IGCSE'}
                </button>
              );
            })}
          </div>
        </section>

        {/* Subjects */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-lg text-foreground-950">Your subjects</h2>
            <Link
              to="/subjects"
              className="text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap"
            >
              Manage subjects →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mandatorySubjects.map((s) => (
              <div key={s.id} className="rounded-lg border border-background-200 bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
                    <i className="ri-book-2-line"></i>
                  </span>
                  <span className="text-xs font-medium text-secondary-700 bg-secondary-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                    Mandatory
                  </span>
                </div>
                <h3 className="mt-3 font-heading font-semibold text-foreground-950">{s.name}</h3>
                <p className="mt-1 text-xs text-foreground-500">{s.description}</p>
              </div>
            ))}

            {selectedOptionals.map((s) => {
              const us = userSubjects.find((u) => u.subject_id === s.id);
              return (
                <div key={s.id} className="rounded-lg border border-background-200 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="w-9 h-9 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center">
                      <i className="ri-book-2-line"></i>
                    </span>
                    <span className="text-xs font-medium text-accent-700 bg-accent-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {us?.exam_board || 'Optional'}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading font-semibold text-foreground-950">{s.name}</h3>
                  <p className="mt-1 text-xs text-foreground-500">{s.description}</p>
                </div>
              );
            })}

            {selectedOptionals.length === 0 && (
              <button
                onClick={() => navigate('/subjects')}
                className="rounded-lg border border-dashed border-background-300 bg-background-50 p-4 text-center hover:border-primary-400 transition-colors min-h-[100px] flex flex-col items-center justify-center"
              >
                <i className="ri-add-line text-2xl text-foreground-400"></i>
                <span className="mt-2 text-sm font-medium text-foreground-600">Add optional subjects</span>
              </button>
            )}
          </div>
        </section>

        {/* Goals */}
        <section className="mt-8 rounded-lg border border-background-200 bg-white p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="font-heading font-semibold text-lg text-foreground-950">Study goals</h2>
              <p className="mt-1 text-sm text-foreground-600">
                Take a short diagnostic to generate a personalised study plan.
              </p>
            </div>
            <Link
              to="/diagnostic"
              className="px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Take diagnostic
            </Link>
          </div>

          {profile?.level === 'a_level' && (
            <div className="mt-5 rounded-lg bg-accent-50 border border-accent-200 p-4">
              <h3 className="font-heading font-semibold text-sm text-accent-900">University goal</h3>
              <p className="mt-1 text-sm text-accent-800">
                {profile?.target_university
                  ? `Aiming for ${profile.target_university}${
                      profile.target_course ? ` — ${profile.target_course}` : ''
                    }`
                  : 'Set a target university and course to shape your A Level plan.'}
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}