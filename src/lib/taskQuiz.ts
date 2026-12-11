import { getCurriculum } from '@/data/curriculum';
import type { Question } from '@/data/questions';
import type { CustomQuestion, TaskRow } from '@/lib/classroom';
import { shuffle } from '@/lib/quizBuilder';

export const TASK_QUIZ_SIZE = 15;

export type TaskQuiz = {
  questions: Question[];
  label: string;
};

function toQuestionList(custom: CustomQuestion[] | null): Question[] {
  if (!custom) return [];
  return custom
    .filter((item) => item.q.trim() && item.options.filter((o) => o.trim()).length >= 2)
    .map((item) => ({
      topic: 'Set by your teacher',
      q: item.q,
      options: item.options,
      answer: item.answer,
    }));
}

// Human-readable description of what a task links to.
export function describeTaskTarget(task: TaskRow): string {
  if (task.task_type === 'custom') {
    const count = task.questions?.length ?? 0;
    return `${count} question${count === 1 ? '' : 's'} written by your teacher`;
  }
  if (task.task_type !== 'quiz' || !task.subject_code) return 'Instructions';

  const curriculum = getCurriculum(task.subject_code);
  if (!curriculum) return 'Website quiz';
  const topic = curriculum.topics[task.topic_index ?? -1];
  if (!topic) return curriculum.title;
  const subtopic =
    task.subtopic_index != null ? topic.subtopics[task.subtopic_index] : undefined;
  return subtopic
    ? `${curriculum.title} \u00b7 ${topic.title} \u2192 ${subtopic.title}`
    : `${curriculum.title} \u00b7 ${topic.title}`;
}

// Build the actual questions a student answers for a task.
export function buildTaskQuiz(task: TaskRow): TaskQuiz {
  if (task.task_type === 'custom') {
    return { questions: toQuestionList(task.questions), label: describeTaskTarget(task) };
  }

  if (task.task_type !== 'quiz' || !task.subject_code) {
    return { questions: [], label: 'Instructions' };
  }

  const curriculum = getCurriculum(task.subject_code);
  const topic = curriculum?.topics[task.topic_index ?? -1];
  if (!topic) return { questions: [], label: 'Website quiz' };

  const subtopic =
    task.subtopic_index != null ? topic.subtopics[task.subtopic_index] : undefined;
  const pool: Question[] = subtopic ? subtopic.quiz : topic.quiz;

  return {
    questions: shuffle(pool).slice(0, TASK_QUIZ_SIZE),
    label: describeTaskTarget(task),
  };
}