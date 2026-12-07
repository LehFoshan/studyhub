import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getCurriculumMap, type Flashcard } from '@/data/curriculum';
import {
  GRADE_LABELS,
  describeInterval,
  isDue,
  scheduleNext,
  type Grade,
  type ReviewCard,
} from '@/lib/spacedRepetition';

type Subject = { code: string; name: string };

export default function Flashcards() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [reviews, setReviews] = useState<Record<string, ReviewCard>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [queue, setQueue] = useState<Flashcard[]>([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);

  const curriculum = getCurriculumMap();
  const selected = params.get('subject') ?? 'all';

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      navigate('/auth');
      return;
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading]);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [subjRes, revRes] = await Promise.all([
        supabase.from('subjects').select('code, name').order('sort_order'),
        supabase.from('flashcard_reviews').select('*').eq('user_id', user!.id),
      ]);
      if (subjRes.error) throw subjRes.error;
      if (revRes.error) throw revRes.error;
      setSubjects((subjRes.data as Subject[]) ?? []);
      const map: Record<string, ReviewCard> = {};
      (revRes.data as (ReviewCard & { card_key: string })[] | null)?.forEach((r) => {
        map[r.card_key] = r;
      });
      setReviews(map);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load your flashcards.');
    } finally {
      setLoading(false);
    }
  }

  const deck = useMemo(() => {
    const codes = selected === 'all' ? Object.keys(curriculum) : [selected];
    const cards: Flashcard[] = [];
    codes.forEach((c) => {
      curriculum[c]?.topics.forEach((t) => cards.push(...t.flashcards));
    });
    return cards;
  }, [curriculum, selected]);

  const dueCards = useMemo(
    () => deck.filter((c) => isDue(reviews[c.key] ?? null)),
    [deck, reviews]
  );

  const masteredCount = useMemo(
    () => deck.filter((c) => (reviews[c.key]?.reps ?? 0) >= 2).length,
    [deck, reviews]
  );

  function startSession(cards: Flashcard[]) {
    setQueue(cards);
    setPos(0);
    setFlipped(false);
    setSessionActive(true);
  }

  async function grade(g: Grade) {
    const card = queue[pos];
    if (!card) return;
    const prev = reviews[card.key] ?? null;
    const next = scheduleNext(prev, g);

    setReviews((r) => ({ ...r, [card.key]: next }));

    try {
      await supabase.from('flashcard_reviews').upsert(
        {
          user_id: user!.id,
          card_key: card.key,
          subject_code: card.key.split(':')[0],
          ease: next.ease,
          interval_days: next.interval_days,
          reps: next.reps,
          lapses: next.lapses,
          due_at: next.due_at,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,card_key' }
      );
    } catch {
      // non-critical; keep optimistic state
    }

    // "Again" cards go back to the end of the queue so they resurface this session.
    if (g === 0) {
      setQueue((q) => [...q, card]);
    }

    setFlipped(false);
    setPos((p) => p + 1);
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="text-center">
          <i className="ri-loader-4-line text-3xl text-primary-500 animate-spin"></i>
          <p className="mt-3 text-sm text-foreground-500">Loading your flashcards...</p>
        </div>
      </div>
    );
  }

  const total = deck.length;
  const done = Math.min(pos, total);
  const currentCard = queue[pos];
  const sessionComplete = sessionActive && !currentCard;

  // Subject picker shown when not in an active session.
  if (!sessionActive) {
    const selectedName =
      selected === 'all'
        ? 'All subjects'
        : subjects.find((s) => s.code === selected)?.name ?? 'All subjects';

    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-100 text-secondary-800 text-sm font-medium">
              <i className="ri-stack-line"></i>
              Active recall & spaced repetition
            </span>
            <h1 className="mt-5 font-heading text-3xl md:text-4xl font-extrabold text-foreground-950">
              Flashcards
            </h1>
            <p className="mt-3 text-foreground-600">
              Cards you find hard come back sooner; cards you know fade into the distance. Review a little
              every day to lock it into long-term memory.
            </p>
          </div>

          {error && (
            <div className="mt-6 rounded-md bg-accent-100 border border-accent-300 text-accent-900 text-sm px-4 py-3 flex items-center justify-between">
              <span>{error}</span>
              <button onClick={loadData} className="font-semibold underline whitespace-nowrap ml-3">
                Retry
              </button>
            </div>
          )}

          {/* Deck selector */}
          <section className="mt-8 rounded-lg border border-background-200 bg-white p-6">
            <h2 className="font-heading font-semibold text-foreground-950">Choose a deck</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => setParams({ subject: 'all' })}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selected === 'all'
                    ? 'bg-primary-500 text-white'
                    : 'bg-background-100 text-foreground-700 hover:bg-background-200'
                }`}
              >
                All subjects
              </button>
              {subjects.map((s) => (
                <button
                  key={s.code}
                  onClick={() => setParams({ subject: s.code })}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selected === s.code
                      ? 'bg-primary-500 text-white'
                      : 'bg-background-100 text-foreground-700 hover:bg-background-200'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </section>

          {/* Deck summary */}
          <section className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg border border-background-200 bg-white p-5">
              <p className="font-heading text-2xl font-bold text-foreground-950">{total}</p>
              <p className="text-sm text-foreground-500">Cards in {selectedName}</p>
            </div>
            <div className="rounded-lg border border-background-200 bg-white p-5">
              <p className="font-heading text-2xl font-bold text-accent-600">{dueCards.length}</p>
              <p className="text-sm text-foreground-500">Due for review now</p>
            </div>
            <div className="rounded-lg border border-background-200 bg-white p-5">
              <p className="font-heading text-2xl font-bold text-primary-600">{masteredCount}</p>
              <p className="text-sm text-foreground-500">Cards you know well</p>
            </div>
          </section>

          <section className="mt-6 rounded-lg border border-background-200 bg-white p-6 md:p-8 text-center">
            {dueCards.length > 0 ? (
              <>
                <span className="w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center mx-auto">
                  <i className="ri-alarm-line text-2xl"></i>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  {dueCards.length} {dueCards.length === 1 ? 'card' : 'cards'} due today
                </h3>
                <p className="mt-1 text-sm text-foreground-600">
                  Review them now to keep your streak going.
                </p>
                <button
                  onClick={() => startSession(dueCards)}
                  className="mt-5 px-7 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
                >
                  Start review
                </button>
              </>
            ) : total === 0 ? (
              <>
                <i className="ri-inbox-line text-3xl text-foreground-400"></i>
                <p className="mt-3 text-sm text-foreground-600">
                  No flashcards in this deck yet — try another subject.
                </p>
              </>
            ) : (
              <>
                <span className="w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center mx-auto">
                  <i className="ri-checkbox-circle-line text-3xl"></i>
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground-950">
                  All caught up!
                </h3>
                <p className="mt-1 text-sm text-foreground-600">
                  Nothing is due right now. You can still study ahead.
                </p>
                <button
                  onClick={() => startSession(deck)}
                  className="mt-5 px-7 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 transition-colors whitespace-nowrap"
                >
                  Study all {total} cards anyway
                </button>
              </>
            )}
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  // Session complete
  if (sessionComplete) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 md:px-6 py-16 text-center">
          <span className="w-16 h-16 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center mx-auto">
            <i className="ri-trophy-line text-3xl"></i>
          </span>
          <h1 className="mt-5 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
            Review complete!
          </h1>
          <p className="mt-2 text-foreground-600">
            You reviewed {pos} {pos === 1 ? 'card' : 'cards'}. Come back tomorrow for your next set.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setSessionActive(false)}
              className="px-6 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Back to decks
            </button>
            <Link
              to="/progress"
              className="px-6 py-3 rounded-full border border-background-300 text-sm font-semibold text-foreground-700 hover:border-primary-400 whitespace-nowrap"
            >
              View my progress
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Active card
  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSessionActive(false)}
            className="inline-flex items-center gap-1 text-sm font-medium text-foreground-600 hover:text-primary-700"
          >
            <i className="ri-close-line"></i>End session
          </button>
          <span className="text-sm font-medium text-foreground-600">
            {done} / {total}
          </span>
        </div>
        <div className="mt-3 h-2 rounded-full bg-background-100 overflow-hidden">
          <div
            className="h-full bg-primary-500 transition-all"
            style={{ width: `${total ? (done / total) * 100 : 0}%` }}
          ></div>
        </div>

        {/* Card */}
        <button
          onClick={() => setFlipped((f) => !f)}
          className="mt-6 w-full min-h-[300px] rounded-2xl border border-background-200 bg-white p-8 flex flex-col items-center justify-center text-center transition-transform"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-foreground-400">
            {flipped ? 'Answer' : 'Question'}
          </span>
          <p className="mt-4 font-heading text-xl md:text-2xl font-semibold text-foreground-950 leading-snug">
            {flipped ? currentCard?.back : currentCard?.front}
          </p>
          {!flipped && (
            <span className="mt-6 inline-flex items-center gap-1 text-sm text-foreground-400">
              <i className="ri-refresh-line"></i>Tap to reveal
            </span>
          )}
        </button>

        {/* Grades */}
        {flipped ? (
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {GRADE_LABELS.map((g) => (
              <button
                key={g.grade}
                onClick={() => grade(g.grade)}
                className={`rounded-md border px-3 py-3 text-center transition-colors ${
                  g.grade === 0
                    ? 'border-accent-300 text-accent-800 hover:bg-accent-50'
                    : g.grade === 1
                      ? 'border-secondary-300 text-secondary-800 hover:bg-secondary-50'
                      : g.grade === 2
                        ? 'border-primary-300 text-primary-800 hover:bg-primary-50'
                        : 'border-background-300 text-foreground-700 hover:bg-background-100'
                }`}
              >
                <span className="block text-sm font-semibold">{g.label}</span>
                <span className="block text-xs text-foreground-400 mt-0.5">{g.hint}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-5 text-center">
            <button
              onClick={() => setFlipped(true)}
              className="px-7 py-3 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 transition-colors whitespace-nowrap"
            >
              Show answer
            </button>
          </div>
        )}

        {currentCard && (
          <p className="mt-4 text-center text-xs text-foreground-400">
            {reviews[currentCard.key]
              ? `Next review ${describeInterval(reviews[currentCard.key].interval_days)}`
              : 'New card'}
          </p>
        )}
      </main>
      <Footer />
    </div>
  );
}