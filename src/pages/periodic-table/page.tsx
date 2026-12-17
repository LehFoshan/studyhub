import { useMemo, useState } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { chemicalElements, searchElements } from '@/data/periodicTable/elements';
import { compoundDatabase } from '@/data/periodicTable/compounds';
import { analyseFormula, compoundExamples } from '@/lib/chemistry';
import PeriodicGrid from './components/PeriodicGrid';
import ElementDetail from './components/ElementDetail';
import CompoundExplorer from './components/CompoundExplorer';
import FormulaText from './components/FormulaText';

export default function PeriodicTablePage() {
  const [selectedNumber, setSelectedNumber] = useState<number | null>(6);
  const [elementQuery, setElementQuery] = useState('');
  const [compoundQuery, setCompoundQuery] = useState('NaCl');
  const [submitted, setSubmitted] = useState('NaCl');

  const selectedElement = useMemo(
    () => chemicalElements.find((element) => element.number === selectedNumber) ?? null,
    [selectedNumber]
  );

  const elementMatches = useMemo(() => searchElements(elementQuery), [elementQuery]);

  const analysis = useMemo(() => (submitted ? analyseFormula(submitted) : null), [submitted]);

  const handleSelect = (number: number) => {
    setSelectedNumber(number);
    window.setTimeout(() => {
      document.getElementById('element-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleCompound = (formula: string) => {
    setCompoundQuery(formula);
    setSubmitted(formula);
    window.setTimeout(() => {
      document.getElementById('formula-finder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-4 md:px-6 py-8 md:py-12">
        <header className="animate-fade-up">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-800">
              <i className="ri-flask-line"></i>
              Chemistry
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-background-200 px-3 py-1 text-[11px] font-semibold text-foreground-700">
              IGCSE &amp; A Level
            </span>
          </div>

          <h1 className="mt-3 font-heading text-2xl md:text-4xl font-bold text-foreground-950">
            Periodic Table &amp; Compound Explorer
          </h1>
          <p className="mt-2 max-w-3xl text-sm md:text-base leading-relaxed text-foreground-600">
            Every element is one tap away: atomic number, mass number, electron shells and an
            atomic model. Then type any formula — NaCl, H₂O, HCl, CH₃COOH, C₄H₁₀ — to see its
            molecular, empirical and displayed formulas, its structural isomers, its functional
            groups and the reason behind each property.
          </p>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: 'ri-grid-line', value: String(chemicalElements.length), label: 'Elements' },
              { icon: 'ri-links-line', value: '10', label: 'Element families' },
              { icon: 'ri-test-tube-line', value: String(compoundDatabase.length), label: 'Compound data sheets' },
              { icon: 'ri-search-eye-line', value: 'Any', label: 'Formula you type' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-background-200 bg-white px-4 py-3"
              >
                <div className="flex items-center gap-2 text-primary-600">
                  <i className={`${stat.icon} text-sm`}></i>
                  <span className="font-heading text-lg font-bold text-foreground-950">
                    {stat.value}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-foreground-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* Element search */}
        <section className="mt-8 rounded-xl border border-background-200 bg-white p-4 md:p-5">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <label
              htmlFor="element-search"
              className="text-sm font-semibold text-foreground-800 whitespace-nowrap"
            >
              Jump to an element
            </label>
            <div className="relative flex-1 min-w-0">
              <i className="ri-search-line absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground-400"></i>
              <input
                id="element-search"
                value={elementQuery}
                onChange={(event) => setElementQuery(event.target.value)}
                placeholder="Name, symbol or atomic number — carbon, Fe, 26"
                autoComplete="off"
                className="w-full box-border rounded-full border border-background-300 bg-background-50 pl-10 pr-4 py-2.5 text-sm text-foreground-900 placeholder:text-foreground-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
            </div>
            {elementQuery && (
              <button
                type="button"
                onClick={() => setElementQuery('')}
                className="self-start md:self-auto inline-flex items-center gap-1 rounded-full border border-background-300 px-3 py-2 text-xs font-semibold text-foreground-600 hover:border-foreground-400 whitespace-nowrap"
              >
                <i className="ri-close-line"></i>
                Clear
              </button>
            )}
          </div>

          {elementQuery && (
            <div className="mt-3 flex flex-wrap gap-2">
              {elementMatches.length === 0 && (
                <p className="text-xs text-foreground-500">
                  No element matches “{elementQuery}”. Try a name such as iron, a symbol such as Fe,
                  or an atomic number such as 26.
                </p>
              )}
              {elementMatches.map((element) => (
                <button
                  key={element.number}
                  type="button"
                  onClick={() => {
                    handleSelect(element.number);
                    setElementQuery('');
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-background-300 bg-background-50 px-3 py-1.5 text-xs font-semibold text-foreground-800 hover:border-primary-400 hover:text-primary-800 transition-colors"
                >
                  <span className="font-heading">{element.symbol}</span>
                  {element.name}
                  <span className="text-foreground-400">· {element.number}</span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="mt-6">
          <PeriodicGrid selectedNumber={selectedNumber} onSelect={(element) => handleSelect(element.number)} />
        </section>

        <section className="mt-6">
          {selectedElement ? (
            <ElementDetail
              element={selectedElement}
              onCompound={handleCompound}
            />
          ) : (
            <div className="rounded-2xl border border-dashed border-background-300 bg-white px-6 py-12 text-center">
              <i className="ri-grid-line text-3xl text-foreground-300"></i>
              <p className="mt-3 text-sm font-medium text-foreground-700">
                Select an element from the table
              </p>
              <p className="mt-1 text-xs text-foreground-500">
                Its full data sheet, with the atomic model and common compounds, will appear here.
              </p>
            </div>
          )}
        </section>

        <section className="mt-8">
          <CompoundExplorer
            query={compoundQuery}
            onQueryChange={setCompoundQuery}
            onSubmit={() => setSubmitted(compoundQuery.trim())}
            analysis={analysis}
            examples={compoundExamples}
            onPickExample={handleCompound}
          />
        </section>

        <section className="mt-8 rounded-xl border border-background-200 bg-white p-5 md:p-6">
          <h2 className="font-heading text-base font-bold text-foreground-950">
            How to read a formula
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: 'ri-font-size-2',
                title: 'Subscripts are atom counts',
                body: (
                  <>
                    In <FormulaText formula="H2O" className="font-semibold" /> the 2 means two hydrogen
                    atoms for every one oxygen atom, so M<sub>r</sub> = 2(1) + 16 = 18.
                  </>
                ),
              },
              {
                icon: 'ri-parentheses-line',
                title: 'Brackets multiply',
                body: (
                  <>
                    In <FormulaText formula="Ca(OH)2" className="font-semibold" /> the bracket is
                    doubled, giving 2 oxygen and 2 hydrogen atoms.
                  </>
                ),
              },
              {
                icon: 'ri-shapes-line',
                title: 'Same formula, different compound',
                body: (
                  <>
                    Formula order matters: <FormulaText formula="CO" className="font-semibold" /> is
                    carbon monoxide but <FormulaText formula="Co" className="font-semibold" /> is the
                    element cobalt.
                  </>
                ),
              },
              {
                icon: 'ri-node-tree',
                title: 'Same atoms, different structure',
                body: (
                  <>
                    <FormulaText formula="C4H10" className="font-semibold" /> can be butane, a
                    straight chain, or 2-methylpropane, a branched chain. Same molecular formula,
                    different displayed formula — these are structural isomers.
                  </>
                ),
              },
            ].map((tip) => (
              <div key={tip.title} className="rounded-lg border border-background-200 bg-background-50 p-4">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-md bg-primary-100 text-primary-700 flex items-center justify-center">
                    <i className={`${tip.icon} text-sm`}></i>
                  </span>
                  <h3 className="font-heading text-sm font-bold text-foreground-900">{tip.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-foreground-600">{tip.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}