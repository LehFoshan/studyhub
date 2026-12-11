import type { Question } from '../questions';
import type { Lesson } from '../lessons';
import type { ExamQuestion } from '../examQuestions';
import type { ScienceUnit } from '../science/types';
import { buildChapterQuestions, buildUnitQuestions } from '../science/drills';
import { dtUnits } from '../dt';
import { economicsUnits } from '../economics';
import { computerScienceUnits } from '../computerScience';
import { englishLanguageUnits } from '../englishLanguage';
import { englishLiteratureUnits } from '../englishLiterature';

export const appliedUnits: Record<string, ScienceUnit[]> = {
  dt: dtUnits,
  economics: economicsUnits,
  cs: computerScienceUnits,
  english: englishLanguageUnits,
  eng_lit: englishLiteratureUnits,
};

// Flat question list per subject, grouped by unit so topic order matches the
// chapter order used for subtopics.
export function appliedQuestionBank(code: string): Question[] {
  const units = appliedUnits[code];
  if (!units) return [];
  return buildUnitQuestions(units).flatMap(({ unit, questions }) =>
    questions.map((q) => ({ ...q, topic: unit.title }))
  );
}

export type AppliedSubtopicDef = {
  title: string;
  questions: number[];
  notes: string[];
};

export function appliedSubtopics(code: string): Record<string, AppliedSubtopicDef[]> {
  const units = appliedUnits[code];
  if (!units) return {};
  return units.reduce((acc, unit) => {
    let offset = 0;
    acc[unit.title] = unit.chapters.map((chapter) => {
      const qs = buildChapterQuestions(unit.chapters, chapter);
      const def: AppliedSubtopicDef = {
        title: `Ch ${chapter.number}: ${chapter.title}`,
        questions: qs.map((_, i) => offset + i),
        notes: chapter.notes,
      };
      offset += qs.length;
      return def;
    });
    return acc;
  }, {} as Record<string, AppliedSubtopicDef[]>);
}

const lessonMeta: Record<string, { title: string; intro: string }> = {
  dt: {
    title: 'Design & Technology',
    intro:
      'Design & Technology is organised into four units: materials and their properties, design and communication, manufacturing and production, then sustainability and evaluation. Every chapter carries its own notes, a full 15-question quiz and a worked exam question.',
  },
  economics: {
    title: 'Economics',
    intro:
      'Economics is organised into four units: the basic economic problem, markets and prices, market failure and government, then the wider economy. Each chapter has focused notes, a 15-question quiz and an exam-style question with a mark scheme.',
  },
  cs: {
    title: 'Computer Science',
    intro:
      'Computer Science is organised into four units: data representation, hardware and networks, programming and algorithms, then cyber security and ethics. Every chapter has its own notes, a full 15-question quiz and an exam-style question.',
  },
  english: {
    title: 'English Language',
    intro:
      'English Language is organised into four units: reading and comprehension, analytical and directed writing, descriptive and narrative writing, then grammar, punctuation and accuracy. Every chapter has its own notes, a full 15-question quiz and a worked exam question.',
  },
  eng_lit: {
    title: 'English Literature',
    intro:
      'English Literature is organised into four units: reading poetry, prose and the novel, drama and Shakespeare, then writing about literature. Each chapter has focused notes, a 15-question quiz and an exam-style question with a mark scheme.',
  },
};

export function appliedLesson(code: string): Lesson | undefined {
  const units = appliedUnits[code];
  const meta = lessonMeta[code];
  if (!units || !meta) return undefined;
  return {
    code,
    title: meta.title,
    intro: meta.intro,
    sections: units.map((unit) => ({
      heading: unit.title,
      points: [unit.overview, ...unit.chapters.slice(0, 2).map((c) => `${c.title}: ${c.notes[0]}`)],
    })),
  };
}

