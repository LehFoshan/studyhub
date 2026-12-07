import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import {
  RESOURCES,
  RESOURCE_KIND_ICONS,
  RESOURCE_KIND_LABELS,
  type ResourceKind,
} from '@/data/resources';
import { getEnrolledSubjects, type ProfileLike } from '@/lib/plan';

type SubjectRow = {
  id: number;
  code: string;
  name: string;
  level: string;
  is_mandatory: boolean;
};
type UserSubjectRow = {
  subject_id: number;
  level: string;
  tier: number | null;
  exam_board: string | null;
};

const KIND_TONES: Record<ResourceKind, string> = {
  book: 'bg-primary-100 text-primary-700',
  website: 'bg-secondary-100 text-secondary-700',
  revision: 'bg-accent-100 text-accent-700',
  video: 'bg-secondary-100 text-secondary-800',
};

export default function Resources() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileLike | null>(null);
  const [subjects, setSubjects] = useState<SubjectRow[]>([]);
  const [userSubjects, setUserSubjects] = useState<UserSubjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedKind, setSelectedKind] = useState<'all' | ResourceKind>('all');
  const [mineOnly, setMineOnly] = useState(false);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const subjectsRes = await supabase.from('subjects').select('*').order('sort_order');
      if (subjectsRes.error) throw subjectsRes.error;
      setSubjects((subjectsRes.data as SubjectRow[]) ?? []);

      if (user) {
        const [profRes, usRes] = await Promise.all([
          supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
          supabase.from('user_subjects').select('*').eq('user_id', user.id),
        ]);
        if (profRes.error) throw profRes.error;
        if (usRes.error) throw usRes.error;
        setProfile(profRes.data as ProfileLike);
        const rows = (usRes.data as UserSubjectRow[]) ?? [];
        setUserSubjects(rows);
        if (rows.length > 0) setMineOnly(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load resources.');
    } finally {
      setLoading(false);
    }
  }

  const subjectNameByCode = useMemo(() => {
    const map: Record<string, string> = { all: 'All subjects' };
    subjects.forEach((s) => {
      map[s.code] = s.name;
    });
    return map;
  }, [subjects]);

  const enrolled = useMemo(
    () => getEnrolledSubjects(profile, subjects, userSubjects),
    [profile, subjects, userSubjects]
  );

  const mineCodes = useMemo(() => new Set(enrolled.map((s) => s.code)), [enrolled]);

  const subjectOptions = useMemo(() => {
    const codesWithResources = new Set(RESOURCES.map((r) => r.subjectCode));
    return subjects.filter((s) => codesWithResources.has(s.code));
  }, [subjects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RESOURCES.filter((resource) => {
      if (selectedKind !== 'all' && resource.kind !== selectedKind) return false;

      if (selectedSubject !== 'all') {
        if (resource.subjectCode !== selectedSubject && resource.subjectCode !== 'all') {
          return false;
        }
      } else if (mineOnly && mineCodes.size > 0) {
        if (resource.subjectCode !== 'all' && !mineCodes.has(resource.subjectCode)) return false;
      }

      if (!q) return true;
      return (
        resource.title.toLowerCase().includes(q) ||
        resource.description.toLowerCase().includes(q) ||
        (subjectNameByCode[resource.subjectCode] ?? '').toLowerCase().includes(q)
      );
    });
  }, [search, selectedKind, selectedSubject, mineOnly, mineCodes, subjectNameByCode]);

  const kinds: { key: 'all' | ResourceKind; label: string; icon: string }[] = [
    { key: 'all', label: 'Everything', icon: 'ri-apps-line' },
    { key: 'book', label: 'Books', icon: 'ri-book-3-line' },
    { key: 'revision', label: 'Revision notes', icon: 'ri-file-text-line' },
    { key: 'website', label: 'Websites', icon: 'ri-global-line' },
    { key: 'video', label: 'Videos', icon: 'ri-play-circle-line' },
  ];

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
              Resource library
            </span>
            <h1 className="mt-4 font-heading text-3xl md:text-4xl font-extrabold max-w-2xl">
              Hand-picked books, notes and sites for your subjects
            </h1>
            <p className="mt-3 text-white/80 max-w-2xl text-sm md:text-base">
              No random links. Every resource here is matched to an IGCSE or A Level syllabus — open
              one, and get studying.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80">
              <span>
                <i className="ri-stack-line mr-1.5"></i>
                {RESOURCES.length} curated resources
              </span>
              <span>
                <i className="ri-graduation-cap-line mr-1.5"></i>
                {enrolled.length > 0
                  ? `${enrolled.length} of your subjects covered`
                  : 'All 20 subjects covered'}
              </span>
              <span>
                <i className="ri-shield-check-line mr-1.5"></i>
                Official & trusted sources
              </span>
            </div>
          </div>
        </section>

        {error && (
          <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3 flex items-center justify-between">
            <span>{error}</span>
            <button onClick={loadData} className="font-semibold underline whitespace-nowrap ml-3">
              Retry
            </button>
          </div>
        )}

        {/* Filters */}
        <section className="mt-6 rounded-xl border border-background-200 bg-white p-4 md:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="relative flex-1 min-w-0">
              <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-foreground-400"></i>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search resources, subjects or topics..."
                className="w-full box-border pl-11 pr-4 py-3 rounded-full bg-background-50 border border-background-200 text-sm text-foreground-800 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400"
              />
            </div>

            {enrolled.length > 0 && (
              <button
                type="button"
                onClick={() => setMineOnly((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors whitespace-nowrap ${
                  mineOnly
                    ? 'bg-primary-500 border-primary-500 text-white'
                    : 'border-background-300 text-foreground-700 hover:border-primary-400'
                }`}
              >
                <i className={mineOnly ? 'ri-checkbox-circle-fill' : 'ri-checkbox-circle-line'}></i>
                My subjects
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSubject('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedSubject === 'all'
                  ? 'bg-foreground-950 text-background-50'
                  : 'bg-background-100 text-foreground-600 hover:bg-background-200'
              }`}
            >
              All subjects
            </button>
            {subjectOptions.map((s) => {
              const isMine = mineCodes.has(s.code);
              const active = selectedSubject === s.code;
              return (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setSelectedSubject(s.code)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-primary-500 text-white'
                      : isMine
                        ? 'bg-primary-50 text-primary-800 border border-primary-200 hover:bg-primary-100'
                        : 'bg-background-100 text-foreground-600 hover:bg-background-200'
                  }`}
                >
                  {s.name}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-background-100 pt-3">
            {kinds.map((k) => (
              <button
                key={k.key}
                type="button"
                onClick={() => setSelectedKind(k.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedKind === k.key
                    ? 'bg-accent-100 text-accent-900'
                    : 'text-foreground-500 hover:bg-background-100'
                }`}
              >
                <i className={k.icon}></i>
                {k.label}
              </button>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl font-bold text-foreground-950">
              {search ? 'Search results' : 'Recommended for you'}
            </h2>
            <span className="text-sm text-foreground-500">
              {filtered.length} {filtered.length === 1 ? 'resource' : 'resources'}
            </span>
          </div>

          {loading ? (
            <div className="rounded-lg border border-background-200 bg-white p-10 text-center">
              <i className="ri-loader-4-line text-2xl text-primary-500 animate-spin"></i>
              <p className="mt-2 text-sm text-foreground-500">Loading the library...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-background-300 bg-background-50 p-10 text-center">
              <i className="ri-book-open-line text-3xl text-foreground-400"></i>
              <p className="mt-3 text-sm text-foreground-600">
                Nothing matches that filter yet. Try clearing the search or choosing another subject.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-background-200 bg-white p-5 flex flex-col hover:-translate-y-1 hover:border-primary-300 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`w-11 h-11 rounded-lg flex items-center justify-center ${KIND_TONES[resource.kind]}`}
                    >
                      <i className={`${RESOURCE_KIND_ICONS[resource.kind]} text-lg`}></i>
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap ${
                        resource.free
                          ? 'bg-primary-50 text-primary-700'
                          : 'bg-accent-50 text-accent-700'
                      }`}
                    >
                      {resource.free ? 'Free' : 'Book'}
                    </span>
                  </div>

                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-foreground-400">
                    {RESOURCE_KIND_LABELS[resource.kind]} ·{' '}
                    {subjectNameByCode[resource.subjectCode] ?? 'All subjects'}
                  </p>
                  <h3 className="mt-1 font-heading font-semibold text-foreground-950 group-hover:text-primary-800 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="mt-2 text-sm text-foreground-600 leading-relaxed flex-1">
                    {resource.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-700">
                    Open resource
                    <i className="ri-external-link-line group-hover:translate-x-0.5 transition-transform"></i>
                  </span>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Study tips */}
        <section className="mt-10 rounded-xl border border-background-200 bg-white p-6 md:p-8">
          <h2 className="font-heading text-xl font-bold text-foreground-950">
            How to actually use these
          </h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: 'ri-book-read-line',
                title: 'Read, then quiz',
                text: 'Spend 15 minutes on notes, then immediately test yourself. Retrieval beats re-reading every time.',
              },
              {
                icon: 'ri-file-text-line',
                title: 'Papers under timing',
                text: 'Do past papers with a real clock. Mark with the official scheme and log every lost mark.',
              },
              {
                icon: 'ri-repeat-line',
                title: 'Little and often',
                text: 'A short session every day beats a four-hour weekend cram. Your calendar and flashcards handle the rhythm.',
              },
            ].map((tip) => (
              <div key={tip.title} className="rounded-lg bg-background-50 border border-background-100 p-5">
                <span className="w-10 h-10 rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
                  <i className={`${tip.icon} text-lg`}></i>
                </span>
                <h3 className="mt-3 font-heading font-semibold text-foreground-950">{tip.title}</h3>
                <p className="mt-1.5 text-sm text-foreground-600 leading-relaxed">{tip.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              to="/calendar"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              <i className="ri-calendar-check-line"></i>
              See what to study today
            </Link>
            <Link
              to="/practice"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
            >
              <i className="ri-question-answer-line"></i>
              Test yourself
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}