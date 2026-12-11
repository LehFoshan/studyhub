import { getCurriculum } from '@/data/curriculum';
import type { MemberProfile, MemberRow, TaskResult, TaskRow } from '@/lib/classroom';

export type SubjectAccuracy = {
  code: string;
  title: string;
  attempts: number;
  correct: number;
  total: number;
  pct: number;
};

export type TopicAccuracy = {
  key: string;
  subjectCode: string;
  subjectTitle: string;
  topicIndex: number;
  topicTitle: string;
  subtopicIndex: number | null;
  subtopicTitle: string | null;
  attempts: number;
  correct: number;
  total: number;
  pct: number;
};

export type StudentAnalytics = {
  studentId: string;
  name: string;
  level: string | null;
  assignedQuizzes: number;
  completedQuizzes: number;
  completionPct: number;
  attempts: number;
  correct: number;
  total: number;
  pct: number | null;
  subjects: SubjectAccuracy[];
  weakSubjects: SubjectAccuracy[];
  weakestTopics: TopicAccuracy[];
  lastCompletedAt: string | null;
};

export type TaskSuggestion = {
  key: string;
  studentId: string;
  title: string;
  reason: string;
  subjectCode: string;
  topicIndex: number;
  subtopicIndex: number | null;
  pct: number;
};

export type ClassAnalytics = {
  students: StudentAnalytics[];
  classAverage: number | null;
  completionPct: number;
  assignedQuizzes: number;
  completedQuizzes: number;
  subjectAverages: SubjectAccuracy[];
  weakTopics: (TopicAccuracy & { struggling: number })[];
};

const WEAK_THRESHOLD = 70;

function pctOf(correct: number, total: number): number {
  if (!total) return 0;
  return Math.round((correct / total) * 100);
}

function topicKey(subjectCode: string, topicIndex: number, subtopicIndex: number | null): string {
  return `${subjectCode}|${topicIndex}|${subtopicIndex === null ? 'all' : subtopicIndex}`;
}

function topicLabel(task: TaskRow): {
  subjectTitle: string;
  topicTitle: string;
  subtopicTitle: string | null;
} {
  const subjectTitle = getCurriculum(task.subject_code ?? '')?.title ?? 'StudyHub';
  const topic = getCurriculum(task.subject_code ?? '')?.topics[task.topic_index ?? -1];
  const subtopic =
    topic && task.subtopic_index != null ? topic.subtopics[task.subtopic_index] : undefined;
  return {
    subjectTitle,
    topicTitle: topic?.title ?? 'Mixed revision',
    subtopicTitle: subtopic?.title ?? null,
  };
}

type Bucket = { correct: number; total: number; attempts: number };

function addTo(map: Map<string, Bucket>, key: string, correct: number, total: number) {
  const current = map.get(key) ?? { correct: 0, total: 0, attempts: 0 };
  current.correct += correct;
  current.total += total;
  current.attempts += 1;
  map.set(key, current);
}

function analyseStudent(
  member: MemberRow,
  profile: MemberProfile | undefined,
  tasks: TaskRow[],
  results: TaskResult[],
  taskMap: Map<number, TaskRow>
): StudentAnalytics {
  const assigned = tasks.filter(
    (t) => t.task_type !== 'text' && (t.student_id === null || t.student_id === member.student_id)
  );
  const own = results.filter(
    (r) => r.student_id === member.student_id && taskMap.has(r.task_id)
  );
  const completedIds = new Set(own.filter((r) => assigned.some((t) => t.id === r.task_id)).map((r) => r.task_id));

  const subjectBuckets = new Map<string, Bucket>();
  const topicBuckets = new Map<string, Bucket>();
  const topicMeta = new Map<string, TopicAccuracy>();

  let correct = 0;
  let total = 0;

  own.forEach((r) => {
    const task = taskMap.get(r.task_id);
    if (!task) return;
    correct += r.correct;
    total += r.total;
    if (task.task_type !== 'quiz' || !task.subject_code || task.topic_index == null) return;

    addTo(subjectBuckets, task.subject_code, r.correct, r.total);
    const key = topicKey(task.subject_code, task.topic_index, task.subtopic_index);
    addTo(topicBuckets, key, r.correct, r.total);
    if (!topicMeta.has(key)) {
      const label = topicLabel(task);
      topicMeta.set(key, {
        key,
        subjectCode: task.subject_code,
        subjectTitle: label.subjectTitle,
        topicIndex: task.topic_index,
        topicTitle: label.topicTitle,
        subtopicIndex: task.subtopic_index,
        subtopicTitle: label.subtopicTitle,
        attempts: 0,
        correct: 0,
        total: 0,
        pct: 0,
      });
    }
  });

  const subjects: SubjectAccuracy[] = [];
  subjectBuckets.forEach((bucket, code) => {
    subjects.push({
      code,
      title: getCurriculum(code)?.title ?? code,
      attempts: bucket.attempts,
      correct: bucket.correct,
      total: bucket.total,
      pct: pctOf(bucket.correct, bucket.total),
    });
  });
  subjects.sort((a, b) => a.pct - b.pct);

  const topics: TopicAccuracy[] = [];
  topicBuckets.forEach((bucket, key) => {
    const meta = topicMeta.get(key);
    if (!meta) return;
    topics.push({ ...meta, attempts: bucket.attempts, correct: bucket.correct, total: bucket.total, pct: pctOf(bucket.correct, bucket.total) });
  });
  topics.sort((a, b) => a.pct - b.pct || b.total - a.total);

  const weakTopics = topics.filter((t) => t.pct < WEAK_THRESHOLD);
  const weakestTopics = (weakTopics.length > 0 ? weakTopics : topics).slice(0, 3);

  const lastCompletedAt = own.reduce<string | null>((latest, r) => {
    if (!latest) return r.completed_at;
    return new Date(r.completed_at) > new Date(latest) ? r.completed_at : latest;
  }, null);

  return {
    studentId: member.student_id,
    name: profile?.display_name ?? 'Student',
    level: profile?.level ?? null,
    assignedQuizzes: assigned.length,
    completedQuizzes: completedIds.size,
    completionPct: assigned.length ? Math.round((completedIds.size / assigned.length) * 100) : 0,
    attempts: own.length,
    correct,
    total,
    pct: total ? pctOf(correct, total) : null,
    subjects,
    weakSubjects: subjects.filter((s) => s.pct < WEAK_THRESHOLD),
    weakestTopics,
    lastCompletedAt,
  };
}

