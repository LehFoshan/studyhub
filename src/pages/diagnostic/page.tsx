import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import PlanView from './components/PlanView';
import { questions as questionBank, groupQuestionsByTopic } from '@/data/questions';
import { generateSchedule, type Effort } from '@/lib/schedule';

type Profile = {
  id: string;
  display_name: string | null;
  level: string;
  target_university: string | null;
  target_course: string | null;
  effort: string;
  session_minutes: number;
};

type Subject = {
  id: number;
  code: string;
  name: string;
  level: string;
  is_mandatory: boolean;
  description: string;
  tier: number;
};

type UserSubject = {
  id: number;
  subject_id: number;
  level: string;
  tier: number | null;
};

type ExamQuestion = {
  subjectId: number;
  subjectName: string;
  topic: string;
  q: string;
  options: string[];
  answer: number;
};

type TopicBreakdown = {
  topic: string;
  correct: number;
  total: number;
};

type SubjectResult = {
  subject: Subject;
  score: number;
  rating: number;
  combined: number;
  correct: number;
  total: number;
};

type PlanGoal = { id: number; title: string; description: string | null };
type PlanTask = {
  id: number;
  goal_id: number;
  title: string;
  description: string | null;
  priority: string;
  subject_name: string | null;
};

type Step = 'intro' | 'quiz' | 'rating' | 'result';

