import type { CompoundAnalysis } from '@/lib/chemistry';
import FormulaText from './FormulaText';
import FormulaPanel from './FormulaPanel';

interface CompoundExplorerProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: () => void;
  analysis: CompoundAnalysis | null;
  onPickExample: (formula: string) => void;
  examples: string[];
}

const PERCENT_COLORS = [
  'bg-primary-500',
  'bg-accent-500',
  'bg-secondary-500',
  'bg-foreground-500',
  'bg-primary-300',
  'bg-accent-300',
];

export default function CompoundExplorer({
  query,
  onQueryChange,
  onSubmit,
  analysis,
  onPickExample,
  examples,
}: CompoundExplorerProps) {
  return (
    <section id="formula-finder" className="rounded-2xl border border-background-200 bg-white overflow-hidden">
      <div className="px-5 py-6 md:px-7 md:py-7 border-b border-background-200 bg-background-50">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-lg bg-foreground-950 text-background-50 flex items-center justify-center shrink-0">
            <i className="ri-search-eye-line text-lg"></i>
          </span>
          <div>
            <h2 className="font-heading text-lg md:text-xl font-bold text-foreground-950">
              Formula finder
            </h2>
            <p className="mt-0.5 text-sm text-foreground-600">
              Type any element or compound and get its formula, general formula, bonding,
              functional groups and the reason behind its properties.
            </p>
          </div>
        </div>

        <form
          className="mt-5 flex flex-col sm:flex-row gap-2.5"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          <div className="relative flex-1 min-w-0">
            <i className="ri-flask-line absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-400"></i>
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="e.g. NaCl, H2O, HCl, CH3COOH, Ca(OH)2"
              aria-label="Chemical formula"
              autoComplete="off"
              spellCheck={false}
              className="w-full box-border rounded-full border border-background-300 bg-white pl-10 pr-4 py-2.5 text-sm text-foreground-900 placeholder:text-foreground-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            <i className="ri-magic-line"></i>
            Analyse
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-foreground-400">
            Try
          </span>
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onPickExample(example)}
              className="rounded-full border border-background-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-foreground-700 hover:border-primary-400 hover:text-primary-800 transition-colors"
            >
              <FormulaText formula={example} />
            </button>
          ))}
        </div>
      </div>

      {!analysis && (
        <div className="px-5 py-10 md:px-7 text-center">
          <i className="ri-test-tube-line text-3xl text-foreground-300"></i>
          <p className="mt-3 text-sm font-medium text-foreground-700">
            {query.trim() ? `We could not read “${query.trim()}” as a formula` : 'Nothing analysed yet'}
          </p>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-foreground-500">
            Use real element symbols, for example NaCl, H2O, HCl or Ca(OH)2. Capitalisation
            matters: NaCl is sodium chloride, whereas CO is carbon monoxide and Co is the element
            cobalt.
          </p>
        </div>
      )}

      {analysis && analysis.type === 'Not recognised' && (
        <div className="px-5 py-6 md:px-7">
          <div className="rounded-lg border border-accent-300 bg-accent-50 px-4 py-4">
            <p className="flex items-center gap-2 font-heading text-sm font-bold text-accent-900">
              <i className="ri-error-warning-line"></i>
              {analysis.formula} is not a formula we can read
            </p>
            <p className="mt-2 text-sm leading-relaxed text-accent-900/90">{analysis.bonding}</p>
          </div>
        </div>
      )}

      {analysis && analysis.type !== 'Not recognised' && (
        <div className="px-5 py-6 md:px-7 md:py-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading text-2xl md:text-3xl font-bold text-foreground-950">
                  <FormulaText formula={analysis.formula} />
                </span>
                <span className="rounded-full bg-background-100 px-2.5 py-1 text-[11px] font-semibold text-foreground-600">
                  {analysis.type}
                </span>
                {analysis.curated && (
                  <span className="rounded-full bg-primary-100 px-2.5 py-1 text-[11px] font-semibold text-primary-800">
                    Full data sheet
                  </span>
                )}
              </div>
              <p className="mt-1.5 font-heading text-base font-semibold text-foreground-800">
                {analysis.name}
              </p>
              <p className="mt-1 text-sm text-foreground-600">
                {analysis.parts.length} element{analysis.parts.length === 1 ? '' : 's'} ·{' '}
                {analysis.atomCount} atom{analysis.atomCount === 1 ? '' : 's'} per formula unit ·{' '}
                M<sub>r</sub> = {analysis.molarMass.toFixed(2)}
              </p>
            </div>
            <div className="rounded-lg border border-background-200 bg-background-50 px-4 py-3 shrink-0 md:max-w-[300px]">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-foreground-500">
                General formula
              </p>
              <p className="mt-1 text-xs leading-relaxed text-foreground-800">
                {analysis.generalFormula}
              </p>
            </div>
          </div>

          <FormulaPanel analysis={analysis} />

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
              Composition by mass
            </h3>
            <div className="mt-2.5 space-y-2">
              {analysis.parts.map((part, index) => (
                <div key={part.symbol} className="flex items-center gap-3">
                  <span className="w-16 shrink-0 text-xs font-semibold text-foreground-800">
                    {part.element.name}
                  </span>
                  <div className="h-2 flex-1 min-w-0 rounded-full bg-background-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${PERCENT_COLORS[index % PERCENT_COLORS.length]}`}
                      style={{ width: `${Math.max(part.percent, 2)}%` }}
                    ></div>
                  </div>
                  <span className="w-24 shrink-0 text-right text-[11px] text-foreground-600">
                    {part.count} × {part.element.mass} · {part.percent.toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-background-200 p-4">
              <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-foreground-900">
                <i className="ri-links-line text-primary-600"></i>
                Bonding
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-700">{analysis.bonding}</p>
            </div>
            <div className="rounded-lg border border-background-200 p-4">
              <h3 className="flex items-center gap-2 font-heading text-sm font-bold text-foreground-900">
                <i className="ri-layout-masonry-line text-primary-600"></i>
                Structure
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-700">{analysis.structure}</p>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
              Functional groups {analysis.organic ? '' : 'and ions'}
            </h3>
            <div className="mt-2.5 space-y-2">
              {analysis.functionalGroups.map((group) => (
                <div key={group.name} className="rounded-lg bg-background-50 border border-background-200 px-4 py-3">
                  <p className="font-heading text-xs font-bold text-foreground-900">{group.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-foreground-600">{group.note}</p>
                </div>
              ))}
              {analysis.ions.length > 0 && (
                <div className="rounded-lg bg-background-50 border border-background-200 px-4 py-3">
                  <p className="font-heading text-xs font-bold text-foreground-900">
                    Ions present
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-foreground-600">
                    {analysis.ions.join(' · ')}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
              Why it has these properties
            </h3>
            <ul className="mt-2.5 space-y-2.5">
              {analysis.properties.map((property) => (
                <li key={property.label} className="flex gap-3">
                  <span className="mt-1 w-5 h-5 shrink-0 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
                    <i className="ri-arrow-right-up-line text-[11px]"></i>
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground-900">{property.label}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-foreground-600">
                      {property.reason}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
                Key reactions
              </h3>
              <ul className="mt-2.5 space-y-1.5">
                {analysis.reactions.map((reaction) => (
                  <li key={reaction} className="flex items-start gap-2 text-xs leading-relaxed text-foreground-700">
                    <i className="ri-arrow-right-s-line text-primary-600 mt-0.5"></i>
                    <span className="min-w-0">{reaction}</span>
                  </li>
                ))}
              </ul>
            </div>
            {analysis.uses.length > 0 && (
              <div>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
                  Uses
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {analysis.uses.map((use) => (
                    <li key={use} className="flex items-start gap-2 text-xs leading-relaxed text-foreground-700">
                      <i className="ri-checkbox-blank-circle-fill text-[6px] mt-1.5 text-accent-500"></i>
                      <span className="min-w-0">{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}