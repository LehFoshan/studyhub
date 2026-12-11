import type { ScienceChapter, ScienceMcq, ScienceUnit } from './types';

// Turns each chapter's fact bank into definition-matching questions so every
// chapter carries a full 15-question quiz built only from its own content.
function rotate(options: string[], by: number): string[] {
  const shift = by % options.length;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

function distractors(pool: string[], avoid: string, seed: number, count = 3): string[] {
  const out: string[] = [];
  let i = seed;
  while (out.length < count && i < seed + pool.length * 2) {
    const candidate = pool[i % pool.length];
    if (candidate !== avoid && !out.includes(candidate)) out.push(candidate);
    i += 1;
  }
  return out;
}

export function buildChapterQuestions(
  chapters: ScienceChapter[],
  chapter: ScienceChapter
): ScienceMcq[] {
  const allFacts = chapters.flatMap((c) => c.facts);
  const definitions = allFacts.map((f) => f.definition);
  const terms = allFacts.map((f) => f.term);
  const out: ScienceMcq[] = [...chapter.mcqs];

  chapter.facts.forEach((fact, fi) => {
    const wrongDefs = distractors(definitions, fact.definition, fi + chapter.number);
    const wrongTerms = distractors(terms, fact.term, fi * 2 + chapter.number);

    const defOptions = rotate([fact.definition, ...wrongDefs], fi);
    out.push({
      q: `Which statement best describes ${fact.term}?`,
      options: defOptions,
      answer: defOptions.indexOf(fact.definition),
      explanation: `${fact.term}: ${fact.definition}`,
    });

    const termOptions = rotate([fact.term, ...wrongTerms], fi + 1);
    out.push({
      q: `Which term is defined as: ${fact.definition}?`,
      options: termOptions,
      answer: termOptions.indexOf(fact.term),
      explanation: `That description matches ${fact.term}.`,
    });
  });

  const seen = new Set<string>();
  const unique = out.filter((q) => {
    if (seen.has(q.q)) return false;
    seen.add(q.q);
    return true;
  });

  return unique.slice(0, 15);
}

export function buildUnitQuestions(
  units: ScienceUnit[]
): { unit: ScienceUnit; chapter: ScienceChapter; questions: ScienceMcq[] }[] {
  return units.flatMap((unit) =>
    unit.chapters.map((chapter) => ({
      unit,
      chapter,
      questions: buildChapterQuestions(unit.chapters, chapter),
    }))
  );
}