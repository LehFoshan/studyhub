import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { GUIDES, type StudyGuide } from '@/data/guides';

const GUIDE_LIST = Object.values(GUIDES);

const TONES = [
  'bg-primary-100 text-primary-700',
  'bg-secondary-100 text-secondary-700',
  'bg-accent-100 text-accent-700',
];

export default function Resources() {
  const [selected, setSelected] = useState('all');
  const [search, setSearch] = useState('');
  const [openCode, setOpenCode] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GUIDE_LIST.filter((g) => {
      if (selected !== 'all' && g.code !== selected) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q) ||
        g.sections.some((s) => s.heading.toLowerCase().includes(q))
      );
    });
  }, [selected, search]);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <section className="rounded-2xl bg-gradient-to-br from-secondary-800 via-secondary-700 to-primary-800 text-white p-7 md:p-10 relative overflow-hidden">
          <div className="absolute -top-16 -right-10 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
          <div className="absolute bottom-0 left-1/3 w-40 h-40 rounded-full bg-accent-400/25 blur-2xl"></div>
          <div className="relative">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold">
              <i className="ri-book-open-line"></i>
              Study guides
            </span>
            <h1 className="mt-4 font-heading text-3xl md:text-4xl font-extrabold max-w-2xl">
              In-depth guides for every subject — right here on StudyHub
            </h1>
            <p className="mt-3 text-white/80 max-w-2xl text-sm md:text-base">
              No more bouncing to other websites. Read clear, illustrated guides with worked examples,
              key terms and exam tips, then jump straight into practice.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              <span>
                <i className="ri-book-2-line mr-1.5"></i>
                {GUIDE_LIST.length} subjects covered
              </span>
              <span>
                <i className="ri-image-line mr-1.5"></i>
                Illustrated notes
              </span>
              <span>
                <i className="ri-shield-check-line mr-1.5"></i>
                Exam-focused
              </span>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mt-6 rounded-xl border border-background-200 bg-white p-4 md:p-5">
          <div className="relative">
            <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-foreground-400"></i>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guides, subjects or topics..."
              className="w-full box-border pl-11 pr-4 py-3 rounded-full bg-background-50 border border-background-200 text-sm text-foreground-800 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelected('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selected === 'all'
                  ? 'bg-foreground-950 text-background-50'
                  : 'bg-background-100 text-foreground-600 hover:bg-background-200'
              }`}
            >
              All subjects
            </button>
            {GUIDE_LIST.map((g) => (
              <button
                key={g.code}
                type="button"
                onClick={() => setSelected(g.code)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  selected === g.code
                    ? 'bg-primary-500 text-white'
                    : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
        </section>

        {/* Guides */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl font-bold text-foreground-950">
              {search ? 'Search results' : 'Browse study guides'}
            </h2>
            <span className="text-sm text-foreground-500">
              {filtered.length} {filtered.length === 1 ? 'guide' : 'guides'}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-background-300 bg-background-50 p-10 text-center">
              <i className="ri-book-open-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                Nothing matches that yet. Try clearing the search or choosing another subject.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((guide, i) => (
                <GuideCard
                  key={guide.code}
                  guide={guide}
                  tone={TONES[i % TONES.length]}
                  open={openCode === guide.code}
                  onToggle={() => setOpenCode((c) => (c === guide.code ? null : guide.code))}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

function GuideCard({
  guide,
  tone,
  open,
  onToggle,
}: {
  guide: StudyGuide;
  tone: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="rounded-xl border border-background-200 bg-white overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr]">
        <div className="relative h-44 md:h-full w-full bg-background-100">
          <img
            src={guide.image}
            alt={`${guide.title} study guide`}
            title={`${guide.title} revision guide`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5 md:p-6 flex flex-col">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className={`w-10 h-10 rounded-lg flex items-center justify-center ${tone}`}>
                <i className="ri-book-2-line text-lg"></i>
              </span>
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground-950">{guide.title}</h3>
                <p className="text-xs text-foreground-500">{guide.readMinutes} min read</p>
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm text-foreground-600 leading-relaxed line-clamp-2">
            {guide.tagline}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground-500">
            <span className="inline-flex items-center gap-1">
              <i className="ri-layout-column-line"></i>
              {guide.sections.length} sections
            </span>
            <span className="inline-flex items-center gap-1">
              <i className="ri-key-2-line"></i>
              {guide.keyTerms.length} key terms
            </span>
            <span className="inline-flex items-center gap-1">
              <i className="ri-lightbulb-line"></i>
              Exam tips
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onToggle}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              <i className={open ? 'ri-arrow-up-line' : 'ri-book-read-line'}></i>
              {open ? 'Hide guide' : 'Read guide'}
            </button>
            <Link
              to={`/learn/${guide.code}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              <i className="ri-question-line"></i>
              Practise this subject
            </Link>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-background-100 bg-background-50/60 p-5 md:p-8">
          <p className="text-sm md:text-base text-foreground-700 leading-relaxed">{guide.overview}</p>

          <div className="mt-6 space-y-6">
            {guide.sections.map((section, si) => (
              <div key={si} className="rounded-lg bg-white border border-background-100 p-5">
                <h4 className="flex items-center gap-2 font-heading font-semibold text-foreground-950">
                  <span className="w-7 h-7 rounded-md bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0">
                    {si + 1}
                  </span>
                  {section.heading}
                </h4>
                <ul className="mt-3 space-y-2">
                  {section.body.map((para, pi) => (
                    <li key={pi} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                      <i className="ri-checkbox-blank-circle-fill text-[6px] text-secondary-500 mt-2 shrink-0"></i>
                      <span>{para}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-lg bg-white border border-background-100 p-5">
              <h4 className="flex items-center gap-2 font-heading font-semibold text-foreground-950">
                <i className="ri-key-2-line text-secondary-600"></i>
                Key terms
              </h4>
              <dl className="mt-3 space-y-2.5">
                {guide.keyTerms.map((term) => (
                  <div key={term.term} className="text-sm">
                    <dt className="font-semibold text-foreground-900">{term.term}</dt>
                    <dd className="text-foreground-600 leading-relaxed">{term.definition}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg bg-accent-50 border border-accent-200 p-5">
              <h4 className="flex items-center gap-2 font-heading font-semibold text-accent-900">
                <i className="ri-lightbulb-line"></i>
                Exam tips
              </h4>
              <ul className="mt-3 space-y-2">
                {guide.examTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-accent-900 leading-relaxed">
                    <i className="ri-arrow-right-line mt-0.5 shrink-0"></i>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to={`/practice?subject=${guide.code}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              <i className="ri-flashlight-line"></i>
              Test yourself on {guide.title}
            </Link>
          </div>
        </div>
      )}
    </article>
  );
}