type SubjectOption = { code: string; name: string };

type Props = {
  subjects: SubjectOption[];
  boards: string[];
  search: string;
  onSearch: (v: string) => void;
  selectedSubject: string;
  onSubject: (code: string) => void;
  selectedLevel: string;
  onLevel: (level: string) => void;
  selectedBoard: string;
  onBoard: (board: string) => void;
};

const levels = [
  { key: 'all', label: 'All levels' },
  { key: 'igcse', label: 'IGCSE' },
  { key: 'a_level', label: 'A Level' },
];

export default function FilterHeader({
  subjects,
  boards,
  search,
  onSearch,
  selectedSubject,
  onSubject,
  selectedLevel,
  onLevel,
  selectedBoard,
  onBoard,
}: Props) {
  return (
    <section className="rounded-2xl border border-background-200 bg-white p-5 md:p-6">
      {/* Search */}
      <div className="relative">
        <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-foreground-400"></i>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search subjects and topics..."
          className="w-full rounded-full border border-background-300 bg-background-50 pl-11 pr-4 py-3 text-sm text-foreground-800 placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />
      </div>

      {/* Subject pills */}
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground-400 mb-2">
          Subject
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onSubject('all')}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedSubject === 'all'
                ? 'bg-primary-500 text-white'
                : 'bg-background-100 text-foreground-700 hover:bg-background-200'
            }`}
          >
            All
          </button>
          {subjects.map((s) => (
            <button
              key={s.code}
              onClick={() => onSubject(s.code)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedSubject === s.code
                  ? 'bg-primary-500 text-white'
                  : 'bg-background-100 text-foreground-700 hover:bg-background-200'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* Level + board pills */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground-400 mb-2">
            Level
          </p>
          <div className="flex flex-wrap gap-2">
            {levels.map((l) => (
              <button
                key={l.key}
                onClick={() => onLevel(l.key)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedLevel === l.key
                    ? 'bg-secondary-500 text-white'
                    : 'bg-secondary-50 text-secondary-800 hover:bg-secondary-100'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground-400 mb-2">
            Exam board
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onBoard('all')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedBoard === 'all'
                  ? 'bg-accent-500 text-white'
                  : 'bg-accent-50 text-accent-800 hover:bg-accent-100'
              }`}
            >
              All boards
            </button>
            {boards.map((b) => (
              <button
                key={b}
                onClick={() => onBoard(b)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedBoard === b
                    ? 'bg-accent-500 text-white'
                    : 'bg-accent-50 text-accent-800 hover:bg-accent-100'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}