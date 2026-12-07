export type Effort = 'light' | 'medium' | 'heavy';

export const effortPresets: Record<Effort, { label: string; days: number[] }> = {
  light: { label: 'Light', days: [0, 2, 4] }, // Mon, Wed, Fri
  medium: { label: 'Medium', days: [0, 1, 2, 3, 4] }, // Mon-Fri
  heavy: { label: 'Heavy', days: [0, 1, 2, 3, 4, 5, 6] }, // Mon-Sun
};

export const DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export type ScheduleSubject = {
  id: number;
  code: string;
  name: string;
  tier: number;
};

export type ScheduleSession = {
  dayOfWeek: number;
  subjectId: number;
  subjectCode: string;
  subjectName: string;
  durationMinutes: number;
};

// Generate a weekly timetable: one study slot per active day, subjects assigned
// by difficulty tier (harder subjects get more time) and diagnostic weakness.
export function generateSchedule(
  subjects: ScheduleSubject[],
  scores: Record<number, number>,
  effort: Effort,
  sessionMinutes: number
): ScheduleSession[] {
  if (subjects.length === 0) return [];
  const days = effortPresets[effort].days;

  const weight = (s: ScheduleSubject) => {
    const tier = s.tier || 2;
    const score = scores[s.id];
    let mult = 1;
    if (score != null && score < 60) mult = 2;
    else if (score != null && score < 80) mult = 1.5;
    return tier * mult;
  };

  const sorted = [...subjects].sort((a, b) => weight(b) - weight(a));

  return days.map((day, i) => {
    const s = sorted[i % sorted.length];
    return {
      dayOfWeek: day,
      subjectId: s.id,
      subjectCode: s.code,
      subjectName: s.name,
      durationMinutes: sessionMinutes,
    };
  });
}