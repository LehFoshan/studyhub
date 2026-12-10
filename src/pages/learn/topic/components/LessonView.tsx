import { useMemo } from 'react';
import type { Question } from '@/data/questions';
import { getDeepLesson, type LessonBlock } from '@/data/deepLessons';
import type { StudyGuide } from '@/data/guides';

type Props = {
  code: string;
  topicTitle: string;
  subtopicTitle: string | null;
  notes: string[];
  focusQuestions: Question[];
  guide?: StudyGuide;
};

function normalise(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3);
}

function matchingGuideSection(guide: StudyGuide | undefined, topicTitle: string) {
  if (!guide) return undefined;
  const target = new Set(normalise(topicTitle));
  let best: { heading: string; body: string[]; score: number } | undefined;
  guide.sections.forEach((section) => {
    const words = normalise(`${section.heading} ${section.body.join(' ')}`);
    const score = words.reduce((n, w) => (target.has(w) ? n + 1 : n), 0);
    if (!best || score > best.score) best = { ...section, score };
  });
  return best;
}

function buildFallbackBlocks(
  topicTitle: string,
  subtopicTitle: string | null,
  notes: string[],
  guide: StudyGuide | undefined
): LessonBlock[] {
  const title = subtopicTitle ?? topicTitle;
  const section = matchingGuideSection(guide, topicTitle);

  if (section && section.body.length > 0) {
    return section.body.map((paragraph) => ({
      subtopic: title,
      concept: paragraph,
      steps: [],
      example: '',
      mistake: '',
    }));
  }

  return notes.map((note) => ({
    subtopic: title,
    concept: note,
    steps: [],
    example: '',
    mistake: '',
  }));
}

export default function LessonView({
  code,
  topicTitle,
  subtopicTitle,
  notes,
  focusQuestions,
  guide,
}: Props) {
  const deep = useMemo(() => getDeepLesson(code, topicTitle), [code, topicTitle]);

  const blocks = useMemo<LessonBlock[]>(() => {
    if (deep) {
      if (!subtopicTitle) return deep.blocks;
      const active = deep.blocks.filter((b) => b.subtopic === subtopicTitle);
      if (active.length > 0) {
        const rest = deep.blocks.filter((b) => b.subtopic !== subtopicTitle);
        return [...active, ...rest];
      }
      // This subtopic has its own notes but no hand-written teaching block yet,
      // so teach it from its notes and keep the strand's own blocks underneath.
      const fromNotes = buildFallbackBlocks(topicTitle, subtopicTitle, notes, guide);
      return [...fromNotes, ...deep.blocks.slice(0, 3)];
    }
    return buildFallbackBlocks(topicTitle, subtopicTitle, notes, guide);
  }, [deep, subtopicTitle, topicTitle, notes, guide]);

  const objectives = useMemo<string[]>(() => {
    if (deep) {
      if (!subtopicTitle) return deep.objectives;
      const active = blocks.find((b) => b.subtopic === subtopicTitle);
      return active ? [active.concept, ...deep.objectives.slice(0, 2)] : deep.objectives;
    }
    return notes.slice(0, 3);
  }, [deep, subtopicTitle, blocks, notes]);

  const examTips = useMemo(() => (deep ? [deep.examTip] : guide?.examTips ?? []), [deep, guide]);

  const checklist = focusQuestions.slice(0, 6);

  return (
    <div className="mt-6">
      {objectives.length > 0 && (
        <section className="rounded-xl border border-secondary-200 bg-secondary-50 p-5">
          <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wide text-secondary-900">
            <i className="ri-flag-line"></i>
            By the end of this lesson you can
          </h3>
          <ul className="mt-3 space-y-2">
            {objectives.map((obj, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-secondary-900/90 leading-relaxed"
              >
                <i className="ri-check-line text-secondary-600 mt-0.5 shrink-0"></i>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-4 space-y-4">
        {blocks.map((block, i) => {
          const isFocus = Boolean(subtopicTitle) && block.subtopic === subtopicTitle;
          return (
            <section
              key={`${block.subtopic}-${i}`}
              className={`rounded-xl border p-5 md:p-6 ${
                isFocus ? 'border-primary-300 bg-primary-50/50' : 'border-background-200 bg-white'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isFocus ? 'bg-primary-500 text-white' : 'bg-background-100 text-foreground-600'
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950">
                  {block.subtopic}
                </h3>
                {isFocus && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-500 px-2 py-0.5 text-[11px] font-bold text-white whitespace-nowrap">
                    <i className="ri-focus-3-line"></i>
                    This subtopic
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm text-foreground-700 leading-relaxed">{block.concept}</p>

              {block.steps.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-foreground-500">
                    Method
                  </p>
                  <ol className="mt-2 space-y-1.5">
                    {block.steps.map((step, si) => (
                      <li
                        key={si}
                        className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed"
                      >
                        <span className="mt-0.5 text-xs font-bold text-primary-600 w-4 shrink-0">
                          {si + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {block.example && (
                <div className="mt-4 rounded-lg border border-background-200 bg-background-50 p-3.5">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-foreground-500">
                    <i className="ri-draft-line"></i>
                    Worked example
                  </p>
                  <p className="mt-1.5 text-sm text-foreground-800 leading-relaxed">
                    {block.example}
                  </p>
                </div>
              )}

              {block.mistake && (
                <div className="mt-3 flex items-start gap-2 rounded-lg border border-accent-200 bg-accent-50 px-3.5 py-2.5">
                  <i className="ri-error-warning-line text-accent-600 mt-0.5 shrink-0"></i>
                  <p className="text-sm text-accent-900 leading-relaxed">
                    <span className="font-semibold">Common mistake: </span>
                    {block.mistake}
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {checklist.length > 0 && (
        <section className="mt-5 rounded-xl border border-background-200 bg-white p-5">
          <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wide text-foreground-600">
            <i className="ri-question-line"></i>
            What the quiz will ask you
          </h3>
          <ul className="mt-3 space-y-2">
            {checklist.map((question, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed"
              >
                <i className="ri-arrow-right-s-line text-primary-500 mt-0.5 shrink-0"></i>
                <span>{question.q}</span>
              </li>
            ))}
          </ul>
          {focusQuestions.length > checklist.length && (
            <p className="mt-2 text-xs text-foreground-500">
              Plus {focusQuestions.length - checklist.length} more in this subtopic.
            </p>
          )}
          <p className="mt-3 text-xs text-foreground-500 leading-relaxed">
            If you can answer these confidently, the quiz is already half done. Read the method
            above before you try.
          </p>
        </section>
      )}

      {examTips.length > 0 && (
        <section className="mt-5 rounded-xl bg-foreground-950 text-background-50 p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
            <i className="ri-lightbulb-flash-line text-accent-400"></i>
            Examiner tips
          </h3>
          <ul className="mt-3 space-y-2">
            {examTips.slice(0, 3).map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-background-50/85 leading-relaxed"
              >
                <span className="text-xs font-bold text-accent-400 mt-0.5 shrink-0">{i + 1}</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}