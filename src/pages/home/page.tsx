import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';

type Subject = {
  id: number;
  code: string;
  name: string;
  level: string;
  category: string;
  is_mandatory: boolean;
  description: string;
};

const features = [
  {
    icon: 'ri-file-text-line',
    title: 'Real Past Papers',
    text: 'Direct links to official Cambridge and Edexcel past papers, organised by subject, year and session.',
  },
  {
    icon: 'ri-question-answer-line',
    title: 'Adaptive Practice',
    text: 'Multiple choice, short-answer and essay questions that target exactly what you need to improve.',
  },
  {
    icon: 'ri-focus-3-line',
    title: 'Personalised Study Goals',
    text: 'A diagnostic exam maps your strengths and gaps, then builds a study plan that adapts as you go.',
  },
  {
    icon: 'ri-book-open-line',
    title: 'Books & Resources',
    text: 'Curated textbooks, revision notes and study guides matched to your subjects and exam board.',
  },
];

const steps = [
  { n: '01', title: 'Pick your level', text: 'Choose IGCSE or A Level — and switch anytime.' },
  { n: '02', title: 'Choose subjects & boards', text: 'Select optionals on top of your mandatory subjects and set the exam board per subject.' },
  { n: '03', title: 'Take the diagnostic', text: 'A quick auto-scored quiz plus self-rating reveals your current level.' },
  { n: '04', title: 'Follow your plan', text: 'We generate goals and tasks — and for A Level, a target university to aim for.' },
];

