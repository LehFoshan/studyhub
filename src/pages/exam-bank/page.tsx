import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getCurriculum } from '@/data/curriculum';
import { getExamQuestions } from '@/data/examQuestions';

type BankItem = {
  key: string;
  topic: string;
  question: string;
  marks: number;
  scheme: string[];
};

export default function ExamBank() {
  const { code } = useParams<{ code: string }>();
  const curriculum = code ? getCurriculum(code) : undefined;
  const [awarded, setAwarded] = useState<Record<string, number[]>>({});
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const items = useMemo<BankItem[]>(() => {
    if (!code || !curriculum) return [];
    const exams = getExamQuestions(code);
    return exams.map((exam, i) => ({
      key: `${code}-${i}`,
      topic: curriculum.topics[i]?.title ?? `Topic ${i + 1}`,
      question: exam.question,
      marks: exam.marks,
      scheme: exam.scheme,
    }));
  }, [code, curriculum]);

  function togglePoint(key: string, index: number) {
    setAwarded((prev) => {
      const current = prev[key] ?? [];
      const next = current.includes(index)
        ? current.filter((i) => i !== index)
        : [...current, index];
      return { ...prev, [key]: next };
    });
  }

  const totalAwarded = Object.values(awarded).reduce((n, list) => n + list.length, 0);
  const totalMarks = items.reduce((n, item) => n + item.marks, 0);

  if (!code || !curriculum) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 md:px-6 py-16 text-center">
          <i className="ri-emotion-sad-line text-4xl text-foreground-400"></i>
          <h1 className="mt-4 font-heading text-xl font-bold text-foreground-950">
            Subject not found
          </h1>
          <Link
            to="/learn"
            className="mt-6 inline-flex px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
          >
            Back to learning
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <Link
          to={`/learn/${curriculum.code}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
        >
          <i className="ri-arrow-left-line"></i>
          {curriculum.title}
        </Link>

        <section className="mt-4 rounded-2xl bg-foreground-950 text-background-50 p-6 md:p-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-10 w-72 h-72 rounded-full bg-primary-500/20 blur-3xl"></div>
          <div className="relative">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold">
              <i className="ri-award-line"></i>
              Exam bank · mark scheme
            </span>
            <h1 className="mt-4 font-heading text-2xl md:text-4xl font-extrabold leading-tight">
              {curriculum.title} exam questions, marked honestly
            </h1>
            <p className="mt-3 text-sm md:text-base text-background-50/75 max-w-2xl leading-relaxed">
              Write your answer first, then open the mark scheme point by point. Tap a point only
              when you actually made it — the total updates as you self-mark.
            </p>

            <dl className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-lg bg-white/10 px-4 py-3">
                <dt className="text-xs text-background-50/70">Questions</dt>
                <dd className="mt-0.5 font-heading text-xl font-bold">{items.length}</dd>
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-3">
                <dt className="text-xs text-background-50/70">Total marks</dt>
                <dd className="mt-0.5 font-heading text-xl font-bold">{totalMarks}</dd>
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-3">
                <dt className="text-xs text-background-50/70">You&apos;ve awarded</dt>
                <dd className="mt-0.5 font-heading text-xl font-bold">{totalAwarded}</dd>
              </div>
            </dl>
          </div>
        </section>

        {curriculum.code === 'business' && (
          <Link
            to="/business-0450"
            className="mt-4 flex items-center gap-3 rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-800 hover:border-primary-400 transition-colors"
          >
            <i className="ri-briefcase-4-line"></i>
            Open the full 0450 bank: 2, 4, 6, 8 and 12-mark questions with AO split
            <i className="ri-arrow-right-line ml-auto"></i>
          </Link>
        )}

        <div className="mt-5 space-y-4">
          {items.map((item, index) => {
            const points = awarded[item.key] ?? [];
            const isOpen = open[item.key] ?? false;
            return (
              <article
                key={item.key}
                className="rounded-xl border border-background-200 bg-white p-5 md:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground-500">
                    <span className="w-5 h-5 rounded-full bg-background-100 flex items-center justify-center text-[11px] font-bold">
                      {index + 1}
                    </span>
                    {item.topic}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-accent-800 bg-accent-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {item.marks} marks
                    </span>
                    <span className="text-xs font-bold text-primary-700 bg-primary-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {points.length} / {item.marks}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm md:text-base text-foreground-800 leading-relaxed">
                  {item.question}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setOpen((prev) => ({ ...prev, [item.key]: !isOpen }))
                  }
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-background-300 text-xs font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <i className={isOpen ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                  {isOpen ? 'Hide mark scheme' : 'Show mark scheme'}
                </button>

                {isOpen && (
                  <div className="mt-3 rounded-lg border border-secondary-200 bg-secondary-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-secondary-800">
                      Tap each point you earned
                    </p>
                    <ul className="mt-3 space-y-2">
                      {item.scheme.map((point, pi) => {
                        const on = points.includes(pi);
                        return (
                          <li key={pi}>
                            <button
                              type="button"
                              onClick={() => togglePoint(item.key, pi)}
                              className={`w-full text-left flex items-start gap-2.5 rounded-md border px-3 py-2 text-sm transition-colors cursor-pointer ${
                                on
                                  ? 'border-primary-400 bg-primary-50 text-foreground-900'
                                  : 'border-transparent text-foreground-700 hover:bg-white/70'
                              }`}
                            >
                              <span
                                className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 text-[11px] ${
                                  on
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-white border border-background-300 text-transparent'
                                }`}
                              >
                                <i className="ri-check-line"></i>
                              </span>
                              <span className="leading-relaxed">{point}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}

          {items.length === 0 && (
            <div className="rounded-xl border border-dashed border-background-300 bg-white p-10 text-center">
              <i className="ri-file-search-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                Exam questions for this subject are coming soon.
              </p>
            </div>
          )}
        </div>

        <section className="mt-8 rounded-xl border border-background-200 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-foreground-950">
            How to self-mark without cheating yourself
          </h2>
          <ol className="mt-4 space-y-3">
            {[
              'Write the answer with the mark scheme closed, timed at about one minute per mark.',
              'Open the scheme and award a mark only for a point you actually made.',
              'Compare your wording with the scheme and note anything you missed.',
              'Redo the question a week later — if you score full marks then, you own it.',
            ].map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm text-foreground-700 leading-relaxed"
              >
                <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 text-xs font-bold">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
    </div>
  );
}