import type { CompoundAnalysis } from '@/lib/chemistry';
import FormulaText from './FormulaText';
import StructureDiagram from './StructureDiagram';

/** Condensed formulas are stored with unicode subscripts; FormulaText wants plain digits. */
function plainDigits(text: string): string {
  return text.replace(/[\u2080-\u2089]/g, (character) =>
    String(character.charCodeAt(0) - 0x2080)
  );
}

interface FormulaPanelProps {
  analysis: CompoundAnalysis;
}

export default function FormulaPanel({ analysis }: FormulaPanelProps) {
  const sameAsMolecular = analysis.empiricalIsMolecular;
  const isomerCount = analysis.isomers?.isomers.length ?? 0;

  const cards = [
    {
      label: 'Molecular formula',
      icon: 'ri-flask-line',
      body: <FormulaText formula={analysis.formula} className="font-semibold" />,
      note: 'The actual number of each atom in one molecule.',
    },
    {
      label: 'Empirical formula',
      icon: 'ri-scales-3-line',
      body: <FormulaText formula={analysis.empiricalFormula} className="font-semibold" />,
      note: sameAsMolecular
        ? 'Already the simplest whole-number ratio, so it matches the molecular formula.'
        : 'The simplest whole-number ratio of the atoms — used for percentage composition calculations.',
    },
    {
      label: 'Condensed structural formula',
      icon: 'ri-link',
      body: analysis.structuralFormula ? (
        <span className="text-[13px] font-semibold">
          <FormulaText formula={plainDigits(analysis.structuralFormula)} />
        </span>
      ) : (
        <span className="text-xs font-medium text-foreground-500">Not drawn for this formula</span>
      ),
      note: analysis.structuralFormula
        ? 'Shows the order the atoms are joined in, not just how many there are.'
        : 'The molecular formula alone cannot fix the order of the atoms, so no single structure can be written.',
    },
  ];

  return (
    <section id="formulas" className="space-y-5">
      <div>
        <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
          Formulas at a glance
        </h3>
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {cards.map((card) => (
            <div key={card.label} className="min-w-0 rounded-lg border border-background-200 bg-background-50 px-4 py-3">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-foreground-500">
                <i className={`${card.icon} text-primary-600`}></i>
                {card.label}
              </p>
              <p className="mt-1.5 font-heading text-base text-foreground-950">{card.body}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-foreground-600">{card.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
          Displayed formula
        </h3>
        {analysis.displayed ? (
          <div className="mt-2.5">
            <StructureDiagram structure={analysis.displayed} />
          </div>
        ) : (
          <p className="mt-2.5 rounded-lg border border-dashed border-background-300 bg-background-50 px-4 py-4 text-xs leading-relaxed text-foreground-600">
            No single displayed formula can be drawn from <FormulaText formula={analysis.formula} className="font-semibold" /> alone
            {analysis.isomers
              ? ' — several different arrangements share this molecular formula, so it has structural isomers. Read them below.'
              : ', because the molecular formula does not fix the bond order.'}{' '}
            Every displayed formula in this tool is drawn from a verified structure.
          </p>
        )}
      </div>

      {analysis.isomers && (
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-foreground-500">
              Structural isomers
            </h3>
            <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-[11px] font-semibold text-accent-900">
              {isomerCount} {isomerCount === 1 ? 'isomer' : 'isomers'}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-foreground-600">
            {analysis.isomers.explanation}
          </p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysis.isomers.isomers.map((isomer, index) => (
              <div
                key={isomer.name}
                className="min-w-0 rounded-lg border border-background-200 bg-white px-4 py-3"
              >
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-accent-100 text-accent-800 flex items-center justify-center text-[10px] font-bold">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-foreground-900">{isomer.name}</p>
                    <p className="mt-1 rounded bg-background-50 px-2 py-1 font-heading text-xs font-semibold text-foreground-800">
                      <FormulaText formula={plainDigits(isomer.condensed)} />
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-foreground-600">
                      {isomer.note}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-[11px] leading-relaxed text-foreground-500">
            {analysis.isomers.label}. Isomers are counted separately in an exam: always check whether
            the question wants the number of structural isomers or just the molecular formula.
          </p>
        </div>
      )}
    </section>
  );
}