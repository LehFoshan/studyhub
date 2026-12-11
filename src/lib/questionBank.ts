import { supabase } from '@/lib/supabase';
import { questions, type Question } from '@/data/questions';

export type BankQuestion = {
  subject_code: string;
  topic: string;
  topic_index: number;
  prompt: string;
  choices: string[];
  answer_index: number;
  difficulty?: string | null;
  explanation?: string | null;
};

let seedStarted = false;

// Flatten the static question bank into database rows, numbering topics in the
// order they first appear so the database mirrors the on-site topic order.
export function buildBankRows(): BankQuestion[] {
  const rows: BankQuestion[] = [];
  Object.entries(questions).forEach(([code, list]) => {
    const topicIndex: Record<string, number> = {};
    let next = 0;
    (list as Question[]).forEach((q) => {
      if (topicIndex[q.topic] == null) {
        topicIndex[q.topic] = next;
        next += 1;
      }
      rows.push({
        subject_code: code,
        topic: q.topic,
        topic_index: topicIndex[q.topic],
        prompt: q.q,
        choices: q.options,
        answer_index: q.answer,
        difficulty: q.difficulty ?? null,
        explanation: q.explanation ?? null,
      });
    });
  });
  return rows;
}

// Ensure the Backend tables mirror the bundled bank. The bundled bank is the
// source of truth, so when it grows (new practice sets) the database copy is
// refreshed to match. Runs once per session and is non-blocking — the UI always
// renders from the bundled data, so there is never a loading screen.
export async function ensureQuestionBankSeeded(): Promise<void> {
  if (seedStarted) return;
  seedStarted = true;
  try {
    const rows = buildBankRows();
    const codes = Array.from(new Set(rows.map((r) => r.subject_code)));

    // The mirror only needs seeding when it holds no rows for these subjects.
    // Refreshing a stale mirror is done server-side (the tables allow inserts,
    // not deletes), so a partially filled table is left alone.
    const { count, error } = await supabase
      .from('question_bank')
      .select('id', { count: 'exact', head: true })
      .in('subject_code', codes);
    if (error) return;
    if ((count ?? 0) > 0) return;

    const CHUNK = 200;
    for (let i = 0; i < rows.length; i += CHUNK) {
      // eslint-disable-next-line no-await-in-loop
      const { error: insertError } = await supabase
        .from('question_bank')
        .insert(rows.slice(i, i + CHUNK));
      if (insertError) return;
    }

    const cardRows = rows.map((r) => ({
      subject_code: r.subject_code,
      topic: r.topic,
      topic_index: r.topic_index,
      front: r.prompt,
      back: r.choices[r.answer_index] ?? '',
    }));
    for (let i = 0; i < cardRows.length; i += CHUNK) {
      // eslint-disable-next-line no-await-in-loop
      const { error: cardError } = await supabase
        .from('flashcards')
        .insert(cardRows.slice(i, i + CHUNK));
      if (cardError) return;
    }
  } catch {
    // Seeding is a background convenience — never block or break the app.
  }
}

let cache: Record<string, BankQuestion[]> | null = null;

// Fetch the full bank for a subject from the Backend, cached in memory. Falls
// back to the bundled static bank if the request fails or the table is empty.
export async function fetchSubjectBank(subjectCode: string): Promise<BankQuestion[]> {
  if (cache?.[subjectCode]) return cache[subjectCode];
  try {
    const { data, error } = await supabase
      .from('question_bank')
      .select('subject_code, topic, topic_index, prompt, choices, answer_index, difficulty, explanation')
      .eq('subject_code', subjectCode)
      .order('topic_index', { ascending: true });
    if (error) throw error;
    const rows = (data as BankQuestion[]) ?? [];
    if (rows.length > 0) {
      cache = { ...(cache ?? {}), [subjectCode]: rows };
      return rows;
    }
  } catch {
    // fall through to static bank
  }
  return buildBankRows()
    .filter((r) => r.subject_code === subjectCode)
    .map((r) => r);
}