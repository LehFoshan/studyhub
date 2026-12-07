type Subject = {
  id: number;
  code: string;
  name: string;
  description: string;
  is_mandatory: boolean;
  exam_boards: string[];
  tier: number;
};

type Props = {
  subject: Subject;
  selected: boolean;
  board: string;
  tier: number;
  mandatory: boolean;
  busy: boolean;
  onToggle: () => void;
  onBoardChange: (board: string) => void;
  onTierChange: (tier: number) => void;
};

const subjectIcons: Record<string, string> = {
  english: 'ri-translate-2',
  mandarin: 'ri-chat-3-line',
  math: 'ri-function-line',
  physics: 'ri-flashlight-line',
  chemistry: 'ri-flask-line',
  biology: 'ri-leaf-line',
  business: 'ri-briefcase-line',
  economics: 'ri-line-chart-line',
  dt: 'ri-ruler-line',
  cs: 'ri-code-s-slash-line',
  accounting: 'ri-calculator-line',
  geography: 'ri-earth-line',
  history: 'ri-landscape-line',
  art: 'ri-palette-line',
  add_math: 'ri-function-add-line',
  further_math: 'ri-infinity-line',
  psychology: 'ri-brain-line',
  sociology: 'ri-group-line',
  eng_lit: 'ri-book-open-line',
  global_perspectives: 'ri-global-line',
};

const tierLabels: Record<number, string> = {
  1: 'Foundation — easier',
  2: 'Standard',
  3: 'Advanced — hardest',
};

export default function SubjectCard({
  subject,
  selected,
  board,
  tier,
  mandatory,
  busy,
  onToggle,
  onBoardChange,
  onTierChange,
}: Props) {
  const icon = subjectIcons[subject.code] ?? 'ri-book-2-line';
  const active = selected || mandatory;

  return (
    <div
      className={`rounded-lg border p-4 flex flex-col transition-colors ${
        active
          ? 'border-primary-300 bg-primary-50/60'
          : 'border-background-200 bg-white hover:border-background-300'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            mandatory
              ? 'bg-primary-100 text-primary-700'
              : active
                ? 'bg-accent-100 text-accent-700'
                : 'bg-background-100 text-foreground-500'
          }`}
        >
          <i className={`${icon} text-lg`}></i>
        </span>

        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ${
              tier === 3
                ? 'bg-accent-100 text-accent-800'
                : tier === 2
                  ? 'bg-secondary-100 text-secondary-800'
                  : 'bg-background-100 text-foreground-600'
            }`}
            title={tierLabels[tier] ?? 'Standard'}
          >
            Level {tier}
          </span>

          {mandatory ? (
            <span className="text-xs font-medium text-primary-700 bg-primary-100 px-2.5 py-1 rounded-full whitespace-nowrap">
              Mandatory
            </span>
          ) : active ? (
            <button
              onClick={onToggle}
              disabled={busy}
              className="text-xs font-semibold text-accent-700 hover:text-accent-800 whitespace-nowrap"
            >
              <i className="ri-check-line mr-1"></i>Selected
            </button>
          ) : (
            <button
              onClick={onToggle}
              disabled={busy}
              className="text-xs font-semibold text-foreground-500 hover:text-primary-700 whitespace-nowrap"
            >
              <i className="ri-add-line mr-1"></i>Add
            </button>
          )}
        </div>
      </div>

      <h3 className="mt-3 font-heading font-semibold text-foreground-950">{subject.name}</h3>
      <p className="mt-1 text-xs text-foreground-500 flex-1">{subject.description}</p>

      {active ? (
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-xs font-medium text-foreground-600 block mb-1">Exam board</label>
            <select
              value={board}
              onChange={(e) => onBoardChange(e.target.value)}
              disabled={busy}
              className="w-full rounded-md border border-background-300 bg-white px-3 py-2 text-sm text-foreground-800 focus:outline-none focus:ring-2 focus:ring-primary-400 cursor-pointer"
            >
              {subject.exam_boards.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-foreground-600 block mb-1">
              Difficulty level
            </label>
            <div className="flex gap-2">
              {[1, 2, 3].map((t) => (
                <button
                  key={t}
                  onClick={() => onTierChange(t)}
                  disabled={busy}
                  className={`flex-1 py-1.5 rounded-md text-sm font-semibold border transition-colors whitespace-nowrap ${
                    tier === t
                      ? 'bg-accent-500 border-accent-500 text-white'
                      : 'border-background-300 text-foreground-600 hover:border-accent-400 hover:text-accent-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <p className="mt-1 text-[11px] text-foreground-400">{tierLabels[tier] ?? 'Standard'}</p>
          </div>
        </div>
      ) : (
        <button
          onClick={onToggle}
          disabled={busy}
          className="mt-4 w-full rounded-md border border-background-300 px-3 py-2 text-sm font-medium text-foreground-600 hover:border-primary-400 hover:text-primary-700 transition-colors whitespace-nowrap"
        >
          {busy ? (
            <i className="ri-loader-4-line animate-spin mr-2"></i>
          ) : (
            <i className="ri-add-line mr-2"></i>
          )}
          Add subject
        </button>
      )}
    </div>
  );
}