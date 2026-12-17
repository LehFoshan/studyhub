import { categoryMeta, type ChemicalElement } from '@/data/periodicTable/types';
import AtomModel from './AtomModel';
import FormulaText from './FormulaText';

interface ElementDetailProps {
  element: ChemicalElement;
  onCompound: (formula: string) => void;
}

function reactivityNote(element: ChemicalElement): string {
  const outer = element.shells[element.shells.length - 1] ?? 0;
  const shellList = element.shells.join(', ');

  if (element.category === 'noble-gas') {
    return `Its outer shell holds ${outer} electrons and is full, so there is no energetic gain in gaining or losing electrons. That is why ${element.name.toLowerCase()} is chemically inert.`;
  }
  if (element.category === 'transition-metal') {
    return `It has ${outer} electrons in its outer shell and partially filled d orbitals, so it can lose electrons to several different oxidation states. This makes it a catalyst and gives its compounds their colour.`;
  }
  if (element.category === 'lanthanide' || element.category === 'actinide') {
    return `It fills inner f orbitals (${shellList}), so its chemistry is dominated by the +3 oxidation state and the elements in this block behave very similarly to one another.`;
  }
  if (element.group === 1) {
    return `One electron sits alone in the outer shell (${shellList}). Losing it gives a stable full shell underneath, so ${element.name.toLowerCase()} forms a 1+ ion very readily — this is why it is so reactive.`;
  }
  if (element.group === 2) {
    return `Two electrons in the outer shell (${shellList}) are lost easily to leave a full shell, giving a 2+ ion. The second ionisation energy is higher, so it is less reactive than a Group 1 metal.`;
  }
  if (element.group === 17) {
    return `Seven outer electrons (${shellList}) means it is one short of a full shell, so it gains one electron to form a 1\u2212 ion. Its high electronegativity makes it a strong oxidising agent.`;
  }
  if (element.group === 16) {
    return `Six outer electrons (${shellList}) means it gains or shares two electrons, giving a 2\u2212 ion or two covalent bonds.`;
  }
  if (element.group === 15) {
    return `Five outer electrons (${shellList}) means it gains or shares three electrons, forming a 3\u2212 ion or three covalent bonds.`;
  }
  if (element.group === 14) {
    return `Four outer electrons (${shellList}) means it forms four covalent bonds. That is why carbon and silicon build giant covalent structures.`;
  }
  if (element.group === 13) {
    return `Three outer electrons (${shellList}) are lost to give a 3+ ion, though the inert pair effect makes the heavier members form 1+ ions instead.`;
  }
  return `Its outer shell holds ${outer} electrons (${shellList}), which controls how many bonds it forms and therefore its reactivity.`;
}

export default function ElementDetail({ element, onCompound }: ElementDetailProps) {
  const meta = categoryMeta[element.category];
  const massNumber = Math.round(element.mass);
  const neutrons = Math.max(massNumber - element.number, 0);

  const facts = [
    { label: 'Atomic number', value: String(element.number), hint: 'protons = electrons' },
    { label: 'Mass number', value: String(massNumber), hint: 'most common isotope' },
    { label: 'Relative atomic mass', value: element.mass.toFixed(3), hint: 'weighted average' },
    { label: 'Neutrons', value: String(neutrons), hint: 'mass number \u2212 protons' },
    { label: 'Electrons', value: String(element.number), hint: 'in a neutral atom' },
    { label: 'Group', value: element.group ? String(element.group) : 'f-block', hint: 'vertical column' },
    { label: 'Period', value: String(element.period), hint: 'shells in use' },
    { label: 'Block', value: `${element.block}-block`, hint: 'orbital being filled' },
    { label: 'State at 20 \u00b0C', value: element.state, hint: 'room temperature' },
    { label: 'Electron shells', value: element.shells.join(', '), hint: 'inside \u2192 outside' },
  ];

  return (
    <section
      id="element-detail"
      className="rounded-2xl border border-background-200 bg-white overflow-hidden"
    >
      <div className={`px-5 py-5 md:px-7 md:py-6 border-b border-background-200 ${meta.tile}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-xl bg-white/70 flex flex-col items-center justify-center shrink-0">
              <span className="text-[10px] font-semibold leading-none opacity-70">
                {element.number}
              </span>
              <span className="font-heading text-2xl md:text-[26px] font-bold leading-none">
                {element.symbol}
              </span>
            </span>
            <div className="min-w-0">
              <h2 className="font-heading text-xl md:text-2xl font-bold leading-tight">
                {element.name}
              </h2>
              <p className="mt-1 text-xs md:text-sm opacity-80">
                {meta.label} · Period {element.period} · {element.block}-block
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-[11px] font-semibold">
            <i className="ri-flask-line"></i>
            Atomic number {element.number}
          </span>
        </div>
        <p className="mt-4 text-sm leading-relaxed max-w-3xl">{element.summary}</p>
      </div>

      <div className="p-5 md:p-7 grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-8">
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
            Atomic data
          </h3>
          <dl className="mt-3 grid grid-cols-2 gap-2.5">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-lg bg-background-50 border border-background-200 px-3 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wide text-foreground-500">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 font-heading text-sm font-bold text-foreground-950 break-words">
                  {fact.value}
                </dd>
                <p className="text-[10px] text-foreground-400">{fact.hint}</p>
              </div>
            ))}
          </dl>

          <div className="mt-6">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
              Why it behaves this way
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground-700">
              {reactivityNote(element)}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-foreground-500">
              Electron configuration: {element.shells.join(', ')} — {element.number} electron
              {element.number === 1 ? '' : 's'} around {element.number} proton
              {element.number === 1 ? '' : 's'}.
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
            Atomic models
          </h3>
          <p className="mt-1 text-[11px] leading-relaxed text-foreground-500">
            Five ways chemists have pictured this atom — switch between them to see what each one
            shows.
          </p>
          <div className="mt-3">
            <AtomModel
              symbol={element.symbol}
              protons={element.number}
              neutrons={neutrons}
              shells={element.shells}
            />
          </div>
          <p className="mt-3 text-center text-[11px] text-foreground-500">
            {element.number} proton{element.number === 1 ? '' : 's'} · {neutrons} neutron
            {neutrons === 1 ? '' : 's'} · {element.number} electron
            {element.number === 1 ? '' : 's'} in {element.shells.length} shell
            {element.shells.length === 1 ? '' : 's'} ({element.shells.join(', ')})
          </p>
        </div>
      </div>

      <div className="px-5 md:px-7 pb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
            Common compounds
          </h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {element.commonCompounds.map((compound) => {
              const [formula, ...rest] = compound.split(' ');
              const label = rest.join(' ');
              const clickable = formula !== 'None';
              return (
                <button
                  key={compound}
                  type="button"
                  disabled={!clickable}
                  onClick={() => clickable && onCompound(formula)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    clickable
                      ? 'border-primary-200 bg-primary-50 text-primary-900 hover:bg-primary-100'
                      : 'border-background-200 bg-background-50 text-foreground-500 cursor-default'
                  }`}
                >
                  <FormulaText formula={formula} className="font-heading font-bold" />
                  {label && <span className="opacity-80">{label}</span>}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-foreground-500">
            Tap a compound to load its full analysis in the formula finder below.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
            Main uses
          </h3>
          <ul className="mt-2.5 space-y-1.5">
            {element.uses.map((use) => (
              <li key={use} className="flex items-start gap-2 text-sm text-foreground-700">
                <i className="ri-checkbox-blank-circle-fill text-[6px] mt-2 text-accent-500"></i>
                {use}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}