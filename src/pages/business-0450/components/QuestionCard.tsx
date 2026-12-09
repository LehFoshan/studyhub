import { useMemo, useState } from 'react';
import { aoForMarks, type BusinessCase, type TierQuestion } from '@/data/businessExamBank';

type Props = {
  question: TierQuestion;
  caseStudy?: BusinessCase;
};

export default function QuestionCard({ question, caseStudy }: Props) {
  const [open, setOpen] = useState(false);
  const [awarded, setAwarded] = useState<boolean[]>(() =>
    new Array(question.scheme.length).fill(false)
  );

  const ao = aoForMarks(question.marks);
  const awardedTotal = useMemo(
    () => question.scheme.reduce((n, row, i) => (awarded[i] ? n + row.marks : n), 0),
    [awarded, question.scheme]
  );

  const aoChips = [
    { key: 'AO1', value: ao.ao1 },
    { key: 'AO2', value: ao.ao2 },
    { key: 'AO3', value: ao.ao3 },
    { key: 'AO4', value: ao.ao4 },
  ].filter((a) => a.value > 0);

  function toggleRow(index: number) {
    setAwarded((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }

  function reset() {
    setAwarded(new Array(question.scheme.length).fill(false));
  }

  return (
    <article
      id={`q-${question.id}`}
      className="rounded-xl border border-background-200 bg-white p-5 md:p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-foreground-950 text-background-50 text-xs font-bold whitespace-nowrap">
          {question.marks} marks
        </span>
        <span className="text-xs font-semibold text-secondary-800 bg-secondary-100 px-2.5 py-1 rounded-full whitespace-nowrap">
          {question.chapterLabel}
        </span>
        {aoChips.map((chip) => (
          <span
            key={chip.key}
            className="text-xs font-medium text-foreground-500 bg-background-100 px-2 py-1 rounded-full whitespace-nowrap"
          >
            {chip.key} {chip.value}
          </span>
        ))}
      </div>

      <h3 className="mt-3 font-heading text-base md:text-lg font-semibold text-foreground-950 leading-relaxed">
        {question.prompt}
      </h3>

      {caseStudy && (
        <p className="mt-2 text-xs text-foreground-500">
          <i className="ri-briefcase-4-line mr-1"></i>
          Case study: {caseStudy.title}
        </p>
      )}

      <details className="mt-4 group">
        <summary className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-700 cursor-pointer hover:text-primary-800 list-none">
          <i className="ri-guide-line"></i>
          How to structure this answer
          <i className="ri-arrow-down-s-line group-open:rotate-180 transition-transform"></i>
        </summary>
        <p className="mt-2 rounded-lg bg-primary-50 border border-primary-100 px-4 py-3 text-xs md:text-sm text-primary-900 leading-relaxed">
          {question.guidance}
        </p>
      </details>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap cursor-pointer"
        >
          <i className={open ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
          {open ? 'Hide mark scheme' : 'Show mark scheme & model answer'}
        </button>
        {open && (
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${
              awardedTotal === question.marks
                ? 'bg-primary-100 text-primary-800'
                : 'bg-accent-100 text-accent-800'
            }`}
          >
            <i className="ri-check-double-line"></i>
            Self-marked {awardedTotal} / {question.marks}
          </span>
        )}
      </div>

      {open && (
        <div className="mt-5 space-y-5 animate-fade-in">
          <div className="rounded-lg border border-background-200 bg-background-50 p-4 md:p-5">
            <h4 className="flex items-center gap-2 font-heading text-sm font-bold text-foreground-950">
              <i className="ri-file-text-line text-secondary-600"></i>
              Model answer
            </h4>
            <ul className="mt-3 space-y-2">
              {question.modelAnswer.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                  <span className="w-5 h-5 rounded bg-white border border-background-200 text-foreground-500 flex items-center justify-center shrink-0 text-[11px] font-semibold">
                    {i + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-secondary-200 bg-secondary-50 p-4 md:p-5">
            <div className="flex items-center justify-between gap-3">
              <h4 className="flex items-center gap-2 font-heading text-sm font-bold text-secondary-900">
                <i className="ri-list-check-2"></i>
                Mark scheme — tap a row to award it
              </h4>
              <button
                type="button"
                onClick={reset}
                className="text-xs font-semibold text-secondary-700 hover:text-secondary-900 whitespace-nowrap cursor-pointer"
              >
                Reset
              </button>
            </div>

            <ul className="mt-3 space-y-2">
              {question.scheme.map((row, i) => {
                const on = awarded[i];
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => toggleRow(i)}
                      className={`w-full text-left flex items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors cursor-pointer ${
                        on
                          ? 'border-secondary-400 bg-white'
                          : 'border-secondary-200 bg-white/50 hover:border-secondary-300'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 text-[11px] font-bold ${
                          on
                            ? 'bg-secondary-600 text-white'
                            : 'bg-secondary-100 text-secondary-700'
                        }`}
                      >
                        {row.marks}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-wide text-secondary-800">
                          {row.label}
                        </span>
                        <span className="block text-sm text-foreground-700 leading-relaxed">
                          {row.text}
                        </span>
                      </span>
                      <i
                        className={`ml-auto shrink-0 mt-0.5 ${
                          on ? 'ri-checkbox-circle-fill text-secondary-600' : 'ri-checkbox-blank-circle-line text-foreground-300'
                        }`}
                      ></i>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-3 flex items-start gap-1.5 text-xs text-secondary-900">
              <i className="ri-lightbulb-line mt-0.5 shrink-0"></i>
              <span>{question.tip}</span>
            </p>
          </div>
        </div>
      )}
    </article>
  );
}