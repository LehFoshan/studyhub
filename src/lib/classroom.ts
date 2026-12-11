import { supabase } from '@/lib/supabase';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export type ClassRow = {
  teacher_id: string;
  class_code: string;
  class_name: string | null;
  created_at: string;
};

export type MemberRow = {
  id: number;
  teacher_id: string;
  student_id: string;
  joined_at: string;
};

export type TaskKind = 'text' | 'quiz' | 'custom';

export type CustomQuestion = {
  q: string;
  options: string[];
  answer: number;
};

export type TaskRow = {
  id: number;
  teacher_id: string;
  student_id: string | null;
  title: string;
  details: string | null;
  due_date: string | null;
  created_at: string;
  task_type: TaskKind;
  subject_code: string | null;
  topic_index: number | null;
  subtopic_index: number | null;
  questions: CustomQuestion[] | null;
};

export type TaskResult = {
  id: number;
  task_id: number;
  student_id: string;
  correct: number;
  total: number;
  completed_at: string;
};

export function makeClassCode(length = 6): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < length; i += 1) out += ALPHABET[bytes[i] % ALPHABET.length];
  return out;
}

export async function createClassForTeacher(teacherId: string, name: string): Promise<ClassRow> {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = makeClassCode();
    const { data, error } = await supabase
      .from('teacher_classes')
      .insert({ teacher_id: teacherId, class_code: code, class_name: name })
      .select('*')
      .single();
    if (!error && data) return data as ClassRow;
    if (error && error.code !== '23505') throw new Error(error.message);
  }
  throw new Error('Could not generate a unique class code. Please try again.');
}

export async function ensureTeacherClass(
  teacherId: string,
  displayName: string,
  role: string
): Promise<ClassRow | null> {
  if (role !== 'teacher') return null;
  const { data } = await supabase
    .from('teacher_classes')
    .select('*')
    .eq('teacher_id', teacherId)
    .maybeSingle();
  if (data) return data as ClassRow;
  try {
    return await createClassForTeacher(teacherId, `${displayName}'s class`);
  } catch {
    return null;
  }
}

export async function fetchTeacherClass(teacherId: string): Promise<ClassRow | null> {
  const { data, error } = await supabase
    .from('teacher_classes')
    .select('*')
    .eq('teacher_id', teacherId)
    .maybeSingle();
  if (error) throw error;
  return (data as ClassRow | null) ?? null;
}

export async function fetchClassMembers(teacherId: string): Promise<MemberRow[]> {
  const { data, error } = await supabase
    .from('class_members')
    .select('*')
    .eq('teacher_id', teacherId)
    .order('joined_at', { ascending: true });
  if (error) throw error;
  return (data as MemberRow[]) ?? [];
}

export type MemberProfile = {
  id: string;
  display_name: string | null;
  level: string | null;
};

export async function fetchMemberProfiles(ids: string[]): Promise<Record<string, MemberProfile>> {
  if (ids.length === 0) return {};
  const { data } = await supabase
    .from('profiles')
    .select('id, display_name, level')
    .in('id', ids);
  const map: Record<string, MemberProfile> = {};
  (data ?? []).forEach((p) => {
    map[(p as MemberProfile).id] = p as MemberProfile;
  });
  return map;
}

export async function fetchStudentMembership(studentId: string): Promise<MemberRow | null> {
  const { data } = await supabase
    .from('class_members')
    .select('*')
    .eq('student_id', studentId)
    .maybeSingle();
  return (data as MemberRow | null) ?? null;
}

export async function joinClass(studentId: string, code: string): Promise<ClassRow> {
  const cleaned = code.trim().toUpperCase();
  if (!cleaned) throw new Error('Enter your teacher\u2019s class code.');
  const { data, error } = await supabase
    .from('teacher_classes')
    .select('*')
    .eq('class_code', cleaned)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error('No class matches that code. Check it with your teacher.');

  const inserted = await supabase
    .from('class_members')
    .insert({ teacher_id: (data as ClassRow).teacher_id, student_id: studentId });
  if (inserted.error) {
    if (inserted.error.code === '23505') {
      throw new Error('You have already joined a class. Leave it first to join another.');
    }
    throw new Error(inserted.error.message);
  }
  return data as ClassRow;
}

export async function leaveClass(studentId: string): Promise<void> {
  const { error } = await supabase.from('class_members').delete().eq('student_id', studentId);
  if (error) throw error;
}

export async function fetchTeacherTasks(teacherId: string): Promise<TaskRow[]> {
  const { data, error } = await supabase
    .from('class_tasks')
    .select('*')
    .eq('teacher_id', teacherId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data as TaskRow[]) ?? [];
}

export async function fetchStudentTasks(studentId: string, teacherId: string): Promise<TaskRow[]> {
  const { data, error } = await supabase
    .from('class_tasks')
    .select('*')
    .or(`student_id.eq.${studentId},and(student_id.is.null,teacher_id.eq.${teacherId})`)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data as TaskRow[]) ?? [];
}

export async function addClassTask(input: {
  teacherId: string;
  studentId: string | null;
  title: string;
  details: string;
  dueDate: string | null;
  taskType?: TaskKind;
  subjectCode?: string | null;
  topicIndex?: number | null;
  subtopicIndex?: number | null;
  questions?: CustomQuestion[] | null;
}): Promise<TaskRow> {
  const { data, error } = await supabase
    .from('class_tasks')
    .insert({
      teacher_id: input.teacherId,
      student_id: input.studentId,
      title: input.title.trim(),
      details: input.details.trim() || null,
      due_date: input.dueDate || null,
      task_type: input.taskType ?? 'text',
      subject_code: input.subjectCode ?? null,
      topic_index: input.topicIndex ?? null,
      subtopic_index: input.subtopicIndex ?? null,
      questions: input.questions ?? null,
    })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return data as TaskRow;
}

export async function fetchClassTask(taskId: number): Promise<TaskRow | null> {
  const { data, error } = await supabase
    .from('class_tasks')
    .select('*')
    .eq('id', taskId)
    .maybeSingle();
  if (error) throw error;
  return (data as TaskRow | null) ?? null;
}

export async function fetchTaskResults(): Promise<TaskResult[]> {
  const { data, error } = await supabase
    .from('class_task_results')
    .select('*')
    .order('completed_at', { ascending: false });
  if (error) throw error;
  return (data as TaskResult[]) ?? [];
}

export async function saveTaskResult(input: {
  taskId: number;
  studentId: string;
  correct: number;
  total: number;
}): Promise<void> {
  const { error } = await supabase.from('class_task_results').upsert(
    {
      task_id: input.taskId,
      student_id: input.studentId,
      correct: input.correct,
      total: input.total,
      completed_at: new Date().toISOString(),
    },
    { onConflict: 'task_id,student_id' }
  );
  if (error) throw new Error(error.message);
}

export async function deleteClassTask(taskId: number): Promise<void> {
  const { error } = await supabase.from('class_tasks').delete().eq('id', taskId);
  if (error) throw error;
}