import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import {
  businessCases,
  businessQuestions,
  MARK_TIERS,
  type TierQuestion,
} from '@/data/businessExamBank';
import { businessUnits } from '@/data/business0450';
import RubricTable from './components/RubricTable';
import QuestionCard from './components/QuestionCard';

type UnitFilter = number | 'all';
type MarksFilter = number | 'all';

export default function BusinessCourse() {
  const [unit, setUnit] = useState<UnitFilter>('all');
  const [marks, setMarks] = useState<MarksFilter>('all');

  const chapterCount = businessUnits.reduce((n, u) => n + u.chapters.length, 0);

  const activeCase = useMemo(
    () => (unit === 'all' ? undefined : businessCases.find((c) => c.unit === unit)),
    [unit]
  );

  const filtered = useMemo(
    () =>
      businessQuestions.filter(
        (q) => (unit === 'all' || q.unit === unit) && (marks === 'all' || q.marks === marks)
      ),
    [unit, marks]
  );

  const tierCount = useMemo(() => {
    const counts: Record<number, number> = {};
    businessQuestions.forEach((q) => {
      if (unit === 'all' || q.unit === unit) counts[q.marks] = (counts[q.marks] ?? 0) + 1;
    });
    return counts;
  }, [unit]);

  function openRandomTwelve() {
    const pool = businessQuestions.filter((q) => q.marks === 12);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;
    setUnit(pick.unit);
    setMarks(12);
    window.setTimeout(() => {
      document.getElementById(`q-${pick.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Hero */}
        <section className="rounded-2xl bg-foreground-950 text-background-50 p-6 md:p-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-10 w-72 h-72 rounded-full bg-primary-500/20 blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-52 h-52 rounded-full bg-accent-500/20 blur-3xl"></div>
          <div className="relative">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold">
              <i className="ri-award-line"></i>
              Cambridge IGCSE · 0450
            </span>
            <h1 className="mt-4 font-heading text-2xl md:text-4xl font-extrabold max-w-3xl leading-tight">
              Business Studies, marked the Cambridge way
            </h1>
            <p className="mt-3 text-sm md:text-base text-background-50/75 max-w-2xl leading-relaxed">
              All {chapterCount} chapters, real case studies, and questions at every tariff — 2, 4,
              6, 8 and 12 marks — each with a mark scheme split by assessment objective so you can
              mark your own answer honestly.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={openRandomTwelve}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-bold hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-shuffle-line"></i>
                Random 12-marker
              </button>
              <Link
                to="/learn/business"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <i className="ri-book-open-line"></i>
                Chapter notes &amp; quizzes
              </Link>
            </div>

            <dl className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Chapters', value: String(chapterCount) },
                { label: 'Units', value: String(businessUnits.length) },
                { label: 'Exam questions', value: String(businessQuestions.length) },
                { label: 'Case studies', value: String(businessCases.length) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg bg-white/10 px-4 py-3">
                  <dt className="text-xs text-background-50/70">{stat.label}</dt>
                  <dd className="mt-0.5 font-heading text-xl font-bold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Rubric */}
        <div className="mt-7">
          <RubricTable />
        </div>

        {/* Filters */}
        <section className="mt-8 rounded-xl border border-background-200 bg-white p-4 md:p-5">
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-foreground-500">
                Unit
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setUnit('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    unit === 'all'
                      ? 'bg-foreground-950 text-background-50'
                      : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                  }`}
                >
                  All units
                </button>
                {businessUnits.map((u) => (
                  <button
                    key={u.unit}
                    type="button"
                    onClick={() => setUnit(u.unit)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      unit === u.unit
                        ? 'bg-foreground-950 text-background-50'
                        : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                    }`}
                  >
                    Unit {u.unit}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-foreground-500">
                Mark tariff
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setMarks('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    marks === 'all'
                      ? 'bg-secondary-600 text-white'
                      : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                  }`}
                >
                  All tariffs
                </button>
                {MARK_TIERS.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setMarks(tier)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      marks === tier
                        ? 'bg-secondary-600 text-white'
                        : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                    }`}
                  >
                    {tier} marks
                    <span className="ml-1.5 opacity-70">{tierCount[tier] ?? 0}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Case study panel */}
        {activeCase && (
          <section className="mt-7 rounded-xl border border-primary-200 bg-primary-50 p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-500 text-white text-xs font-bold whitespace-nowrap">
                <i className="ri-briefcase-4-line"></i>
                Case study
              </span>
              <h2 className="font-heading text-lg font-bold text-primary-900">
                {activeCase.title}
              </h2>
            </div>
            <p className="mt-2.5 text-sm text-primary-900/90 leading-relaxed">
              {activeCase.context}
            </p>
            <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
              {activeCase.facts.map((fact, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 rounded-lg bg-white/70 px-3 py-2 text-xs text-foreground-700 leading-relaxed"
                >
                  <i className="ri-information-line text-primary-600 mt-0.5 shrink-0"></i>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Questions */}
        <section className="mt-7">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="font-heading text-xl font-bold text-foreground-950">
              Exam-style questions
            </h2>
            <span className="text-sm text-foreground-500">
              {filtered.length} {filtered.length === 1 ? 'question' : 'questions'}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-background-300 bg-white p-10 text-center">
              <i className="ri-file-search-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                No questions at that tariff in this unit yet. Try another combination.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((q: TierQuestion) => (
                <QuestionCard
                  key={q.id}
                  question={q}
                  caseStudy={businessCases.find((c) => c.id === q.caseId)}
                />
              ))}
            </div>
          )}
        </section>

        {/* How to use */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-xl border border-background-200 bg-white p-6">
            <h2 className="font-heading text-lg font-bold text-foreground-950">
              Mark your own work like an examiner
            </h2>
            <ol className="mt-4 space-y-3">
              {[
                'Write your answer first — closed book, timed at about one minute per mark.',
                'Open the mark scheme and award marks only for points you actually made, in the right AO.',
                'Compare your wording with the model answer and note missing analysis or evaluation.',
                'Redo any question where you scored under half, a week later.',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-foreground-700 leading-relaxed">
                  <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 text-xs font-bold">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl bg-accent-500 text-white p-6 flex flex-col justify-between">
            <div>
              <span className="w-11 h-11 rounded-lg bg-white/20 flex items-center justify-center">
                <i className="ri-timer-flash-line text-xl"></i>
              </span>
              <h2 className="mt-4 font-heading text-lg font-bold">Short on time?</h2>
              <p className="mt-2 text-sm text-white/85 leading-relaxed">
                Do three 6-mark questions back to back. They carry the analysis marks most
                students lose.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setUnit('all');
                setMarks(6);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-accent-700 text-sm font-bold hover:bg-background-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              6-mark drill
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}