export function buildClassAnalytics(
  members: MemberRow[],
  profiles: Record<string, MemberProfile>,
  tasks: TaskRow[],
  results: TaskResult[]
): ClassAnalytics {
  const taskMap = new Map<number, TaskRow>();
  tasks.forEach((t) => taskMap.set(t.id, t));

  const students = members.map((m) => analyseStudent(m, profiles[m.student_id], tasks, results, taskMap));
  students.sort((a, b) => {
    if (a.pct === null && b.pct === null) return a.name.localeCompare(b.name);
    if (a.pct === null) return 1;
    if (b.pct === null) return -1;
    return a.pct - b.pct;
  });

  const assignedQuizzes = students.reduce((n, s) => n + s.assignedQuizzes, 0);
  const completedQuizzes = students.reduce((n, s) => n + s.completedQuizzes, 0);
  const scored = students.filter((s) => s.total > 0);
  const totalCorrect = scored.reduce((n, s) => n + s.correct, 0);
  const totalQuestions = scored.reduce((n, s) => n + s.total, 0);

  const subjectMap = new Map<string, Bucket>();
  students.forEach((s) => {
    s.subjects.forEach((sub) => {
      const bucket = subjectMap.get(sub.code) ?? { correct: 0, total: 0, attempts: 0 };
      bucket.correct += sub.correct;
      bucket.total += sub.total;
      bucket.attempts += sub.attempts;
      subjectMap.set(sub.code, bucket);
    });
  });
  const subjectAverages: SubjectAccuracy[] = [];
  subjectMap.forEach((bucket, code) => {
    subjectAverages.push({
      code,
      title: getCurriculum(code)?.title ?? code,
      attempts: bucket.attempts,
      correct: bucket.correct,
      total: bucket.total,
      pct: pctOf(bucket.correct, bucket.total),
    });
  });
  subjectAverages.sort((a, b) => a.pct - b.pct);

  // Class-level weak topics: combine accuracy with how many students struggle there.
  const classTopicMap = new Map<string, Bucket>();
  const classTopicMeta = new Map<string, TopicAccuracy>();
  students.forEach((s) =>
    s.weakestTopics.forEach((t) => {
      addTo(classTopicMap, t.key, t.correct, t.total);
      if (!classTopicMeta.has(t.key)) classTopicMeta.set(t.key, t);
    })
  );

  const weakTopics: (TopicAccuracy & { struggling: number })[] = [];
  classTopicMap.forEach((bucket, key) => {
    const meta = classTopicMeta.get(key);
    if (!meta) return;
    const pct = pctOf(bucket.correct, bucket.total);
    if (pct >= WEAK_THRESHOLD) return;
    const struggling = students.filter((s) =>
      s.weakestTopics.some((t) => t.key === key)
    ).length;
    weakTopics.push({ ...meta, attempts: bucket.attempts, correct: bucket.correct, total: bucket.total, pct, struggling });
  });
  weakTopics.sort((a, b) => b.struggling - a.struggling || a.pct - b.pct);

  return {
    students,
    classAverage: totalQuestions ? pctOf(totalCorrect, totalQuestions) : null,
    completionPct: assignedQuizzes ? Math.round((completedQuizzes / assignedQuizzes) * 100) : 0,
    assignedQuizzes,
    completedQuizzes,
    subjectAverages,
    weakTopics: weakTopics.slice(0, 5),
  };
}

// Turn a student's weakest topics into ready-to-set quiz suggestions.
export function suggestionsForStudent(student: StudentAnalytics, limit = 2): TaskSuggestion[] {
  return student.weakestTopics
    .filter((t) => t.pct < WEAK_THRESHOLD)
    .slice(0, limit)
    .map((t) => {
      const subtopic = t.subtopicTitle ? ` \u2192 ${t.subtopicTitle}` : '';
      const target = `${t.subjectTitle} \u00b7 ${t.topicTitle}${subtopic}`;
      const reason =
        t.pct < 40
          ? `Urgent: ${t.pct}% on ${t.attempts} quiz${t.attempts === 1 ? '' : 'zes'} \u2014 rebuild the basics here.`
          : t.pct < 55
            ? `${t.pct}% across ${t.attempts} attempt${t.attempts === 1 ? '' : 's'} \u2014 needs another pass.`
            : `${t.pct}% is below target \u2014 a short drill should lift this.`;
      return {
        key: t.key,
        studentId: student.studentId,
        title: target,
        reason,
        subjectCode: t.subjectCode,
        topicIndex: t.topicIndex,
        subtopicIndex: t.subtopicIndex,
        pct: t.pct,
      };
    });
}

export function formatRelative(iso: string | null): string {
  if (!iso) return 'No quiz yet';
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return new Date(iso).toLocaleDateString();
}