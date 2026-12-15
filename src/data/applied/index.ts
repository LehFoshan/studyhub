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
import { accountingUnits } from '../accounting';
import { geographyUnits } from '../geography';
import { historyUnits } from '../history';
import { artDesignUnits } from '../artDesign';
import { addMathUnits } from '../addMath';
import { furtherMathUnits } from '../furtherMath';
import { psychologyUnits } from '../psychology';
import { sociologyUnits } from '../sociology';
import { globalPerspectivesUnits } from '../globalPerspectives';

export const appliedUnits: Record<string, ScienceUnit[]> = {
  dt: dtUnits,
  economics: economicsUnits,
  cs: computerScienceUnits,
  english: englishLanguageUnits,
  eng_lit: englishLiteratureUnits,
  accounting: accountingUnits,
  geography: geographyUnits,
  history: historyUnits,
  art: artDesignUnits,
  add_math: addMathUnits,
  further_math: furtherMathUnits,
  psychology: psychologyUnits,
  sociology: sociologyUnits,
  global_perspectives: globalPerspectivesUnits,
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
  accounting: {
    title: 'Accounting',
    intro:
      'Accounting is organised into four units: the accounting equation and double entry, preparing financial statements, adjustments and control, then analysis and decision making. Every chapter has its own notes, a full 15-question quiz and a worked exam question.',
  },
  geography: {
    title: 'Geography',
    intro:
      'Geography is organised into four units: rivers, coasts and climate, tectonics and landscapes, population and settlement, then development and the environment. Every chapter has its own notes, a full 15-question quiz and a worked exam question.',
  },
  history: {
    title: 'History',
    intro:
      'History follows the Cambridge IGCSE 0470 structure: peacemaking and the League of Nations, the road to war and the Cold War, then the depth studies on Germany and Russia. Every chapter has its own notes, a full 15-question quiz and a worked exam question.',
  },
  art: {
    title: 'Art & Design',
    intro:
      'Art & Design follows the Cambridge IGCSE 0400 structure: recording and researching, exploring ideas and composition, the areas of study, then presenting and evaluating. Each chapter carries focused notes, a 15-question quiz and an exam-style question.',
  },
  add_math: {
    title: 'Additional Mathematics',
    intro:
      'Additional Mathematics covers the Cambridge IGCSE 0606 content: functions and quadratics, algebra and logarithms, geometry and trigonometry, then counting, series, vectors, differentiation and integration. Every chapter has its own notes and a full 15-question quiz.',
  },
  further_math: {
    title: 'Further Mathematics',
    intro:
      'Further Mathematics follows the Cambridge A Level 9231 papers: Further Pure 1, Further Pure 2, Further Mechanics, and Further Probability and Statistics. Every chapter has its own notes, a 15-question quiz and a worked exam question.',
  },
  psychology: {
    title: 'Psychology',
    intro:
      'Psychology follows the Cambridge A Level 9990 structure: approaches, issues and debates, research methods, clinical and health psychology, then organisational and consumer psychology. Each chapter carries focused notes and a full 15-question quiz.',
  },
  sociology: {
    title: 'Sociology',
    intro:
      'Sociology follows the Cambridge A Level 9699 papers: socialisation, identity and research methods, the family, education, then globalisation and development. Every chapter has its own notes and a full 15-question quiz.',
  },
  global_perspectives: {
    title: 'Global Perspectives',
    intro:
      'Global Perspectives follows the Cambridge IGCSE 0457 structure: research and critical thinking, the written paper, the individual report, then the team project and the global topics. Every chapter has its own notes and a full 15-question quiz.',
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
  accounting: {
    'The Accounting Equation and Double Entry': {
      question:
        'A business starts with $20,000 of cash. It then buys equipment for $6,000 cash and receives a $4,000 loan from the bank. (a) Show the accounting equation after the owner invests the cash. (b) Update the equation after both new transactions.',
      marks: 6,
      scheme: [
        'Opening position: Assets $20,000 = Liabilities $0 + Capital $20,000.',
        'Equipment purchase: assets unchanged (cash $14,000 + equipment $6,000).',
        'Records the purchase as debit equipment and credit cash.',
        'Loan: assets rise to $24,000 and liabilities rise to $4,000.',
        'Capital stays at $20,000.',
        'Confirms assets ($24,000) = liabilities + capital ($4,000 + $20,000).',
      ],
    },
    'Preparing Financial Statements': {
      question:
        'A trader has revenue of $80,000, opening inventory $6,000, purchases $45,000 and closing inventory $5,000. Expenses are $14,000. (a) Calculate the cost of sales. (b) Calculate gross profit. (c) Calculate profit for the year.',
      marks: 6,
      scheme: [
        'Cost of sales = opening inventory + purchases \u2212 closing inventory.',
        'Cost of sales = 6,000 + 45,000 \u2212 5,000 = $46,000.',
        'Gross profit = revenue \u2212 cost of sales.',
        'Gross profit = 80,000 \u2212 46,000 = $34,000.',
        'Profit for the year = gross profit \u2212 expenses.',
        'Profit for the year = 34,000 \u2212 14,000 = $20,000.',
      ],
    },
    'Adjustments and Control': {
      question:
        'A machine costs $30,000 and is expected to last 5 years with a residual value of $5,000. (a) Calculate the annual straight-line depreciation. (b) State the net book value after 2 years. (c) Explain one reason for charging depreciation.',
      marks: 5,
      scheme: [
        'Depreciable amount = 30,000 \u2212 5,000 = $25,000.',
        'Annual charge = 25,000 \u00f7 5 = $5,000.',
        'Accumulated depreciation after 2 years = $10,000.',
        'Net book value = 30,000 \u2212 10,000 = $20,000.',
        'Explains depreciation reflects wear, age or obsolescence and matches cost to periods benefiting from use.',
      ],
    },
    'Analysis and Decision Making': {
      question:
        'A business has current assets of $60,000 (including inventory of $20,000) and current liabilities of $30,000. (a) Calculate the current ratio. (b) Calculate the liquid ratio. (c) Comment on its liquidity.',
      marks: 6,
      scheme: [
        'Current ratio = current assets \u00f7 current liabilities = 60,000 \u00f7 30,000.',
        'Current ratio = 2:1.',
        'Liquid ratio uses current assets minus inventory = 40,000.',
        'Liquid ratio = 40,000 \u00f7 30,000 = 1.33:1.',
        'Both ratios above 1 indicate short-term debts can be covered.',
        'Comments that some liquidity depends on selling inventory.',
      ],
    },
  },
  geography: {
    'Rivers, Coasts and Climate': {
      question:
        'Explain how a waterfall and a gorge are formed along the course of a river. Use named processes in your answer.',
      marks: 6,
      scheme: [
        'Hard rock overlies softer rock in the upper course.',
        'Soft rock is eroded faster by hydraulic action and abrasion.',
        'A step or drop develops and the river plunges over it.',
        'The plunge pool deepens through erosion, undercutting the hard rock.',
        'Overhanging hard rock collapses and the waterfall retreats upstream.',
        'The retreat leaves a steep-sided gorge.',
      ],
    },
    'Tectonics and Landscapes': {
      question:
        'Explain why earthquakes occur at plate boundaries and describe two factors that affect the damage they cause.',
      marks: 6,
      scheme: [
        'Plates move past or into each other, building friction and pressure.',
        'Pressure is released suddenly as seismic waves, causing an earthquake.',
        'Names the focus and epicentre.',
        'Damage factor: population density and building quality.',
        'Damage factor: magnitude and depth of the focus.',
        'Clear link between physical process and impact.',
      ],
    },
    'Population and Settlement': {
      question:
        'Discuss the push and pull factors that encourage rural-to-urban migration in a named developing country, and one impact on the destination city.',
      marks: 6,
      scheme: [
        'Names a suitable developing country and city.',
        'Push factors such as lack of jobs and poor services in rural areas.',
        'Pull factors such as employment and healthcare in the city.',
        'Explains how these factors interact to cause migration.',
        'Names an impact such as pressure on housing or services.',
        'Balanced and specific reasoning.',
      ],
    },
    'Development and the Environment': {
      question:
        'Evaluate the view that renewable energy is the best way for a developing country to meet rising energy demand.',
      marks: 6,
      scheme: [
        'Case for renewables: lower emissions and long-term sustainability.',
        'Renewables reduce reliance on imported fossil fuels.',
        'Case against: high initial cost and reliability issues.',
        'Fossil fuels may be cheaper and quicker to install.',
        'Considers social and environmental impacts.',
        'Reaches a justified overall judgement.',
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
  history: {
    'Peacemaking and the League of Nations': {
      question:
        'How far was the Treaty of Versailles a fair settlement for Germany? Explain your answer.',
      marks: 6,
      scheme: [
        'Explains that Germany was blamed through Article 231 and forced to accept responsibility.',
        'Explains the military restrictions, loss of territory and loss of colonies.',
        'Explains the burden of reparations and its later economic effects.',
        'Argues the treaty was fair: Germany had caused severe damage and needed limiting.',
        'Argues it was unfair: the terms were dictated, not negotiated, and were harsh enough to create grievance.',
        'Reaches a justified overall judgement rather than listing terms.',
      ],
    },
    'The Road to War and the Cold War': {
      question:
        'Who was to blame for the Cold War: the USA or the USSR? Use evidence from 1945 onwards.',
      marks: 6,
      scheme: [
        'Evidence against the USSR: Soviet expansion in eastern Europe and the Berlin Blockade.',
        'Evidence that Stalin secured a buffer zone after two invasions through Russia.',
        'Evidence against the USA: the atomic bomb, the Truman Doctrine and the Marshall Plan as economic pressure.',
        'Evidence that the USA was responding to Soviet actions and protecting Western Europe.',
        'Explains that ideological differences made conflict likely whichever side acted first.',
        'Reaches a clear, supported judgement on relative responsibility.',
      ],
    },
    'Germany, 1918\u201345 (Depth Study)': {
      question:
        'Explain how the Nazis controlled Germany between 1933 and 1939. Refer to terror and to consent in your answer.',
      marks: 6,
      scheme: [
        'Describes terror through the SS, Gestapo and concentration camps.',
        'Describes the removal of legal opposition through the Enabling Act and one-party rule.',
        'Describes consent through propaganda controlled by Goebbels.',
        'Describes the Hitler Youth and control of education.',
        'Explains that terror and consent worked together rather than separately.',
        'Supports points with specific dates, laws or organisations.',
      ],
    },
    'Russia, 1905\u201341 (Depth Study)': {
      question:
        'Why did the Tsarist regime survive the 1905 Revolution but collapse in February 1917?',
      marks: 6,
      scheme: [
        'In 1905 the army stayed loyal and the October Manifesto divided the opposition.',
        'In 1917 the army joined the protesters after defeats and huge casualties.',
        'In 1905 there was no organised revolutionary leadership; by 1917 the Soviets existed.',
        'In 1917 food shortages and the war economy had destroyed living standards.',
        'Explains that the Tsar had lost legitimacy and could not rely on force.',
        'Reaches a judgement about which factor mattered most.',
      ],
    },
  },
  art: {
    'Recording and Researching': {
      question:
        'A student records a still life in pencil only. Describe two ways the recording could be improved and explain why each would raise the mark.',
      marks: 5,
      scheme: [
        'Adds tone to show light and form rather than outline only.',
        'Uses a wider range of mark-making to describe texture.',
        'Records from direct observation rather than a photograph.',
        'Annotates the recording with what was observed and what will be changed.',
        'Explains that both improved recording and reflection meet the assessment objectives.',
      ],
    },
    'Exploring Ideas and Composition': {
      question:
        'Explain how you would develop one starting point into a resolved outcome, referring to composition and colour.',
      marks: 6,
      scheme: [
        'States a clear personal intention for the project.',
        'Describes initial recording from primary sources.',
        'Explains testing compositions using thumbnail sketches.',
        'Justifies a colour scheme using colour theory.',
        'Explains refining the strongest idea through further studies.',
        'Describes the resolved final outcome and how it meets the intention.',
      ],
    },
    'Areas of Study': {
      question:
        'Choose one area of study and explain why it suits a project responding to a school recycling campaign.',
      marks: 5,
      scheme: [
        'Names a valid area of study such as graphic communication.',
        'Explains the conventions of that area, such as type and layout.',
        'Links the area to the campaign requirement of a clear message.',
        'Refers to the audience the campaign must reach.',
        'Justifies the choice against an alternative area.',
      ],
    },
    'Presenting and Evaluating': {
      question:
        'A portfolio contains twelve pages, but the examiner cannot see how the ideas developed. Explain what should change.',
      marks: 6,
      scheme: [
        'Select fewer, stronger pages so the progression is visible.',
        'Sequence work so recording leads into exploration and development.',
        'Add annotation explaining decisions and changes.',
        'Show refinement of one idea rather than many unrelated experiments.',
        'Include a resolved outcome that answers the original intention.',
        'Explain that this evidences all four assessment objectives.',
      ],
    },
  },
  add_math: {
    'Functions and Quadratics': {
      question:
        'A function is defined by f(x) = x\u00b2 \u2212 4x + 7 for x \u2265 2. (a) Express f(x) in completed-square form. (b) State the range. (c) Explain why f has an inverse on this domain.',
      marks: 6,
      scheme: [
        'Completes the square as (x \u2212 2)\u00b2 + 3.',
        'Identifies the turning point at (2, 3).',
        'States the range as f(x) \u2265 3.',
        'Explains that for x \u2265 2 the function is increasing.',
        'An increasing function is one-to-one, so an inverse exists.',
        'Correct notation and clear reasoning throughout.',
      ],
    },
    'Algebra and Logarithms': {
      question:
        'Solve 2\u02e3 = 50, giving your answer to 3 significant figures, and solve log\u2082(x + 3) + log\u2082(x) = 3.',
      marks: 6,
      scheme: [
        'Takes logarithms: x log 2 = log 50.',
        'Obtains x = log 50 \u00f7 log 2 = 5.64 (3 s.f.).',
        'Combines the logs: log\u2082(x\u00b2 + 3x) = 3.',
        'Converts to x\u00b2 + 3x = 8.',
        'Solves the quadratic to x = 1.70 or x = \u22124.70.',
        'Rejects the negative root because logarithms need a positive argument.',
      ],
    },
    'Geometry and Trigonometry': {
      question:
        'A sector has radius 9 cm and angle 1.2 radians. (a) Find the arc length. (b) Find the area. (c) Find the area of the triangle formed by the two radii and the chord, and hence the segment area.',
      marks: 6,
      scheme: [
        'Uses arc length = r\u03b8 = 9 \u00d7 1.2 = 10.8 cm.',
        'Uses sector area = \u00bdr\u00b2\u03b8.',
        'Sector area = 0.5 \u00d7 81 \u00d7 1.2 = 48.6 cm\u00b2.',
        'Triangle area = \u00bdr\u00b2 sin \u03b8 = 0.5 \u00d7 81 \u00d7 sin 1.2.',
        'Triangle area = 37.7 cm\u00b2 (3 s.f.).',
        'Segment area = 48.6 \u2212 37.7 = 10.9 cm\u00b2.',
      ],
    },
    'Counting, Series, Vectors and Calculus': {
      question:
        'A curve has equation y = 2x\u00b3 \u2212 9x\u00b2 + 12x. (a) Find dy/dx. (b) Find the stationary points. (c) Determine their nature.',
      marks: 6,
      scheme: [
        'Differentiates to dy/dx = 6x\u00b2 \u2212 18x + 12.',
        'Sets dy/dx = 0 and divides by 6: x\u00b2 \u2212 3x + 2 = 0.',
        'Factorises to (x \u2212 1)(x \u2212 2), giving x = 1 and x = 2.',
        'Finds the corresponding y values, 5 and 4.',
        'Uses the second derivative 12x \u2212 18.',
        'x = 1 gives \u22126, a maximum; x = 2 gives 6, a minimum.',
      ],
    },
  },
  further_math: {
    'Further Pure Mathematics 1': {
      question:
        'The roots of the equation 2x\u00b3 \u2212 5x\u00b2 + 4x \u2212 7 = 0 are \u03b1, \u03b2 and \u03b3. Find \u03a3\u03b1, \u03a3\u03b1\u03b2 and \u03b1\u03b2\u03b3, then state the equation whose roots are 2\u03b1, 2\u03b2, 2\u03b3.',
      marks: 6,
      scheme: [
        'States \u03a3\u03b1 = \u2212b/a = 5/2.',
        'States \u03a3\u03b1\u03b2 = c/a = 2.',
        'States \u03b1\u03b2\u03b3 = \u2212d/a = 7/2.',
        'Replaces x by x/2 to double the roots.',
        'Obtains 2(x/2)\u00b3 \u2212 5(x/2)\u00b2 + 4(x/2) \u2212 7 = 0.',
        'Simplifies to x\u00b3 \u2212 5x\u00b2 + 8x \u2212 28 = 0.',
      ],
    },
    'Further Pure Mathematics 2': {
      question:
        'Solve the differential equation d\u00b2y/dx\u00b2 \u2212 3 dy/dx + 2y = 4x, given that y = 0 and dy/dx = 0 when x = 0.',
      marks: 6,
      scheme: [
        'Writes the auxiliary equation m\u00b2 \u2212 3m + 2 = 0.',
        'Roots m = 1 and m = 2, so the complementary function is Ae\u02e3 + Be\u00b2\u02e3.',
        'Proposes a particular integral of the form Cx + D.',
        'Substitutes to find C = 2 and D = 3.',
        'Uses the initial conditions to find A and B.',
        'States the complete solution y = Ae\u02e3 + Be\u00b2\u02e3 + 2x + 3 with correct constants.',
      ],
    },
    'Further Mechanics': {
      question:
        'A particle is projected at 20 m/s at 30\u00b0 above the horizontal from ground level. Taking g = 10 m/s\u00b2, find the time of flight, the horizontal range and the greatest height.',
      marks: 6,
      scheme: [
        'Resolves velocity into 20cos30\u00b0 horizontally and 20sin30\u00b0 vertically.',
        'Vertical component = 10 m/s; horizontal component = 17.3 m/s.',
        'Time of flight = 2u sin\u03b8 / g = 2 s.',
        'Range = horizontal component \u00d7 time = 34.6 m.',
        'Greatest height uses v\u00b2 = u\u00b2 \u2212 2gs with v = 0.',
        'Greatest height = 5 m.',
      ],
    },
    'Further Probability and Statistics': {
      question:
        'A random variable X has probability density function f(x) = kx for 0 \u2264 x \u2264 2. (a) Find k. (b) Find E(X) and Var(X). (c) Find P(X > 1).',
      marks: 6,
      scheme: [
        'Integrates kx over 0 to 2 and sets the result equal to 1.',
        'Obtains 2k = 1, so k = 0.5.',
        'E(X) = \u222bx f(x) dx from 0 to 2 = 4/3.',
        'E(X\u00b2) = \u222bx\u00b2 f(x) dx = 2.',
        'Var(X) = 2 \u2212 (4/3)\u00b2 = 2/9.',
        'P(X > 1) = \u222b from 1 to 2 of 0.5x dx = 0.75.',
      ],
    },
  },
  psychology: {
    'Approaches, Issues and Debates': {
      question:
        'Compare the biological and social learning approaches to explaining aggression. Which offers the stronger explanation?',
      marks: 6,
      scheme: [
        'Outlines biological explanation through genes, testosterone and brain structures.',
        'Uses evidence such as twin or animal studies.',
        'Outlines social learning explanation through observation and vicarious reinforcement.',
        'Uses evidence such as Bandura.',
        'Evaluates each using reductionism, ecological validity or determinism.',
        'Reaches a justified judgement rather than describing both equally.',
      ],
    },
    'Research Methods': {
      question:
        'Design an experiment to test whether background music affects recall of a word list. Identify the design, variables, controls and ethical safeguards.',
      marks: 6,
      scheme: [
        'States an operationalised hypothesis.',
        'Identifies the independent variable as presence or absence of music.',
        'Identifies the dependent variable as the number of words correctly recalled.',
        'Chooses and justifies independent measures or repeated measures.',
        'Controls such as standardised word lists, time and instructions.',
        'Ethics: informed consent, confidentiality, right to withdraw.',
      ],
    },
    'Clinical and Health Psychology': {
      question:
        'Discuss one biological and one psychological explanation of schizophrenia and evaluate their treatments.',
      marks: 6,
      scheme: [
        'Explains the dopamine hypothesis and supporting drug evidence.',
        'Explains a psychological account such as expressed emotion or cognitive bias.',
        'Links each explanation to its treatment: antipsychotics and CBT or family therapy.',
        'Evaluates the biological account for treating symptoms but ignoring meaning.',
        'Evaluates the psychological account for explaining relapse but not onset.',
        'Reaches a balanced conclusion about combining explanations.',
      ],
    },
    'Organisational and Consumer Psychology': {
      question:
        'A company finds staff are unmotivated despite a recent pay rise. Use motivation theory to explain this and recommend changes.',
      marks: 6,
      scheme: [
        'Applies Herzberg: pay is a hygiene factor and prevents dissatisfaction without motivating.',
        'Identifies motivators such as responsibility, recognition and achievement.',
        'Applies expectancy theory to low expected performance or outcome value.',
        'Recommends job enrichment or greater autonomy.',
        'Recommends feedback and recognition systems.',
        'Justifies the recommendations against the evidence described.',
      ],
    },
  },
  sociology: {
    'Socialisation, Identity and Research Methods': {
      question:
        'Assess the strengths and limitations of using unstructured interviews to study family life.',
      marks: 6,
      scheme: [
        'Gives a strength: rich, valid qualitative data on meaning.',
        'Gives a strength: flexibility allows unexpected topics to emerge.',
        'Gives a limitation: small, unrepresentative samples.',
        'Gives a limitation: interviewer effect and social desirability bias.',
        'Compares with alternatives such as structured interviews or questionnaires.',
        'Reaches a judgement about suitability for the specific topic.',
      ],
    },
    'The Family': {
      question:
        'Assess the view that the symmetrical family has made gender roles equal.',
      marks: 6,
      scheme: [
        'Outlines the march of progress view, citing Young and Willmott.',
        'Uses evidence of men doing more housework and childcare.',
        'Challenges it with evidence of the continuing dual burden.',
        'Uses the concept of the triple shift, citing Duncombe and Marsden.',
        'Refers to patriarchy and decision-making inequalities.',
        'Reaches a justified judgement about the extent of change.',
      ],
    },
    Education: {
      question:
        'Explain why pupils from poorer backgrounds underachieve in school, and evaluate whether education policy has reduced the gap.',
      marks: 6,
      scheme: [
        'Explains material deprivation: housing, diet and study resources.',
        'Explains cultural factors while noting the risk of blaming the victim.',
        'Explains labelling, setting and the self-fulfilling prophecy.',
        'Evaluates policy such as compensatory education or pupil premium.',
        'Notes that marketisation may increase inequality between schools.',
        'Reaches a justified conclusion about how far the gap has narrowed.',
      ],
    },
    'Globalisation and Development': {
      question:
        'Evaluate the view that globalisation benefits developing countries.',
      marks: 6,
      scheme: [
        'Gives the case for: investment, jobs and technology transfer.',
        'Gives the case for: access to global markets and remittances.',
        'Gives the case against: exploitation of cheap labour.',
        'Gives the case against: dependency and widening inequality.',
        'Uses dependency or neoliberal theory to organise the argument.',
        'Reaches a balanced judgement with named examples.',
      ],
    },
  },
  global_perspectives: {
    'Research and Critical Thinking': {
      question:
        'Explain why an issue such as water scarcity can be described as a global issue, and identify two stakeholders with opposing interests.',
      marks: 5,
      scheme: [
        'Explains that the issue affects several countries.',
        'Explains that it requires cooperation beyond one government.',
        'Shows how local, national and global scales interact.',
        'Identifies one stakeholder, such as farmers, with its interest.',
        'Identifies a contrasting stakeholder, such as industry, and explains the conflict.',
      ],
    },
    'The Written Paper': {
      question:
        'A statistic shows a rise in floods alongside a rise in carbon emissions. Explain what can and cannot be concluded.',
      marks: 5,
      scheme: [
        'States that the two variables are correlated.',
        'Explains that correlation does not prove causation.',
        'Identifies a possible third factor or alternative explanation.',
        'Considers the reliability and provenance of the data.',
        'Concludes what further evidence would be needed.',
      ],
    },
    'The Individual Report': {
      question:
        'Explain how you would analyse a chosen global topic at local, national and global scales.',
      marks: 6,
      scheme: [
        'States a focused research question and its scope.',
        'Describes the local case and its specific effects.',
        'Describes the national response or policy.',
        'Describes the global pattern or international response.',
        'Compares the three scales to generate analysis rather than description.',
        'Explains the sources that would be referenced for each scale.',
      ],
    },
    'The Team Project and Global Topics': {
      question:
        'Describe how a team could plan and evaluate a project on reducing plastic waste in school, and explain how individual contributions would be evidenced.',
      marks: 6,
      scheme: [
        'States a clear shared aim for the project.',
        'Describes an action plan with tasks and deadlines.',
        'Assigns identifiable roles to each member.',
        'Describes evidence such as minutes, drafts and photographs.',
        'Describes how stakeholders such as pupils or staff were involved.',
        'Evaluates both the outcome and how the team worked together.',
      ],
    },
  },
};

export function appliedExams(code: string): ExamQuestion[] {
  const units = appliedUnits[code] ?? [];
  return units.map((unit) => exams[code]?.[unit.title]).filter(Boolean) as ExamQuestion[];
}