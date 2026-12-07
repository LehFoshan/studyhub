import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import {
  DAY_NAMES,
  effortPresets,
  generateSchedule,
  type Effort,
  type ScheduleSubject,
} from '@/lib/schedule';

type Profile = {
  id: string;
  level: string;
  effort: string;
  session_minutes: number;
};

type Subject = {
  id: number;
  code: string;
  name: string;
  level: string;
  is_mandatory: boolean;
  tier: number;
};

type UserSubject = {
  id: number;
  subject_id: number;
  level: string;
  tier: number | null;
};

type DiagnosticResult = {
  subject_id: number;
  score: number;
  self_rating: number;
};

type SessionRow = {
  id: number;
  day_of_week: number;
  subject_id: number | null;
  subject_code: string | null;
  subject_name: string | null;
  duration_minutes: number;
  status: string;
};

const sessionLengths = [30, 45, 60, 90];
const effortKeys: Effort[] = ['light', 'medium', 'heavy'];

export default function Plan() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubject[]>([]);
  const [diagnostics, setDiagnostics] = useState<DiagnosticResult[]>([]);
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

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
      const [profileRes, subjectsRes, usRes, diagRes, sessRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user!.id).maybeSingle(),
        supabase.from('subjects').select('*').order('sort_order'),
        supabase.from('user_subjects').select('*').eq('user_id', user!.id),
        supabase.from('diagnostic_results').select('*').eq('user_id', user!.id),
        supabase.from('study_sessions').select('*').eq('user_id', user!.id).order('day_of_week'),
      ]);
      if (profileRes.error) throw profileRes.error;
      if (subjectsRes.error) throw subjectsRes.error;
      if (usRes.error) throw usRes.error;
      if (diagRes.error) throw diagRes.error;
      if (sessRes.error) throw sessRes.error;

      setProfile(profileRes.data as Profile);
      setSubjects((subjectsRes.data as Subject[]) ?? []);
      setUserSubjects((usRes.data as UserSubject[]) ?? []);
      setDiagnostics((diagRes.data as DiagnosticResult[]) ?? []);
      setSessions((sessRes.data as SessionRow[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load your study plan.');
    } finally {
      setLoading(false);
    }
  }

  const isALevel = profile?.level === 'a_level';

  // Enrolled subjects (mandatory + selected optionals) with their tier.
  const enrolledSubjects = useMemo<ScheduleSubject[]>(() => {
    if (!profile) return [];
    const availableAt = (s: Subject) => s.level === 'both' || s.level === profile.level;
    const mandatory = subjects.filter((s) => s.is_mandatory && availableAt(s) && !isALevel);
    const mandatoryIds = new Set(mandatory.map((s) => s.id));
    const enrolledIds = new Set(
      userSubjects.filter((us) => us.level === profile.level).map((us) => us.subject_id)
    );
    const optional = subjects.filter(
      (s) => availableAt(s) && !mandatoryIds.has(s.id) && enrolledIds.has(s.id)
    );
    const tierOf = (s: Subject) => {
      const us = userSubjects.find(
        (u) => u.subject_id === s.id && u.level === profile.level
      );
      return us?.tier ?? s.tier;
    };
    return [...mandatory, ...optional].map((s) => ({
      id: s.id,
      code: s.code,
      name: s.name,
      tier: tierOf(s),
    }));
  }, [profile, subjects, userSubjects, isALevel]);

  const scoreMap = useMemo(() => {
    const map: Record<number, number> = {};
    diagnostics.forEach((d) => {
      const ratingPct = ((d.self_rating - 1) / 4) * 100;
      map[d.subject_id] = Math.round(d.score * 0.6 + ratingPct * 0.4);
    });
    return map;
  }, [diagnostics]);

  async function applySettings(nextEffort: Effort, nextMinutes: number) {
    if (!profile) return;
    setSaving(true);
    setError('');

    // Optimistic UI update.
    setProfile({ ...profile, effort: nextEffort, session_minutes: nextMinutes });

    const nextSessions = generateSchedule(enrolledSubjects, scoreMap, nextEffort, nextMinutes);

    try {
      await supabase.from('study_sessions').delete().eq('user_id', user!.id);
      const { error: profErr } = await supabase
        .from('profiles')
        .update({ effort: nextEffort, session_minutes: nextMinutes })
        .eq('id', profile.id);
      if (profErr) throw profErr;

      if (nextSessions.length) {
        const rows = nextSessions.map((s, i) => ({
          user_id: user!.id,
          day_of_week: s.dayOfWeek,
          subject_id: s.subjectId,
          subject_code: s.subjectCode,
          subject_name: s.subjectName,
          duration_minutes: s.durationMinutes,
          sort_order: i,
          status: 'pending',
        }));
        const { error: sessErr } = await supabase.from('study_sessions').insert(rows);
        if (sessErr) throw sessErr;
      }
      // Re-fetch sessions for accurate IDs/status.
      const { data: fresh, error: fetchErr } = await supabase
        .from('study_sessions')
        .select('*')
        .eq('user_id', user!.id)
        .order('day_of_week');
      if (fetchErr) throw fetchErr;
      setSessions((fresh as SessionRow[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save your plan.');
    } finally {
      setSaving(false);
    }
  }

  const effort = (profile?.effort ?? 'medium') as Effort;
  const sessionMinutes = profile?.session_minutes ?? 60;
  const sessionsByDay = useMemo(() => {
    const map = new Map<number, SessionRow[]>();
    sessions.forEach((s) => {
      const list = map.get(s.day_of_week) ?? [];
      list.push(s);
      map.set(s.day_of_week, list);
    });
    return map;
  }, [sessions]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Loading your study plan...</p>
        </div>
      </div>
    );
  }

  const totalMinutes = sessions.reduce((sum, s) => sum + (s.duration_minutes ?? 0), 0);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              Your study plan
            </h1>
            <p className="mt-2 text-foreground-600">
              A weekly timetable built around your subjects and effort level.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/calendar"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              <i className="ri-calendar-2-line"></i>
              Open calendar
            </Link>
            <Link
              to="/diagnostic"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              <i className="ri-refresh-line"></i>
              Re-run diagnostic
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

        {/* Settings */}
        <section className="mt-8 rounded-lg border border-background-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
              <i className="ri-settings-3-line text-lg"></i>
            </span>
            <div>
              <h2 className="font-heading font-semibold text-lg text-foreground-950">Your effort</h2>
              <p className="text-sm text-foreground-600">Choose how much you want to study each week.</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-foreground-700 mb-2">Intensity</p>
              <div className="flex flex-wrap gap-2">
                {effortKeys.map((k) => {
                  const active = effort === k;
                  return (
                    <button
                      key={k}
                      onClick={() => applySettings(k, sessionMinutes)}
                      disabled={saving}
                      className={`px-5 py-2.5 rounded-full border text-sm font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-primary-500 border-primary-500 text-white'
                          : 'border-background-300 text-foreground-700 hover:border-primary-400'
                      }`}
                    >
                      {effortPresets[k].label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-foreground-500">
                {effortPresets[effort].days.length} study days per week.
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground-700 mb-2">Session length</p>
              <div className="flex flex-wrap gap-2">
                {sessionLengths.map((m) => {
                  const active = sessionMinutes === m;
                  return (
                    <button
                      key={m}
                      onClick={() => applySettings(effort, m)}
                      disabled={saving}
                      className={`px-4 py-2.5 rounded-full border text-sm font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-secondary-500 border-secondary-500 text-white'
                          : 'border-background-300 text-foreground-700 hover:border-secondary-400'
                      }`}
                    >
                      {m} min
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-foreground-500">
                {saving ? 'Saving...' : `${totalMinutes} minutes of study per week.`}
              </p>
            </div>
          </div>
        </section>

        {/* Timetable */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-lg text-foreground-950">This week</h2>
            {enrolledSubjects.length === 0 && (
              <Link
                to="/subjects"
                className="text-sm font-semibold text-primary-700 hover:text-primary-800 whitespace-nowrap"
              >
                Choose subjects →
              </Link>
            )}
          </div>

          {enrolledSubjects.length === 0 ? (
            <div className="rounded-lg border border-dashed border-background-300 bg-background-50 p-10 text-center">
              <i className="ri-calendar-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                Select some subjects first, then we&apos;ll build your weekly timetable.
              </p>
              <Link
                to="/subjects"
                className="mt-4 inline-flex px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                Choose subjects
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DAY_NAMES.map((day, idx) => {
                const daySessions = sessionsByDay.get(idx) ?? [];
                return (
                  <div
                    key={day}
                    className="rounded-lg border border-background-200 bg-white p-5 flex flex-col"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-semibold text-foreground-950">{day}</span>
                      {daySessions.length === 0 ? (
                        <span className="text-xs font-medium text-foreground-400">Rest day</span>
                      ) : (
                        <span className="text-xs font-medium text-foreground-500">
                          {daySessions.reduce((s, x) => s + x.duration_minutes, 0)} min
                        </span>
                      )}
                    </div>

                    <div className="mt-3 space-y-2">
                      {daySessions.length === 0 ? (
                        <p className="text-sm text-foreground-400">No session scheduled.</p>
                      ) : (
                        daySessions.map((s) => {
                          const done = s.status === 'completed';
                          return (
                            <div
                              key={s.id}
                              className="flex items-center justify-between gap-3 rounded-md border border-background-200 bg-background-50 px-4 py-3"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span className="w-9 h-9 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center shrink-0">
                                  <i className="ri-book-2-line"></i>
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-foreground-800 truncate">
                                    {s.subject_name}
                                  </p>
                                  <p className="text-xs text-foreground-500">{s.duration_minutes} min</p>
                                </div>
                              </div>
                              {done ? (
                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-700 whitespace-nowrap">
                                  <i className="ri-checkbox-circle-line"></i>Done
                                </span>
                              ) : (
                                <Link
                                  to={`/lesson/${s.id}`}
                                  className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-primary-500 text-white text-xs font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                                >
                                  Begin
                                </Link>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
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