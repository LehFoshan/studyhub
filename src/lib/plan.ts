import { getCurriculumMap } from '@/data/curriculum';
import { effortPresets, type Effort } from '@/lib/schedule';

export const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// Fixed Monday anchor so every student sees a stable, advancing topic sequence.
export const ANCHOR_MONDAY = new Date(2026, 0, 5);

export const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const DAY_LONG = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export type EnrolledSubject = {
  id: number;
  code: string;
  name: string;
  tier: number;
  examBoard: string | null;
};

export type ProfileLike = {
  id: string;
  level: string;
  effort?: string | null;
  session_minutes?: number | null;
};

export type SubjectRow = {
  id: number;
  code: string;
  name: string;
  level: string;
  is_mandatory: boolean;
  tier?: number | null;
  exam_boards?: string[] | null;
};

export type UserSubjectRow = {
  subject_id: number;
  level: string;
  tier: number | null;
  exam_board: string | null;
};

export type SessionRow = {
  day_of_week: number;
  subject_id: number | null;
  subject_code: string | null;
  subject_name: string | null;
  duration_minutes: number;
  sort_order?: number | null;
  status?: string | null;
};

export type WeeklySlot = {
  dayOfWeek: number;
  subjectCode: string;
  subjectName: string;
  durationMinutes: number;
};

export type CalendarEntry = {
  subjectCode: string;
  subjectName: string;
  topicIndex: number;
  topicTitle: string;
  durationMinutes: number;
  checked: boolean;
};

export type CalendarDay = {
  iso: string;
  date: Date;
  weekday: number;
  inMonth: boolean;
  isToday: boolean;
  isPast: boolean;
  entries: CalendarEntry[];
};

export type CheckRow = {
  check_date: string;
  subject_code: string;
  topic_index: number;
};

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function addDays(d: Date, n: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

export function startOfWeekMonday(d: Date): Date {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const offset = (copy.getDay() + 6) % 7;
  return addDays(copy, -offset);
}

export function weekNumberFor(d: Date): number {
  return Math.round(
    (startOfWeekMonday(d).getTime() - ANCHOR_MONDAY.getTime()) / WEEK_MS
  );
}

// Mandatory (IGCSE only) + the optionals a student actually picked at their level.
export function getEnrolledSubjects(
  profile: ProfileLike | null,
  subjects: SubjectRow[],
  userSubjects: UserSubjectRow[]
): EnrolledSubject[] {
  if (!profile) return [];
  const isALevel = profile.level === 'a_level';
  const availableAt = (s: SubjectRow) => s.level === 'both' || s.level === profile.level;
  const selectedIds = new Set(
    userSubjects.filter((u) => u.level === profile.level).map((u) => u.subject_id)
  );

  const mandatory = subjects.filter(
    (s) => s.is_mandatory && availableAt(s) && !isALevel
  );
  const mandatoryIds = new Set(mandatory.map((s) => s.id));
  const optional = subjects.filter(
    (s) => availableAt(s) && !mandatoryIds.has(s.id) && selectedIds.has(s.id)
  );

  return [...mandatory, ...optional].map((s) => {
    const us = userSubjects.find(
      (u) => u.subject_id === s.id && u.level === profile.level
    );
    return {
      id: s.id,
      code: s.code,
      name: s.name,
      tier: us?.tier ?? s.tier ?? 2,
      examBoard: us?.exam_board ?? null,
    };
  });
}

// Build the weekly rhythm. Falls back to a sensible default schedule so a
// brand-new student still sees a useful calendar.
export function buildWeeklySlots(
  sessions: SessionRow[],
  enrolled: EnrolledSubject[],
  effort: Effort = 'medium',
  sessionMinutes = 60
): WeeklySlot[] {
  const active = sessions
    .filter((s) => !!s.subject_code)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  if (active.length > 0) {
    return active.map((s) => ({
      dayOfWeek: s.day_of_week,
      subjectCode: s.subject_code as string,
      subjectName: s.subject_name ?? s.subject_code ?? 'Study',
      durationMinutes: s.duration_minutes || sessionMinutes,
    }));
  }

  if (enrolled.length === 0) return [];
  const days = effortPresets[effort]?.days ?? effortPresets.medium.days;
  return days.map((day, i) => {
    const subject = enrolled[i % enrolled.length];
    return {
      dayOfWeek: day,
      subjectCode: subject.code,
      subjectName: subject.name,
      durationMinutes: sessionMinutes,
    };
  });
}

function topicForSubject(
  subjectCode: string,
  slotOffset: number,
  weekIndex: number
): { index: number; title: string } {
  const curriculum = getCurriculumMap()[subjectCode];
  const topics = curriculum?.topics ?? [];
  if (topics.length === 0) {
    return { index: 0, title: 'Revision & past paper practice' };
  }
  const index = (((weekIndex + slotOffset) % topics.length) + topics.length) % topics.length;
  return { index, title: topics[index].title };
}

export function entriesForDate(
  date: Date,
  slots: WeeklySlot[],
  checkByDate: Record<string, CheckRow>
): CalendarEntry[] {
  const weekday = (date.getDay() + 6) % 7;
  const daySlots = slots.filter((s) => s.dayOfWeek === weekday);
  const weekIndex = weekNumberFor(date);
  const iso = toISODate(date);
  const check = checkByDate[iso];

  return daySlots.map((slot, slotOffset) => {
    const topic = topicForSubject(slot.subjectCode, slotOffset, weekIndex);
    return {
      subjectCode: slot.subjectCode,
      subjectName: slot.subjectName,
      topicIndex: topic.index,
      topicTitle: topic.title,
      durationMinutes: slot.durationMinutes,
      checked: !!check && check.subject_code === slot.subjectCode,
    };
  });
}

export function buildCalendarMonth(
  year: number,
  month: number,
  slots: WeeklySlot[],
  checkByDate: Record<string, CheckRow>
): CalendarDay[] {
  const first = new Date(year, month, 1);
  const gridStart = startOfWeekMonday(first);
  const today = toISODate(new Date());
  const days: CalendarDay[] = [];

  for (let i = 0; i < 42; i += 1) {
    const date = addDays(gridStart, i);
    const iso = toISODate(date);
    days.push({
      iso,
      date,
      weekday: (date.getDay() + 6) % 7,
      inMonth: date.getMonth() === month,
      isToday: iso === today,
      isPast: date.getTime() < new Date().setHours(0, 0, 0, 0),
      entries: entriesForDate(date, slots, checkByDate),
    });
  }
  return days;
}

export function getTodayEntries(
  slots: WeeklySlot[],
  checkByDate: Record<string, CheckRow>
): CalendarEntry[] {
  return entriesForDate(new Date(), slots, checkByDate);
}

// Count consecutive days ending today (or yesterday if today isn't active yet).
export function computeStreak(isoDates: string[]): number {
  const unique = new Set(isoDates);
  if (unique.size === 0) return 0;

  let cursor = new Date();
  if (!unique.has(toISODate(cursor))) {
    cursor = addDays(cursor, -1);
    if (!unique.has(toISODate(cursor))) return 0;
  }

  let streak = 0;
  while (unique.has(toISODate(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}