import { MARK_TIERS, aoForMarks } from '@/data/businessExamBank';

const WHAT_IT_ASKS: Record<number, string> = {
  2: 'Define a term, or state two points.',
  4: 'Outline two points and apply them to a mini-scenario.',
  6: 'Explain two factors or effects with chains of reasoning.',
  8: 'Analyse a case study — two options, reasons or impacts.',
  12: 'Recommend an option and justify the decision.',
};

export default function RubricTable() {
  return (
    <section className="rounded-2xl border border-background-200 bg-white overflow-hidden">
      <div className="px-5 md:px-7 pt-6">
        <h2 className="font-heading text-lg md:text-xl font-bold text-foreground-950">
          The mark tariff &amp; assessment objectives
        </h2>
        <p className="mt-1.5 text-sm text-foreground-600">
          Cambridge splits every question across four objectives. Higher tariffs buy more marks
          for analysis and evaluation — that is where grades are won.
        </p>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="bg-foreground-950 text-background-50 text-left">
              <th className="px-4 md:px-5 py-3 font-semibold whitespace-nowrap">Marks</th>
              <th className="px-3 py-3 font-semibold whitespace-nowrap">AO1</th>
              <th className="px-3 py-3 font-semibold whitespace-nowrap">AO2</th>
              <th className="px-3 py-3 font-semibold whitespace-nowrap">AO3</th>
              <th className="px-3 py-3 font-semibold whitespace-nowrap">AO4</th>
              <th className="px-4 md:px-5 py-3 font-semibold">What the question asks</th>
            </tr>
          </thead>
          <tbody>
            {MARK_TIERS.map((marks) => {
              const ao = aoForMarks(marks);
              return (
                <tr key={marks} className="border-t border-background-100">
                  <td className="px-4 md:px-5 py-3">
                    <span className="inline-flex items-center justify-center min-w-[52px] px-2.5 py-1 rounded-full bg-primary-100 text-primary-800 text-xs font-bold whitespace-nowrap">
                      {marks} marks
                    </span>
                  </td>
                  <td className="px-3 py-3 text-foreground-700">{ao.ao1 || '—'}</td>
                  <td className="px-3 py-3 text-foreground-700">{ao.ao2 || '—'}</td>
                  <td className="px-3 py-3 text-foreground-700">{ao.ao3 || '—'}</td>
                  <td className="px-3 py-3 text-foreground-700">{ao.ao4 || '—'}</td>
                  <td className="px-4 md:px-5 py-3 text-foreground-600">{WHAT_IT_ASKS[marks]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-5 md:px-7 py-4 border-t border-background-100 bg-background-50">
        <p className="text-xs text-foreground-600 leading-relaxed">
          <strong className="text-foreground-900">AO1 Knowledge</strong> = correct terms and
          concepts · <strong className="text-foreground-900">AO2 Application</strong> = using the
          case study · <strong className="text-foreground-900">AO3 Analysis</strong> = cause and
          effect · <strong className="text-foreground-900">AO4 Evaluation</strong> = a justified
          decision.
        </p>
      </div>
    </section>
  );
}