export default function Home() {
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    supabase
      .from('subjects')
      .select('*')
      .order('sort_order')
      .then(({ data }) => {
        if (data) setSubjects(data as Subject[]);
      });
  }, []);

  const mandatory = subjects.filter((s) => s.is_mandatory);
  const optional = subjects.filter((s) => !s.is_mandatory);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-800">
        <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-background-50/10 blur-3xl"></div>
        <div className="absolute bottom-0 -left-20 w-[460px] h-[460px] rounded-full bg-accent-400/20 blur-3xl"></div>
        <div className="absolute top-16 left-16 w-24 h-24 rounded-2xl bg-background-50/10 rotate-12"></div>
        <div className="absolute bottom-24 right-24 w-16 h-16 rounded-xl bg-background-50/10 -rotate-6"></div>

        <div className="relative z-10 w-full px-4 md:px-6 py-20 text-center text-white">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-sm font-medium mb-6 animate-fade-up">
            <i className="ri-sparkling-2-line text-accent-300"></i>
            IGCSE & A Level study hub
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl mx-auto animate-fade-up">
            Study smarter for IGCSE & A Level
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl mx-auto animate-fade-up">
            Real past papers, adaptive practice, and a personalised study plan generated from your own diagnostic exam.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up">
            <Link
              to="/auth?mode=signup"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Get started free
            </Link>
            <Link
              to="/papers"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/15 backdrop-blur-sm text-white font-semibold hover:bg-white/25 transition-colors whitespace-nowrap"
            >
              Explore past papers
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-background-50 border-b border-background-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: '20+', label: 'Subjects covered' },
            { value: '2', label: 'Exam levels' },
            { value: '4', label: 'Exam boards' },
            { value: '1000s', label: 'Past papers linked' },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className={`font-heading text-3xl md:text-4xl font-extrabold ${i === 1 ? 'text-accent-500' : 'text-foreground-950'}`}>
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-foreground-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground-950">
              Everything you need to ace your exams
            </h2>
            <p className="mt-3 text-foreground-600">
              One place for revision, practice and a plan that actually fits you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-lg border border-background-200 bg-white p-6 transition-transform hover:-translate-y-1"
              >
                <span className="w-12 h-12 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
                  <i className={`${f.icon} text-xl`}></i>
                </span>
                <h3 className="mt-5 font-heading font-semibold text-lg text-foreground-950">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-600 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels */}
      <section id="levels" className="py-16 md:py-24 bg-background-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground-950">
              One platform, two levels
            </h2>
            <p className="mt-3 text-foreground-600">
              Whether you're starting IGCSE or pushing for A Level, we've got you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div id="igcse" className="rounded-lg border border-background-200 bg-white p-8">
              <span className="w-12 h-12 rounded-lg bg-secondary-100 text-secondary-700 flex items-center justify-center">
                <i className="ri-seedling-line text-xl"></i>
              </span>
              <h3 className="mt-5 font-heading text-2xl font-bold text-foreground-950">IGCSE</h3>
              <p className="mt-2 text-foreground-600 leading-relaxed">
                Build strong foundations across core subjects. Cover the full syllabus, practise past papers and track your progress toward top grades.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-foreground-700">
                <li className="flex items-center gap-2"><i className="ri-check-line text-primary-600"></i> Core & extended tier support</li>
                <li className="flex items-center gap-2"><i className="ri-check-line text-primary-600"></i> Cambridge & Edexcel papers</li>
                <li className="flex items-center gap-2"><i className="ri-check-line text-primary-600"></i> Foundation-level diagnostics</li>
              </ul>
            </div>

            <div id="alevel" className="rounded-lg border border-background-200 bg-white p-8">
              <span className="w-12 h-12 rounded-lg bg-accent-100 text-accent-700 flex items-center justify-center">
                <i className="ri-graduation-cap-line text-xl"></i>
              </span>
              <h3 className="mt-5 font-heading text-2xl font-bold text-foreground-950">A Level</h3>
              <p className="mt-2 text-foreground-600 leading-relaxed">
                Target top grades and your dream university. We map your subjects to a university goal and build a focused, exam-ready plan.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-foreground-700">
                <li className="flex items-center gap-2"><i className="ri-check-line text-accent-600"></i> University & course goals</li>
                <li className="flex items-center gap-2"><i className="ri-check-line text-accent-600"></i> Advanced practice & essays</li>
                <li className="flex items-center gap-2"><i className="ri-check-line text-accent-600"></i> Grade-targeted planning</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section id="subjects" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground-950">
              Subjects tailored to you
            </h2>
            <p className="mt-3 text-foreground-600">
              A solid set of mandatory subjects, plus a wide range of optionals you choose yourself.
            </p>
          </div>

          <h3 className="font-heading font-semibold text-foreground-800 mb-4">Mandatory subjects</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            {mandatory.map((s) => (
              <div key={s.id} className="rounded-lg border border-background-200 bg-white p-4 text-center">
                <span className="w-10 h-10 mx-auto rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
                  <i className="ri-book-2-line"></i>
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground-900">{s.name}</p>
              </div>
            ))}
          </div>

          <h3 className="font-heading font-semibold text-foreground-800 mb-4">Optional subjects</h3>
          <div className="flex flex-wrap gap-3">
            {optional.map((s) => (
              <span
                key={s.id}
                className="px-4 py-2 rounded-full bg-background-100 border border-background-200 text-sm font-medium text-foreground-700"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="study" className="py-16 md:py-24 bg-background-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground-950">
              How it works
            </h2>
            <p className="mt-3 text-foreground-600">
              From sign-up to a personalised plan in four simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={s.n} className="relative rounded-lg border border-background-200 bg-white p-6">
                <span className={`font-heading text-4xl font-extrabold ${i === 2 ? 'text-accent-400' : 'text-background-200'}`}>
                  {s.n}
                </span>
                <h3 className="mt-3 font-heading font-semibold text-lg text-foreground-950">{s.title}</h3>
                <p className="mt-2 text-sm text-foreground-600 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic + CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground-950">
                Your goals, generated from where you actually are
              </h2>
              <p className="mt-4 text-foreground-600 leading-relaxed">
                Take a short diagnostic exam across your subjects. We mix auto-scored questions with a quick self-rating to understand your strengths and gaps — then turn that into a study plan with clear goals and daily tasks.
              </p>
              <p className="mt-4 text-foreground-600 leading-relaxed">
                Studying A Level? Set a target university and course, and we'll shape your plan to help you get there.
              </p>
              <Link
                to="/auth?mode=signup"
                className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
              >
                Start my plan
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
            <div className="rounded-xl border border-background-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs font-medium text-foreground-500">This week's plan</p>
                  <p className="font-heading font-bold text-lg text-foreground-950">Your study goals</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-xs font-semibold">On track</span>
              </div>
              <ul className="space-y-4">
                {[
                  { s: 'Physics', t: 'Mechanics — forces & motion', pct: 72, tint: 'bg-primary-500' },
                  { s: 'Business', t: 'Factors of production', pct: 45, tint: 'bg-accent-500' },
                  { s: 'Mathematics', t: 'Algebra — quadratic equations', pct: 88, tint: 'bg-secondary-500' },
                ].map((row) => (
                  <li key={row.s}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-foreground-900">{row.s}</span>
                      <span className="text-xs font-medium text-foreground-500">{row.pct}%</span>
                    </div>
                    <p className="text-xs text-foreground-500 mb-1.5">{row.t}</p>
                    <div className="h-2 rounded-full bg-background-100 overflow-hidden">
                      <div className={`h-full rounded-full ${row.tint}`} style={{ width: `${row.pct}%` }}></div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}