export default function Diagnostic() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [step, setStep] = useState<Step>('intro');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [rating, setRating] = useState(3);
  const [result, setResult] = useState<SubjectResult | null>(null);
  const [topicBreakdown, setTopicBreakdown] = useState<TopicBreakdown[]>([]);
  const [plan, setPlan] = useState<{ goals: PlanGoal[]; tasks: PlanTask[] } | null>(null);
  const [generating, setGenerating] = useState(false);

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
        supabase.from('profiles').select('*').eq('id', user!.id).maybeSingle(),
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
      setError(err instanceof Error ? err.message : 'Failed to load your diagnostic.');
    } finally {
      setLoading(false);
    }
  }

  const isALevel = profile?.level === 'a_level';

  const enrolledSubjects = useMemo(() => {
    if (!profile) return [] as Subject[];
    const availableAt = (s: Subject) => s.level === 'both' || s.level === profile.level;
    const mandatory = subjects.filter((s) => s.is_mandatory && availableAt(s) && !isALevel);
    const mandatoryIds = new Set(mandatory.map((s) => s.id));
    const enrolledIds = new Set(
      userSubjects.filter((us) => us.level === profile.level).map((us) => us.subject_id)
    );
    const optional = subjects.filter(
      (s) => availableAt(s) && !mandatoryIds.has(s.id) && enrolledIds.has(s.id)
    );
    return [...mandatory, ...optional];
  }, [profile, subjects, userSubjects, isALevel]);

  // Topic + question counts per subject for the picker screen.
  const subjectMeta = useMemo(() => {
    const map = new Map<number, { topics: string[]; count: number }>();
    enrolledSubjects.forEach((s) => {
      const qs = questionBank[s.code] ?? [];
      const topics = groupQuestionsByTopic(qs).map((g) => g.topic);
      map.set(s.id, { topics, count: qs.length });
    });
    return map;
  }, [enrolledSubjects]);

  const examQuestions = useMemo<ExamQuestion[]>(() => {
    if (!selectedSubject) return [];
    const qs = questionBank[selectedSubject.code] ?? [];
    return qs.map((q) => ({
      subjectId: selectedSubject.id,
      subjectName: selectedSubject.name,
      topic: q.topic,
      q: q.q,
      options: q.options,
      answer: q.answer,
    }));
  }, [selectedSubject]);

  const topicGroups = useMemo(
    () => groupQuestionsByTopic(examQuestions),
    [examQuestions]
  );

  // A list of topic labels in order of appearance across the flat question list.
  const topicOrder = useMemo(() => {
    const seen: string[] = [];
    examQuestions.forEach((q) => {
      if (!seen.includes(q.topic)) seen.push(q.topic);
    });
    return seen;
  }, [examQuestions]);

  function startQuiz(subject: Subject) {
    setSelectedSubject(subject);
    setAnswers(new Array((questionBank[subject.code] ?? []).length).fill(-1));
    setCurrentIdx(0);
    setRating(3);
    setResult(null);
    setTopicBreakdown([]);
    setPlan(null);
    setStep('quiz');
  }

  function selectAnswer(optionIndex: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIdx] = optionIndex;
      return next;
    });
  }

  function nextQuestion() {
    if (currentIdx < examQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setStep('rating');
    }
  }

  function prevQuestion() {
    setCurrentIdx((i) => Math.max(0, i - 1));
  }

  function computeResult(): { result: SubjectResult; breakdown: TopicBreakdown[] } {
    let correct = 0;
    const tally = new Map<string, { correct: number; total: number }>();
    examQuestions.forEach((q, i) => {
      const entry = tally.get(q.topic) ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (answers[i] === q.answer) {
        entry.correct += 1;
        correct += 1;
      }
      tally.set(q.topic, entry);
    });
    const total = examQuestions.length;
    const score = total ? Math.round((correct / total) * 100) : 0;
    const ratingPct = ((rating - 1) / 4) * 100;
    const combined = Math.round(score * 0.6 + ratingPct * 0.4);
    const breakdown: TopicBreakdown[] = topicOrder.map((topic) => ({
      topic,
      correct: tally.get(topic)?.correct ?? 0,
      total: tally.get(topic)?.total ?? 0,
    }));
    return {
      result: {
        subject: selectedSubject!,
        score,
        rating,
        combined,
        correct,
        total,
      },
      breakdown,
    };
  }

  async function finishRating() {
    const { result: computed, breakdown } = computeResult();
    setResult(computed);
    setTopicBreakdown(breakdown);

    // Persist this subject's result (replace any previous entry for it).
    try {
      await supabase
        .from('diagnostic_results')
        .delete()
        .eq('user_id', user!.id)
        .eq('subject_id', selectedSubject!.id);
      await supabase.from('diagnostic_results').insert({
        user_id: user!.id,
        subject_id: selectedSubject!.id,
        score: computed.score,
        self_rating: computed.rating,
      });
    } catch {
      // non-fatal: result still shown, plan can retry.
    }
    setStep('result');
  }

  // Build a combined result for every enrolled subject by merging the freshly
  // saved diagnostic result with any previously stored results.
  async function buildAllResults(fresh: SubjectResult): Promise<SubjectResult[]> {
    const { data } = await supabase
      .from('diagnostic_results')
      .select('*')
      .eq('user_id', user!.id);
    const stored = (data ?? []) as { subject_id: number; score: number; self_rating: number }[];

    return enrolledSubjects.map((s) => {
      const freshRow =
        s.id === fresh.subject.id
          ? { subject_id: s.id, score: fresh.score, self_rating: fresh.rating }
          : stored.find((r) => r.subject_id === s.id);
      const score = freshRow ? Number(freshRow.score) : 0;
      const ratingValue = freshRow ? freshRow.self_rating : 3;
      const ratingPct = ((ratingValue - 1) / 4) * 100;
      const combined = Math.round(score * 0.6 + ratingPct * 0.4);
      return {
        subject: s,
        score,
        rating: ratingValue,
        combined,
        correct: 0,
        total: 0,
      };
    });
  }

  async function generatePlan() {
    if (!result) return;
    setGenerating(true);
    setError('');

    try {
      const computed = await buildAllResults(result);
      const weak = computed.filter((r) => r.combined < 60);
      const medium = computed.filter((r) => r.combined >= 60 && r.combined <= 80);
      const strong = computed.filter((r) => r.combined > 80);

      // Clear previous plan output only (keep per-subject diagnostic results).
      const { data: oldGoals } = await supabase
        .from('study_goals')
        .select('id')
        .eq('user_id', user!.id);
      const oldGoalIds = (oldGoals ?? []).map((g) => g.id);
      if (oldGoalIds.length) {
        await supabase.from('study_tasks').delete().in('goal_id', oldGoalIds);
      }
      await supabase.from('study_goals').delete().eq('user_id', user!.id);

      type GoalSpec = {
        key: string;
        title: string;
        description: string;
        target_university?: string | null;
        target_course?: string | null;
      };
      const goalSpecs: GoalSpec[] = [];
      if (weak.length)
        goalSpecs.push({
          key: 'weak',
          title: `Build foundations in ${weak.map((r) => r.subject.name).join(', ')}`,
          description:
            'Focus on core concepts and topic fundamentals before moving on to exam practice.',
        });
      if (medium.length)
        goalSpecs.push({
          key: 'medium',
          title: `Strengthen ${medium.map((r) => r.subject.name).join(', ')}`,
          description: 'Consolidate understanding and begin regular past-paper practice.',
        });
      if (strong.length)
        goalSpecs.push({
          key: 'strong',
          title: `Maintain momentum in ${strong.map((r) => r.subject.name).join(', ')}`,
          description: 'Keep your strongest subjects sharp with light, regular review.',
        });
      if (isALevel && profile?.target_university)
        goalSpecs.push({
          key: 'uni',
          title: `Progress toward ${profile.target_university}`,
          description: `Work toward your ${
            profile.target_course || 'chosen'
          } application at ${profile.target_university}.`,
          target_university: profile.target_university,
          target_course: profile.target_course,
        });

      const goalIdByKey: Record<string, number> = {};
      for (const spec of goalSpecs) {
        const { data, error: gErr } = await supabase
          .from('study_goals')
          .insert({
            user_id: user!.id,
            title: spec.title,
            description: spec.description,
            target_university: spec.target_university ?? null,
            target_course: spec.target_course ?? null,
            status: 'active',
          })
          .select('id')
          .single();
        if (gErr) throw gErr;
        goalIdByKey[spec.key] = data.id;
      }

      type TaskRow = {
        goal_id: number;
        subject_id: number | null;
        title: string;
        description: string;
        priority: string;
        status: string;
        subject_name: string | null;
      };
      const taskRows: TaskRow[] = [];
      computed.forEach((r) => {
        if (r.combined < 60 && goalIdByKey.weak) {
          taskRows.push({
            goal_id: goalIdByKey.weak,
            subject_id: r.subject.id,
            subject_name: r.subject.name,
            title: `Revise ${r.subject.name} fundamentals`,
            description: `You scored ${r.score}% with confidence ${r.rating}/5. Start with the basics.`,
            priority: 'high',
            status: 'pending',
          });
        } else if (r.combined <= 80 && goalIdByKey.medium) {
          taskRows.push({
            goal_id: goalIdByKey.medium,
            subject_id: r.subject.id,
            subject_name: r.subject.name,
            title: `Practice ${r.subject.name} past papers`,
            description: `You scored ${r.score}%. Reinforce with timed past-paper practice.`,
            priority: 'medium',
            status: 'pending',
          });
        } else if (goalIdByKey.strong) {
          taskRows.push({
            goal_id: goalIdByKey.strong,
            subject_id: r.subject.id,
            subject_name: r.subject.name,
            title: `Weekly ${r.subject.name} review`,
            description: `You scored ${r.score}%. Keep it sharp with a short weekly review.`,
            priority: 'low',
            status: 'pending',
          });
        }
      });
      if (goalIdByKey.uni) {
        taskRows.push({
          goal_id: goalIdByKey.uni,
          subject_id: null,
          subject_name: null,
          title: `Research entry requirements for ${profile!.target_university}`,
          description: 'Look up the grades and subjects required for your target course.',
          priority: 'medium',
          status: 'pending',
        });
      }

      const insertedTasks: PlanTask[] = [];
      if (taskRows.length) {
        const { data: taskData, error: tErr } = await supabase
          .from('study_tasks')
          .insert(
            taskRows.map((t) => ({
              goal_id: t.goal_id,
              subject_id: t.subject_id,
              title: t.title,
              description: t.description,
              priority: t.priority,
              status: t.status,
            }))
          )
          .select('id, goal_id, title, description, priority, status');
        if (tErr) throw tErr;
        (taskData ?? []).forEach((t, i) => {
          insertedTasks.push({
            id: t.id,
            goal_id: t.goal_id,
            title: t.title,
            description: t.description,
            priority: t.priority,
            subject_name: taskRows[i]?.subject_name ?? null,
          });
        });
      }

      // Generate the weekly timetable from effort + difficulty tiers.
      const scheduleSubjects = enrolledSubjects.map((s) => {
        const us = userSubjects.find(
          (u) => u.subject_id === s.id && u.level === profile!.level
        );
        return { id: s.id, code: s.code, name: s.name, tier: us?.tier ?? s.tier };
      });
      const scores: Record<number, number> = {};
      computed.forEach((r) => {
        scores[r.subject.id] = r.combined;
      });
      const schedule = generateSchedule(
        scheduleSubjects,
        scores,
        (profile?.effort ?? 'medium') as Effort,
        profile?.session_minutes ?? 60
      );
      await supabase.from('study_sessions').delete().eq('user_id', user!.id);
      if (schedule.length) {
        const { error: schedErr } = await supabase.from('study_sessions').insert(
          schedule.map((s, i) => ({
            user_id: user!.id,
            day_of_week: s.dayOfWeek,
            subject_id: s.subjectId,
            subject_code: s.subjectCode,
            subject_name: s.subjectName,
            duration_minutes: s.durationMinutes,
            sort_order: i,
            status: 'pending',
          }))
        );
        if (schedErr) throw schedErr;
      }

      setPlan({
        goals: goalSpecs.map((g) => ({
          id: goalIdByKey[g.key],
          title: g.title,
          description: g.description,
        })),
        tasks: insertedTasks,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate your study plan.');
    } finally {
      setGenerating(false);
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Preparing your diagnostic...</p>
        </div>
      </div>
    );
  }

  const currentQ = examQuestions[currentIdx];
  const currentTopicLabel = currentQ?.topic ?? '';

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Intro — choose a subject */}
        {step === 'intro' && (
          <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
            <span className="w-12 h-12 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center">
              <i className="ri-focus-3-line text-xl"></i>
            </span>
            <h1 className="mt-4 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
              Your diagnostic
            </h1>
            <p className="mt-3 text-foreground-600">
              Pick one subject to diagnose. Each subject is broken into topics with detailed,
              auto-scored questions — so you get a clear picture of exactly where you stand, topic
              by topic.
            </p>

            {enrolledSubjects.length === 0 ? (
              <div className="mt-6 rounded-lg bg-background-50 border border-background-200 p-6 text-center">
                <p className="text-sm text-foreground-600">You haven&apos;t selected any subjects yet.</p>
                <Link
                  to="/subjects"
                  className="mt-4 inline-flex px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                >
                  Choose subjects first
                </Link>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {enrolledSubjects.map((s) => {
                  const meta = subjectMeta.get(s.id);
                  const count = meta?.count ?? 0;
                  const topicCount = meta?.topics.length ?? 0;
                  return (
                    <button
                      key={s.id}
                      onClick={() => startQuiz(s)}
                      className="text-left rounded-lg border border-background-200 bg-background-50 hover:border-primary-400 hover:bg-primary-50 transition-colors p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground-900">{s.name}</span>
                        <i className="ri-arrow-right-line text-primary-500"></i>
                      </div>
                      <p className="mt-1 text-xs text-foreground-500">
                        {count} {count === 1 ? 'question' : 'questions'} · {topicCount}{' '}
                        {topicCount === 1 ? 'topic' : 'topics'}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {(meta?.topics ?? []).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-medium text-foreground-600 bg-white border border-background-200 px-2 py-0.5 rounded-full whitespace-nowrap"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Quiz */}
        {step === 'quiz' && currentQ && selectedSubject && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-foreground-600">
                Question {currentIdx + 1} of {examQuestions.length}
              </span>
              <button
                onClick={() => setStep('intro')}
                className="text-xs font-medium text-foreground-500 hover:text-primary-600 transition-colors whitespace-nowrap"
              >
                <i className="ri-close-line mr-1"></i>Switch subject
              </button>
            </div>
            <div className="h-2 rounded-full bg-background-100 overflow-hidden mb-6">
              <div
                className="h-full bg-primary-500 transition-all"
                style={{ width: `${((currentIdx + 1) / examQuestions.length) * 100}%` }}
              ></div>
            </div>

            <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold text-secondary-800 bg-secondary-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                  {selectedSubject.name}
                </span>
                <span className="text-xs font-medium text-foreground-500">
                  <i className="ri-price-tag-3-line mr-1"></i>
                  {currentTopicLabel}
                </span>
              </div>

              <h2 className="font-heading text-lg md:text-xl font-semibold text-foreground-950">
                {currentQ.q}
              </h2>
              <div className="mt-6 space-y-3">
                {currentQ.options.map((opt, i) => {
                  const selected = answers[currentIdx] === i;
                  return (
                    <button
                      key={i}
                      onClick={() => selectAnswer(i)}
                      className={`w-full text-left rounded-md border px-4 py-3 text-sm transition-colors ${
                        selected
                          ? 'border-primary-500 bg-primary-50 text-foreground-900'
                          : 'border-background-300 text-foreground-700 hover:border-primary-300'
                      }`}
                    >
                      <span className="font-semibold text-foreground-400 mr-2">
                        {String.fromCharCode(65 + i)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={prevQuestion}
                  disabled={currentIdx === 0}
                  className="px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  <i className="ri-arrow-left-line mr-1"></i>Back
                </button>
                <button
                  onClick={nextQuestion}
                  disabled={answers[currentIdx] === -1}
                  className="px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {currentIdx === examQuestions.length - 1 ? 'Finish quiz' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Self-rating (single subject) */}
        {step === 'rating' && selectedSubject && (
          <div className="rounded-lg border border-background-200 bg-white p-6 md:p-8">
            <h1 className="font-heading text-2xl font-bold text-foreground-950">
              How confident are you?
            </h1>
            <p className="mt-2 text-foreground-600">
              Rate your overall confidence in {selectedSubject.name}. This helps fine-tune your plan.
            </p>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-foreground-800">{selectedSubject.name}</p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => setRating(n)}
                    className={`w-10 h-10 rounded-full border text-sm font-semibold transition-colors ${
                      rating >= n
                        ? 'bg-accent-500 border-accent-500 text-white'
                        : 'border-background-300 text-foreground-500 hover:border-accent-400'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setStep('quiz')}
                className="px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 whitespace-nowrap"
              >
                <i className="ri-arrow-left-line mr-1"></i>Back to quiz
              </button>
              <button
                onClick={finishRating}
                className="px-6 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                See my results
              </button>
            </div>
          </div>
        )}

        {/* Results (single subject) */}
        {step === 'result' && result && (
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
                  {result.subject.name}
                </h1>
                <p className="mt-2 text-foreground-600">
                  Here&apos;s how you did, based on your quiz and confidence rating.
                </p>
              </div>
              <button
                onClick={() => setStep('intro')}
                className="shrink-0 px-4 py-2 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 whitespace-nowrap"
              >
                <i className="ri-arrow-left-line mr-1"></i>Subjects
              </button>
            </div>

            <div className="mt-6 rounded-lg border border-background-200 bg-white p-6">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground-800">{result.subject.name}</span>
                  {result.combined < 60 ? (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-accent-100 text-accent-900 whitespace-nowrap">
                      Needs work
                    </span>
                  ) : result.combined <= 80 ? (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary-100 text-secondary-900 whitespace-nowrap">
                      On track
                    </span>
                  ) : (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary-100 text-primary-800 whitespace-nowrap">
                      Strong
                    </span>
                  )}
                </div>
                <span className="text-2xl font-bold text-foreground-900">{result.combined}%</span>
              </div>
              <div className="h-2 rounded-full bg-background-100 overflow-hidden">
                <div
                  className={`h-full ${
                    result.combined < 60
                      ? 'bg-accent-500'
                      : result.combined <= 80
                        ? 'bg-secondary-500'
                        : 'bg-primary-500'
                  }`}
                  style={{ width: `${result.combined}%` }}
                ></div>
              </div>
              <p className="mt-1 text-xs text-foreground-500">
                Quiz {result.score}% · Confidence {result.rating}/5
              </p>
            </div>

            {/* Per-topic breakdown */}
            {topicBreakdown.length > 0 && (
              <div className="mt-5 rounded-lg border border-background-200 bg-white p-6">
                <h2 className="font-heading text-base font-semibold text-foreground-950">
                  Topic breakdown
                </h2>
                <p className="mt-1 text-sm text-foreground-500">
                  See which topics you nailed and which need more work.
                </p>
                <div className="mt-4 space-y-4">
                  {topicBreakdown.map((tb) => {
                    const pct = tb.total ? Math.round((tb.correct / tb.total) * 100) : 0;
                    return (
                      <div key={tb.topic}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-foreground-800">{tb.topic}</span>
                          <span className="text-xs text-foreground-500">
                            {tb.correct}/{tb.total} correct
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-background-100 overflow-hidden">
                          <div
                            className={`h-full ${
                              pct < 50
                                ? 'bg-accent-500'
                                : pct < 80
                                  ? 'bg-secondary-500'
                                  : 'bg-primary-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!plan ? (
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={generatePlan}
                  disabled={generating}
                  className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  {generating ? (
                    <>
                      <i className="ri-loader-4-line animate-spin mr-2"></i>Generating...
                    </>
                  ) : (
                    'Generate my study plan'
                  )}
                </button>
                <button
                  onClick={() => setStep('intro')}
                  className="px-6 py-3 rounded-full border border-background-300 text-sm font-medium text-foreground-600 hover:border-primary-400 whitespace-nowrap"
                >
                  Diagnose another subject
                </button>
              </div>
            ) : (
              <div className="mt-6">
                <div className="rounded-lg bg-primary-50 border border-primary-200 p-4 flex items-center gap-3">
                  <i className="ri-checkbox-circle-line text-xl text-primary-600"></i>
                  <p className="text-sm text-primary-900">Your personalised study plan is ready.</p>
                </div>
                <PlanView goals={plan.goals} tasks={plan.tasks} />
                <Link
                  to="/dashboard"
                  className="mt-6 inline-flex px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                >
                  Go to dashboard
                </Link>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={loadData} className="font-semibold underline whitespace-nowrap ml-3">
              Retry
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}