const exams: Record<string, Record<string, ExamQuestion>> = {
  dt: {
    'Materials and Their Properties': {
      question:
        'A manufacturer is choosing a material for a garden chair that will stay outdoors all year. Compare a hardwood, aluminium and a thermoplastic, and recommend one material with reasons.',
      marks: 6,
      scheme: [
        'Hardwood is strong and can be treated, but needs maintenance and can rot.',
        'Aluminium is light, rust-resistant and needs no painting, but is a good heat conductor.',
        'Thermoplastic can be moulded cheaply but may become brittle in sunlight.',
        'States a clear recommendation for outdoor use.',
        'Links the recommendation to weather resistance and strength.',
        'Considers cost and maintenance as well as properties.',
      ],
    },
    'Design and Communication': {
      question:
        'A client wants a reusable drinks bottle for school children. (a) Write two measurable specification points. (b) Explain one piece of primary research you would carry out.',
      marks: 5,
      scheme: [
        'First specification point is measurable, such as capacity of at least 500 ml.',
        'Second specification point is measurable, such as costing under \u00a310 to produce.',
        'Identifies a suitable primary research method, such as a questionnaire or interview.',
        'Explains what data would be collected from children.',
        'Explains how the data would influence the design.',
      ],
    },
    'Manufacturing and Production': {
      question:
        'A company expects to sell 250,000 identical bottle lids per year. (a) Recommend a production method. (b) Justify your choice using cost and quality. (c) State one quality check you would use.',
      marks: 6,
      scheme: [
        'Recommends mass production, such as injection moulding.',
        'Explains that high volume spreads the tooling cost, lowering unit cost.',
        'Explains that a mould gives identical, repeatable parts.',
        'States that automation reduces labour cost per unit.',
        'Names a suitable quality check, such as a go/no-go gauge.',
        'Explains that the gauge checks each lid is within tolerance.',
      ],
    },
    'Sustainability and Evaluation': {
      question:
        'A phone case is made from a single thermoplastic. (a) Describe two ways its environmental impact could be reduced. (b) Explain how you would evaluate whether the redesigned case meets its specification.',
      marks: 6,
      scheme: [
        'Use a recycled or biodegradable polymer.',
        'Design for disassembly so materials can be recovered.',
        'Reduce material thickness without weakening the case.',
        'Evaluation tests each specification point against evidence.',
        'Uses prototype testing and user feedback.',
        'Suggests a specific improvement based on the results.',
      ],
    },
  },
  economics: {
    'The Basic Economic Problem': {
      question:
        'A government has a fixed budget and must choose between building a new hospital or a new road. (a) Explain the opportunity cost of building the hospital. (b) Explain how the production possibility frontier illustrates this choice.',
      marks: 5,
      scheme: [
        'Defines opportunity cost as the next best alternative forgone.',
        'States the road is forgone if the hospital is built.',
        'Explains the PPF shows maximum combinations of two outputs.',
        'A movement along the curve shows the trade-off between them.',
        'Points inside the curve show unemployed resources.',
      ],
    },
    'Markets and Prices': {
      question:
        'The price of coffee beans rises sharply. Using demand and supply, explain the likely effect on the market for coffee. Refer to equilibrium in your answer.',
      marks: 6,
      scheme: [
        'Higher bean prices raise the cost of production.',
        'Supply of coffee shifts to the left.',
        'Quantity supplied falls at each price.',
        'Equilibrium price rises.',
        'Equilibrium quantity falls.',
        'Chain of reasoning is clear and uses correct terminology.',
      ],
    },
    'Market Failure and Government': {
      question:
        'A government wants to reduce sugar consumption. (a) Explain why high sugar consumption may be a case of market failure. (b) Discuss one policy the government could use and one drawback of it.',
      marks: 6,
      scheme: [
        'Identifies sugar as a demerit good whose harms are underestimated.',
        'Explains the negative externality of higher healthcare costs.',
        'Proposes a specific policy, such as a sugar tax.',
        'Explains the tax raises price and reduces quantity demanded.',
        'Drawback: it may be regressive, hitting low-income households hardest.',
        'Reaches a balanced judgement.',
      ],
    },
    'The Wider Economy': {
      question:
        'A country reports rising GDP but falling living standards for many citizens. (a) Explain how this is possible. (b) Discuss one policy that could improve living standards.',
      marks: 6,
      scheme: [
        'GDP measures total output, not its distribution.',
        'Population growth may mean GDP per capita is unchanged or lower.',
        'Inflation may erode real incomes.',
        'Growth may bring pollution or congestion that reduces welfare.',
        'Proposes a policy, such as progressive taxation and spending on services.',
        'Explains how the policy redistributes income.',
      ],
    },
  },
  cs: {
    'Data Representation': {
      question:
        'An image is 800 pixels wide and 600 pixels high and uses a colour depth of 4 bits. (a) Calculate the file size in bytes. (b) Explain the effect of increasing the colour depth to 8 bits.',
      marks: 6,
      scheme: [
        'Total pixels = 800 \u00d7 600 = 480,000.',
        'Bits = 480,000 \u00d7 4 = 1,920,000 bits.',
        'Bytes = 1,920,000 \u00f7 8 = 240,000 bytes.',
        'At 8 bits each pixel uses twice as many bits.',
        'The file size doubles to 480,000 bytes.',
        'The image can store more distinct colours, improving quality.',
      ],
    },
    'Hardware and Networks': {
      question:
        'Explain how the CPU uses the fetch\u2013decode\u2013execute cycle to run a program, and state one factor that affects its performance.',
      marks: 5,
      scheme: [
        'Fetch: the instruction is retrieved from memory using the program counter.',
        'Decode: the control unit interprets the instruction.',
        'Execute: the instruction is carried out by the ALU or control unit.',
        'The program counter is incremented and the cycle repeats.',
        'Names a performance factor such as clock speed, cache size or core count.',
      ],
    },
    'Programming and Algorithms': {
      question:
        'A school stores 2,000 pupil names in an unsorted list and needs to search for one pupil. (a) Name the most suitable search. (b) Explain why a binary search would first require a change to the data.',
      marks: 5,
      scheme: [
        'Recommends a linear search for unsorted data.',
        'Explains it checks each item in turn until a match is found.',
        'States a binary search only works on sorted data.',
        'Explains the data would need to be sorted first.',
        'Notes sorting adds time but makes repeated searches much faster.',
      ],
    },
    'Cyber Security and Ethics': {
      question:
        'A company stores customer personal data on a network. (a) Describe two threats to this data. (b) Describe one defence for each.',
      marks: 6,
      scheme: [
        'Threat: phishing emails trick staff into giving credentials.',
        'Defence: staff training and email filtering.',
        'Threat: malware such as ransomware encrypts files.',
        'Defence: anti-malware software kept up to date.',
        'Threat: brute force attacks guess weak passwords.',
        'Defence: strong password policy with two-factor authentication.',
      ],
    },
  },
  english: {
    'Reading and Comprehension': {
      question:
        'A passage describes a child waiting alone at a bus stop as the light fades. (a) Explain what the writer suggests about the child\u2019s feelings. (b) Analyse two language choices that create this impression.',
      marks: 6,
      scheme: [
        'Infers fear or unease from clues such as the darkening setting.',
        'Supports the inference with a short quotation.',
        'Names a technique, such as personification of the fading light.',
        'Explains the effect of the technique on the reader.',
        'Selects a second technique, such as a short sentence or an emotive verb.',
        'Keeps all points anchored in the text rather than guessing.',
      ],
    },
    'Analytical and Directed Writing': {
      question:
        'Your school wants to ban single-use plastic bottles. Write a speech for a school assembly persuading students to support the ban. Aim for around 250 words.',
      marks: 6,
      scheme: [
        'Uses speech conventions: greeting, direct address, sign-off.',
        'States a clear position in favour of the ban.',
        'Develops at least two reasons supported by evidence.',
        'Uses persuasive devices such as the rule of three or rhetorical questions.',
        'Acknowledges and answers a counter-argument.',
        'Accurate spelling, punctuation and grammar throughout.',
      ],
    },
    'Descriptive and Narrative Writing': {
      question:
        'Write a description of a busy market at midday, or a short story that begins with the sound of a closing door. (a) Explain how you create atmosphere. (b) Identify one technique you used for pace.',
      marks: 6,
      scheme: [
        'Uses sensory detail across more than one sense.',
        'Shows feeling through action rather than naming it.',
        'Names a technique used to build atmosphere, such as pathetic fallacy.',
        'Explains the effect of that choice on the reader.',
        'Names a technique used to control pace, such as sentence length.',
        'Writing is coherent, accurate and well structured.',
      ],
    },
    'Grammar, Punctuation and Accuracy': {
      question:
        'Correct the following passage, explaining each change: "The team of players were late because they had forget there books, however the match still went ahead."',
      marks: 5,
      scheme: [
        'Corrects subject-verb agreement: "was" for the singular team.',
        'Corrects the participle: "forgotten" rather than "forget".',
        'Corrects the homophone: "their books".',
        'Replaces the comma splice with a semicolon or full stop before "however".',
        'Explains each correction clearly using the correct grammar terms.',
      ],
    },
  },
  eng_lit: {
    'Reading Poetry': {
      question:
        'Analyse how a poet uses form, imagery and sound to present a sense of loss in a poem you have studied.',
      marks: 6,
      scheme: [
        'Names the poem and poet accurately.',
        'Identifies a structural choice, such as a turning stanza or caesura.',
        'Explains the effect of that structure on the reader.',
        'Analyses imagery and explains what it suggests about loss.',
        'Comments on a sound device and its effect.',
        'Uses embedded quotations and subject terminology precisely.',
      ],
    },
    'Prose and the Novel': {
      question:
        'How does the writer use narrative voice and setting to shape the reader\u2019s response to a central character?',
      marks: 6,
      scheme: [
        'Names the text and identifies the narrative perspective.',
        'Explains how the voice positions the reader towards the character.',
        'Selects a moment where setting reflects the character\u2019s state.',
        'Analyses language in that moment with a quotation.',
        'Considers how the two effects work together.',
        'Sustains a clear argument throughout.',
      ],
    },
    'Drama and Shakespeare': {
      question:
        'Explain how Shakespeare creates tension in a key scene, referring to stagecraft, verse and the audience\u2019s knowledge.',
      marks: 6,
      scheme: [
        'Names the play and the scene.',
        'Refers to stagecraft, such as staging, props or movement.',
        'Analyses the shift between verse and prose.',
        'Identifies dramatic irony and its effect on the audience.',
        'Explains how tension is built towards the climax.',
        'Refers to the audience rather than the reader.',
      ],
    },
    'Writing about Literature': {
      question:
        'A student writes: "The writer uses a metaphor to show sadness." Explain how this comment could be developed into a full analytical paragraph.',
      marks: 5,
      scheme: [
        'State a specific thesis about what the metaphor suggests.',
        'Embed a short quotation of the metaphor in your own sentence.',
        'Zoom in on one word and explore its connotations.',
        'Explain the effect on the reader.',
        'Link the point back to the overall argument.',
      ],
    },
  },
};

export function appliedExams(code: string): ExamQuestion[] {
  const units = appliedUnits[code] ?? [];
  return units.map((unit) => exams[code]?.[unit.title]).filter(Boolean) as ExamQuestion[];
}