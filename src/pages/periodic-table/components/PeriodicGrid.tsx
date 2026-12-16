import { chemicalElements } from '@/data/periodicTable/elements';
import { categoryMeta, categoryOrder, type ChemicalElement } from '@/data/periodicTable/types';

interface PeriodicGridProps {
  selectedNumber: number | null;
  onSelect: (element: ChemicalElement) => void;
}

function positionOf(element: ChemicalElement): { column: number; row: number } {
  if (element.number >= 57 && element.number <= 71) {
    return { column: element.number - 53, row: 10 };
  }
  if (element.number >= 89 && element.number <= 103) {
    return { column: element.number - 85, row: 11 };
  }
  return { column: (element.group ?? 1) + 1, row: element.period + 1 };
}

export default function PeriodicGrid({ selectedNumber, onSelect }: PeriodicGridProps) {
  return (
    <div className="rounded-2xl border border-background-200 bg-white p-3 md:p-5">
      <div className="overflow-x-auto">
        <div
          className="grid gap-1 min-w-[880px]"
          style={{
            gridTemplateColumns: `28px repeat(18, minmax(0, 1fr))`,
            gridTemplateRows: '18px repeat(10, minmax(46px, auto))',
          }}
        >
          {Array.from({ length: 18 }).map((_, index) => (
            <div
              key={`group-${index + 1}`}
              className="flex items-end justify-center text-[10px] font-semibold text-foreground-400"
              style={{ gridColumnStart: index + 2, gridRowStart: 1 }}
            >
              {index + 1}
            </div>
          ))}

          {[1, 2, 3, 4, 5, 6, 7].map((period) => (
            <div
              key={`period-${period}`}
              className="flex items-center justify-center text-[10px] font-semibold text-foreground-400"
              style={{ gridColumnStart: 1, gridRowStart: period + 1 }}
            >
              {period}
            </div>
          ))}

          {/* f-block placeholders */}
          <div
            className="flex items-center justify-center rounded-md border border-dashed border-background-400 bg-background-100 text-[9px] font-semibold text-foreground-600"
            style={{ gridColumnStart: 4, gridRowStart: 7 }}
          >
            57–71
          </div>
          <div
            className="flex items-center justify-center rounded-md border border-dashed border-background-400 bg-background-100 text-[9px] font-semibold text-foreground-600"
            style={{ gridColumnStart: 4, gridRowStart: 8 }}
          >
            89–103
          </div>

          <div
            className="flex items-center justify-end pr-1 text-[10px] font-semibold uppercase tracking-wide text-foreground-400"
            style={{ gridColumnStart: 1, gridColumnEnd: 4, gridRowStart: 10 }}
          >
            Lanthanides
          </div>
          <div
            className="flex items-center justify-end pr-1 text-[10px] font-semibold uppercase tracking-wide text-foreground-400"
            style={{ gridColumnStart: 1, gridColumnEnd: 4, gridRowStart: 11 }}
          >
            Actinides
          </div>

          {chemicalElements.map((element) => {
            const meta = categoryMeta[element.category];
            const { column, row } = positionOf(element);
            const selected = selectedNumber === element.number;

            return (
              <button
                key={element.number}
                type="button"
                onClick={() => onSelect(element)}
                style={{ gridColumnStart: column, gridRowStart: row }}
                title={`${element.name} \u2014 ${meta.label}`}
                aria-pressed={selected}
                className={`group relative flex flex-col items-start justify-between rounded-md border px-1 py-1 text-left transition-all duration-150 hover:z-20 hover:scale-[1.08] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground-950 ${meta.tile} ${
                  selected ? 'z-20 scale-[1.06] shadow-lg ring-2 ring-foreground-950' : ''
                }`}
              >
                <span className="text-[9px] font-semibold leading-none opacity-70">
                  {element.number}
                </span>
                <span className="font-heading text-[13px] font-bold leading-none">
                  {element.symbol}
                </span>
                <span className="hidden w-full truncate text-[8px] leading-tight opacity-80 lg:block">
                  {element.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-background-200 pt-3">
        {categoryOrder.map((category) => (
          <span key={category} className="inline-flex items-center gap-1.5 text-[11px] text-foreground-600">
            <span className={`w-2.5 h-2.5 rounded-sm ${categoryMeta[category].dot}`}></span>
            {categoryMeta[category].label}
          </span>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-foreground-500">
        Tap any element to open its full data sheet. Scroll sideways on a narrow screen. Groups run
        1–18 across the top and periods 1–7 down the side.
      </p>
    </div>
  );
}