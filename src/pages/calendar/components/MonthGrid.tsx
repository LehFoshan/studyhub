import { DAY_SHORT, type CalendarDay } from '@/lib/plan';

type Props = {
  days: CalendarDay[];
  selectedISO: string;
  onSelect: (iso: string) => void;
};

const TONES = [
  { chip: 'bg-primary-100 text-primary-900', dot: 'bg-primary-500' },
  { chip: 'bg-accent-100 text-accent-900', dot: 'bg-accent-500' },
  { chip: 'bg-secondary-100 text-secondary-900', dot: 'bg-secondary-500' },
] as const;

export function toneForSubject(code: string) {
  let sum = 0;
  for (let i = 0; i < code.length; i += 1) sum += code.charCodeAt(i);
  return TONES[sum % TONES.length];
}

export default function MonthGrid({ days, selectedISO, onSelect }: Props) {
  return (
    <div className="rounded-xl border border-background-200 bg-white overflow-hidden">
      <div className="grid grid-cols-7 border-b border-background-200 bg-background-50">
        {DAY_SHORT.map((label) => (
          <div
            key={label}
            className="py-2.5 text-center text-[11px] md:text-xs font-semibold tracking-wide text-foreground-500 uppercase"
          >
            <span className="hidden sm:inline">{label}</span>
            <span className="sm:hidden">{label.charAt(0)}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day) => {
          const selected = day.iso === selectedISO;
          const hasEntries = day.inMonth && day.entries.length > 0;
          const allChecked = hasEntries && day.entries.every((e) => e.checked);

          return (
            <button
              key={day.iso}
              type="button"
              onClick={() => onSelect(day.iso)}
              className={`relative text-left min-h-[74px] md:min-h-[108px] p-1.5 md:p-2 border-b border-r border-background-100 transition-colors ${
                selected
                  ? 'bg-primary-50 ring-2 ring-inset ring-primary-400'
                  : day.inMonth
                    ? 'hover:bg-background-50'
                    : 'bg-background-50/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 md:w-7 md:h-7 rounded-full text-[11px] md:text-xs font-semibold ${
                    day.isToday
                      ? 'bg-primary-500 text-white'
                      : day.inMonth
                        ? 'text-foreground-800'
                        : 'text-foreground-300'
                  }`}
                >
                  {day.date.getDate()}
                </span>
                {allChecked && (
                  <i className="ri-checkbox-circle-fill text-primary-500 text-sm md:text-base"></i>
                )}
              </div>

              {hasEntries && (
                <div className="mt-1 md:mt-1.5 space-y-1">
                  {day.entries.map((entry) => {
                    const tone = toneForSubject(entry.subjectCode);
                    return (
                      <div
                        key={`${entry.subjectCode}-${entry.topicIndex}`}
                        className={`rounded-md px-1.5 py-1 ${tone.chip}`}
                      >
                        <p className="text-[10px] md:text-[11px] font-bold leading-tight truncate">
                          <span className={`hidden md:inline-block w-1.5 h-1.5 rounded-full ${tone.dot} mr-1 align-middle`}></span>
                          {entry.subjectName}
                        </p>
                        <p className="hidden md:block text-[10px] leading-snug line-clamp-2 opacity-80">
                          {entry.checked ? 'Completed · ' : ''}
                          {entry.topicTitle}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {day.isToday && (
                <span className="hidden md:inline-flex absolute bottom-1.5 right-2 text-[9px] font-bold uppercase tracking-wide text-primary-600">
                  Today
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}