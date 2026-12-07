import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import MonthGrid from './components/MonthGrid';
import DayDetail from './components/DayDetail';
import {
  MONTH_NAMES,
  buildCalendarMonth,
  buildWeeklySlots,
  computeStreak,
  entriesForDate,
  formatDuration,
  getEnrolledSubjects,
  toISODate,
  type CalendarDay,
  type CheckRow,
  type ProfileLike,
  type SessionRow,
  type SubjectRow,
  type UserSubjectRow,
} from '@/lib/plan';

type PracticeRow = { created_at: string };

export default function CalendarPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const today = new Date();
  const [cursor, setCursor] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [selectedISO, setSelectedISO] = useState(toISODate(today));

  const [profile, setProfile] = useState<ProfileLike | null>(null);
  const [subjects, setSubjects] = useState<SubjectRow[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubjectRow[]>([]);
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [checks, setChecks] = useState<CheckRow[]>([]);
  const [practice, setPractice] = useState<PracticeRow[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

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
      const [profileRes, subjectsRes, usRes, sessRes, checksRes, practiceRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user!.id).maybeSingle(),
        supabase.from('subjects').select('*').order('sort_order'),
        supabase.from('user_subjects').select('*').eq('user_id', user!.id),
        supabase.from('study_sessions').select('*').eq('user_id', user!.id),
        supabase.from('calendar_checks').select('*').eq('user_id', user!.id),
        supabase.from('practice_sessions').select('created_at').eq('user_id', user!.id),
      ]);
      if (profileRes.error) throw profileRes.error;
      if (subjectsRes.error) throw subjectsRes.error;
      if (usRes.error) throw usRes.error;
      if (sessRes.error) throw sessRes.error;
      if (checksRes.error) throw checksRes.error;
      if (practiceRes.error) throw practiceRes.error;

      setProfile(profileRes.data as ProfileLike);
      setSubjects((subjectsRes.data as SubjectRow[]) ?? []);
      setUserSubjects((usRes.data as UserSubjectRow[]) ?? []);
      setSessions((sessRes.data as SessionRow[]) ?? []);
      setChecks((checksRes.data as CheckRow[]) ?? []);
      setPractice((practiceRes.data as PracticeRow[]) ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load your calendar.');
    } finally {
      setLoading(false);
    }
  }

  const enrolled = useMemo(
    () => getEnrolledSubjects(profile, subjects, userSubjects),
    [profile, subjects, userSubjects]
  );

  const slots = useMemo(() => {
    const effort = (profile?.effort ?? 'medium') as 'light' | 'medium' | 'heavy';
    return buildWeeklySlots(sessions, enrolled, effort, profile?.session_minutes ?? 60);
  }, [sessions, enrolled, profile]);

  const checkByDate = useMemo(() => {
    const map: Record<string, CheckRow> = {};
    checks.forEach((row) => {
      map[row.check_date] = row;
    });
    return map;
  }, [checks]);

  const days = useMemo(
    () => buildCalendarMonth(cursor.year, cursor.month, slots, checkByDate),
    [cursor, slots, checkByDate]
  );

  const selectedDay = useMemo(
    () => days.find((d) => d.iso === selectedISO) ?? null,
    [days, selectedISO]
  );

  const todayEntries = useMemo(
    () => entriesForDate(new Date(), slots, checkByDate),
    [slots, checkByDate]
  );

  const streak = useMemo(() => {
    const dates = [
      ...checks.map((c) => c.check_date),
      ...practice.map((p) => p.created_at.slice(0, 10)),
    ];
    return computeStreak(dates);
  }, [checks, practice]);

  const monthStats = useMemo(() => {
    const inMonth = days.filter((d) => d.inMonth);
    const studyDays = inMonth.filter((d) => d.entries.length > 0).length;
    const minutes = inMonth.reduce(
      (sum, d) => sum + d.entries.reduce((n, e) => n + e.durationMinutes, 0),
      0
    );
    const done = checks.filter((c) => {
      const d = new Date(c.check_date);
      return d.getMonth() === cursor.month && d.getFullYear() === cursor.year;
    }).length;
    return { studyDays, minutes, done };
  }, [days, checks, cursor]);

  function goMonth(delta: number) {
    const next = new Date(cursor.year, cursor.month + delta, 1);
    const nextDays = buildCalendarMonth(
      next.getFullYear(),
      next.getMonth(),
      slots,
      checkByDate
    );
    setCursor({ year: next.getFullYear(), month: next.getMonth() });
    const first = nextDays.find((d) => d.inMonth && d.entries.length > 0);
    setSelectedISO(first ? first.iso : toISODate(next));
  }

  function goToday() {
    const now = new Date();
    setCursor({ year: now.getFullYear(), month: now.getMonth() });
    setSelectedISO(toISODate(now));
  }

  async function toggleCheck(day: CalendarDay, subjectCode: string, checked: boolean) {
    if (!user) return;
    setSaving(true);
    setError('');
    try {
      if (checked) {
        const { error: upsertError } = await supabase.from('calendar_checks').upsert(
          {
            user_id: user.id,
            check_date: day.iso,
            subject_code: subjectCode,
          },
          { onConflict: 'user_id,check_date' }
        );
        if (upsertError) throw upsertError;
        setChecks((prev) => [
          ...prev.filter((c) => c.check_date !== day.iso),
          { check_date: day.iso, subject_code: subjectCode, topic_index: 0 },
        ]);
      } else {
        const { error: deleteError } = await supabase
          .from('calendar_checks')
          .delete()
          .eq('user_id', user.id)
          .eq('check_date', day.iso);
        if (deleteError) throw deleteError;
        setChecks((prev) => prev.filter((c) => c.check_date !== day.iso));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update this day.');
    } finally {
      setSaving(false);
    }
  }

  const firstName =
    profile?.display_name?.split(' ')[0] || user?.email?.split('@')[0] || 'there';
  const levelLabel = profile?.level === 'a_level' ? 'A Level' : 'IGCSE';

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Building your calendar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-100 text-accent-800 text-xs font-semibold">
              <i className="ri-sparkling-2-line"></i>
              Personalised for {firstName}
            </span>
            <h1 className="mt-3 font-heading text-3xl md:text-4xl font-extrabold text-foreground-950">
              Your study calendar
            </h1>
            <p className="mt-2 text-foreground-600 max-w-2xl">
              Every study day, mapped to the exact topic to learn next — built from your subjects,
              effort level and progress.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-background-200 text-sm font-semibold text-foreground-800 whitespace-nowrap">
              <i className="ri-graduation-cap-line text-primary-600"></i>
              {levelLabel}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500 text-white text-sm font-bold whitespace-nowrap">
              <i className="ri-fire-line"></i>
              {streak}-day streak
            </span>
            <Link
              to="/plan"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              <i className="ri-settings-3-line"></i>
              Study plan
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

        {enrolled.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-background-300 bg-white p-10 text-center">
            <span className="w-14 h-14 mx-auto rounded-2xl bg-primary-100 text-primary-700 flex items-center justify-center">
              <i className="ri-calendar-todo-line text-2xl"></i>
            </span>
            <h2 className="mt-4 font-heading text-xl font-bold text-foreground-950">
              Let&apos;s set up your subjects first
            </h2>
            <p className="mt-2 text-sm text-foreground-600 max-w-md mx-auto">
              Pick your subjects and exam boards, and your calendar will fill itself with the right
              topics on the right days.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
              <Link
                to="/subjects"
                className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                Choose subjects
              </Link>
              <Link
                to="/diagnostic"
                className="px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
              >
                Take diagnostic
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Today focus */}
            <section className="mt-8 rounded-xl bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-800 text-white p-6 md:p-8 relative overflow-hidden">
              <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-white/10 blur-2xl"></div>
              <div className="absolute bottom-0 left-24 w-40 h-40 rounded-full bg-accent-400/20 blur-2xl"></div>

              <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                    Today · {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}
                  </p>
                  {todayEntries.length === 0 ? (
                    <>
                      <h2 className="mt-2 font-heading text-2xl font-bold">Rest day — nice work</h2>
                      <p className="mt-1 text-sm text-white/75">
                        Nothing scheduled today. If you&apos;re feeling fresh, a quick flashcard
                        review goes a long way.
                      </p>
                    </>
                  ) : (
                    <>
                      <h2 className="mt-2 font-heading text-2xl md:text-3xl font-bold">
                        {todayEntries[0].subjectName}
                        <span className="text-white/60 font-medium"> · </span>
                        {formatDuration(todayEntries[0].durationMinutes)}
                      </h2>
                      <p className="mt-1 text-sm md:text-base text-white/85">
                        {todayEntries[0].topicTitle}
                      </p>
                      {todayEntries[0].checked && (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
                          <i className="ri-checkbox-circle-fill"></i> Marked complete
                        </p>
                      )}
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                  {todayEntries.length > 0 && (
                    <Link
                      to={`/learn/${todayEntries[0].subjectCode}/${todayEntries[0].topicIndex}`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-primary-800 text-sm font-bold hover:bg-background-100 transition-colors whitespace-nowrap"
                    >
                      <i className="ri-play-circle-line"></i>
                      {todayEntries[0].checked ? 'Revisit lesson' : "Start today's lesson"}
                    </Link>
                  )}
                  <Link
                    to="/practice?mode=cram"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/15 backdrop-blur-sm text-white text-sm font-semibold hover:bg-white/25 transition-colors whitespace-nowrap"
                  >
                    <i className="ri-flashlight-line"></i>
                    Cram test
                  </Link>
                </div>
              </div>
            </section>

            {/* Month stats */}
            <section className="mt-6 grid grid-cols-3 gap-3 md:gap-4">
              {[
                { icon: 'ri-calendar-check-line', value: monthStats.studyDays, label: 'Study days' },
                { icon: 'ri-time-line', value: formatDuration(monthStats.minutes), label: 'Planned time' },
                { icon: 'ri-checkbox-circle-line', value: monthStats.done, label: 'Days completed' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-background-200 bg-white p-4 flex items-center gap-3"
                >
                  <span className="hidden sm:flex w-10 h-10 rounded-lg bg-background-100 text-primary-700 items-center justify-center shrink-0">
                    <i className={`${stat.icon} text-lg`}></i>
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-lg md:text-xl font-bold text-foreground-950 truncate">
                      {stat.value}
                    </p>
                    <p className="text-[11px] md:text-xs text-foreground-500">{stat.label}</p>
                  </div>
                </div>
              ))}
            </section>

            {/* Calendar + detail */}
            <section className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-heading text-xl font-bold text-foreground-950">
                    {MONTH_NAMES[cursor.month]} {cursor.year}
                  </h2>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={goToday}
                      className="px-3 py-1.5 rounded-full border border-background-300 text-xs font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => goMonth(-1)}
                      aria-label="Previous month"
                      className="w-9 h-9 rounded-full border border-background-300 flex items-center justify-center text-foreground-600 hover:border-primary-400 transition-colors"
                    >
                      <i className="ri-arrow-left-s-line"></i>
                    </button>
                    <button
                      type="button"
                      onClick={() => goMonth(1)}
                      aria-label="Next month"
                      className="w-9 h-9 rounded-full border border-background-300 flex items-center justify-center text-foreground-600 hover:border-primary-400 transition-colors"
                    >
                      <i className="ri-arrow-right-s-line"></i>
                    </button>
                  </div>
                </div>

                <MonthGrid days={days} selectedISO={selectedISO} onSelect={setSelectedISO} />

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-foreground-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-primary-200"></span> Scheduled session
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="ri-checkbox-circle-fill text-primary-500"></i> Completed
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary-500"></span> Today
                  </span>
                  <Link to="/flashcards" className="ml-auto inline-flex items-center gap-1 font-semibold text-secondary-700 hover:text-secondary-800">
                    <i className="ri-stack-line"></i> Review flashcards
                  </Link>
                </div>
              </div>

              <div className="lg:sticky lg:top-20 space-y-4">
                <DayDetail day={selectedDay} saving={saving} onToggle={toggleCheck} />

                <div className="rounded-xl border border-background-200 bg-white p-5">
                  <h3 className="font-heading font-semibold text-foreground-950 flex items-center gap-2">
                    <i className="ri-lightbulb-line text-accent-600"></i>
                    How this works
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-foreground-600">
                    <li className="flex items-start gap-2">
                      <i className="ri-arrow-right-s-line text-primary-600 mt-0.5"></i>
                      Topics advance automatically each week, so you always know what&apos;s next.
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-arrow-right-s-line text-primary-600 mt-0.5"></i>
                      Harder subjects and weaker diagnostic scores get more sessions.
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-arrow-right-s-line text-primary-600 mt-0.5"></i>
                      Change your intensity on the study plan page — the calendar updates instantly.
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}