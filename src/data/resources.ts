export type ResourceKind = 'book' | 'website' | 'revision' | 'video';

export type Resource = {
  id: string;
  subjectCode: string;
  kind: ResourceKind;
  title: string;
  description: string;
  url: string;
  free: boolean;
};

type Entry = {
  title: string;
  description: string;
  url: string;
  kind: ResourceKind;
  free?: boolean;
};

function bookSearch(query: string): string {
  return `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(query)}`;
}

const general: Entry[] = [
  {
    title: 'Save My Exams',
    description:
      'Exam-board specific revision notes, model answers and practice questions for IGCSE and A Level.',
    url: 'https://www.savemyexams.com/',
    kind: 'revision',
    free: true,
  },
  {
    title: 'Physics & Maths Tutor',
    description:
      'Free past papers, mark schemes, revision notes and worksheets mapped to each exam board.',
    url: 'https://www.physicsandmathstutor.com/',
    kind: 'revision',
    free: true,
  },
  {
    title: 'BBC Bitesize',
    description:
      'Bite-sized explanations, quizzes and revision videos across every core school subject.',
    url: 'https://www.bbc.co.uk/bitesize',
    kind: 'website',
    free: true,
  },
  {
    title: 'Khan Academy',
    description:
      'Free video lessons and practice exercises for maths, science, economics and more.',
    url: 'https://www.khanacademy.org/',
    kind: 'video',
    free: true,
  },
  {
    title: 'Cognito',
    description:
      'Free animated lessons, revision notes and quizzes for GCSE and IGCSE — great for a quick recap.',
    url: 'https://www.cognitoedu.org/',
    kind: 'video',
    free: true,
  },
  {
    title: 'Cambridge International',
    description:
      'Official syllabuses, past papers and examiner reports for Cambridge (CAIE) qualifications.',
    url: 'https://www.cambridgeinternational.org/',
    kind: 'website',
    free: true,
  },
  {
    title: 'Pearson Edexcel',
    description:
      'Official Edexcel specifications, past papers and mark schemes from Pearson Qualifications.',
    url: 'https://qualifications.pearson.com/',
    kind: 'website',
    free: true,
  },
  {
    title: 'Quizlet',
    description:
      'Create and share flashcard sets — useful for a last-minute active recall session.',
    url: 'https://quizlet.com/',
    kind: 'website',
    free: true,
  },
];

const bySubject: Record<string, Entry[]> = {
  math: [
    {
      title: 'Cambridge IGCSE Mathematics Core and Extended',
      description:
        'Ric Pimentel & Terry Wall — the classic coursebook covering the full IGCSE syllabus with worked examples.',
      url: bookSearch('Cambridge IGCSE Mathematics Core and Extended Ric Pimentel'),
      kind: 'book',
    },
    {
      title: 'Dr Frost Maths',
      description:
        'Thousands of free maths questions with instant marking, plus full worked solutions by topic.',
      url: 'https://www.drfrostmaths.com/',
      kind: 'revision',
      free: true,
    },
    {
      title: 'Desmos Graphing Calculator',
      description:
        'Plot functions, check your graphs and explore transformations for free in the browser.',
      url: 'https://www.desmos.com/calculator',
      kind: 'website',
      free: true,
    },
  ],
  add_math: [
    {
      title: 'Cambridge IGCSE Additional Mathematics',
      description:
        'A focused coursebook for the Additional Maths syllabus — functions, calculus and trigonometry.',
      url: bookSearch('Cambridge IGCSE Additional Mathematics coursebook'),
      kind: 'book',
    },
    {
      title: 'Physics & Maths Tutor — Maths Revision',
      description:
        'Topic worksheets and past-paper questions with mark schemes, filtered by exam board.',
      url: 'https://www.physicsandmathstutor.com/maths-revision/',
      kind: 'revision',
      free: true,
    },
  ],
  further_math: [
    {
      title: 'Cambridge International AS & A Level Further Mathematics',
      description:
        'Coursebook covering complex numbers, matrices, proof and series for Further Maths.',
      url: bookSearch('Cambridge International AS A Level Further Mathematics coursebook'),
      kind: 'book',
    },
    {
      title: 'Physics & Maths Tutor — A Level Maths',
      description:
        'Full worked solutions and revision notes for the trickiest Further Maths topics.',
      url: 'https://www.physicsandmathstutor.com/maths-revision/',
      kind: 'revision',
      free: true,
    },
  ],
  physics: [
    {
      title: 'Cambridge IGCSE Physics Coursebook',
      description:
        'David Sang — clear explanations, diagrams and exam-style questions for the whole syllabus.',
      url: bookSearch('Cambridge IGCSE Physics Coursebook David Sang'),
      kind: 'book',
    },
    {
      title: 'PhET Interactive Simulations',
      description:
        'Free physics simulations for forces, circuits, waves and energy — perfect for visual learners.',
      url: 'https://phet.colorado.edu/en/simulations/filter?subjects=physics',
      kind: 'website',
      free: true,
    },
    {
      title: 'Physics & Maths Tutor — Physics',
      description:
        'Topic-by-topic revision notes and past-paper questions with mark schemes.',
      url: 'https://www.physicsandmathstutor.com/physics-revision/',
      kind: 'revision',
      free: true,
    },
  ],
  chemistry: [
    {
      title: 'Cambridge IGCSE Chemistry Coursebook',
      description:
        'Richard Harwood & Ian Lodge — the standard coursebook with practicals and exam practice.',
      url: bookSearch('Cambridge IGCSE Chemistry Coursebook Richard Harwood'),
      kind: 'book',
    },
    {
      title: 'Creative Chemistry',
      description:
        'Free worksheets, practical guides and revision notes mapped to IGCSE chemistry topics.',
      url: 'https://www.creative-chemistry.org.uk/',
      kind: 'revision',
      free: true,
    },
    {
      title: 'Royal Society of Chemistry — Education',
      description:
        'Explanations, experiments and videos that make the trickiest chemistry concepts click.',
      url: 'https://www.rsc.org/education/',
      kind: 'website',
      free: true,
    },
  ],
  biology: [
    {
      title: 'Cambridge IGCSE Biology Coursebook',
      description:
        'Mary Jones & Geoff Jones — diagrams, core content and exam-style questions for IGCSE Biology.',
      url: bookSearch('Cambridge IGCSE Biology Coursebook Mary Jones'),
      kind: 'book',
    },
    {
      title: 'BBC Bitesize — Biology',
      description:
        'Short topic summaries and quizzes for cells, human biology, ecology and evolution.',
      url: 'https://www.bbc.co.uk/bitesize/subjects/z9ddmp3',
      kind: 'revision',
      free: true,
    },
    {
      title: 'Biology Corner',
      description:
        'Free diagrams, worksheets and study guides for cells, genetics and ecosystems.',
      url: 'https://www.biologycorner.com/',
      kind: 'website',
      free: true,
    },
  ],
  english: [
    {
      title: 'Cambridge IGCSE English Language',
      description:
        'Coursebook with directed writing, comprehension and summary practice for first-language papers.',
      url: bookSearch('Cambridge IGCSE English Language coursebook'),
      kind: 'book',
    },
    {
      title: 'BBC Bitesize — English Language',
      description:
        'Grammar, punctuation, reading and writing skills with quick self-marked quizzes.',
      url: 'https://www.bbc.co.uk/bitesize/subjects/z3kw2hv',
      kind: 'revision',
      free: true,
    },
  ],
  eng_lit: [
    {
      title: 'Cambridge IGCSE Literature in English',
      description:
        'Coursebook covering poetry, prose and drama analysis with exam-style practice.',
      url: bookSearch('Cambridge IGCSE Literature in English coursebook'),
      kind: 'book',
    },
    {
      title: 'Shakespeare Birthplace Trust',
      description:
        'Plot summaries, character guides and context for the plays studied at IGCSE and A Level.',
      url: 'https://www.shakespeare.org.uk/explore-shakespeare/',
      kind: 'website',
      free: true,
    },
  ],
  mandarin: [
    {
      title: 'Cambridge IGCSE Chinese as a First Language',
      description:
        'Reading, writing and grammar practice tailored to the IGCSE Mandarin syllabus.',
      url: bookSearch('Cambridge IGCSE Chinese as a First Language coursebook'),
      kind: 'book',
    },
    {
      title: 'Arch Chinese',
      description:
        'Free character stroke animations, flashcards and tone practice for Mandarin learners.',
      url: 'https://www.archchinese.com/',
      kind: 'website',
      free: true,
    },
  ],
  business: [
    {
      title: 'Cambridge IGCSE Business Studies',
      description:
        'Karen Borrington — full syllabus coverage with case studies and exam-style questions.',
      url: bookSearch('Cambridge IGCSE Business Studies Karen Borrington'),
      kind: 'book',
    },
    {
      title: 'tutor2u Business',
      description:
        'Free revision videos, notes and study guides for business activity, marketing, finance and operations.',
      url: 'https://www.tutor2u.net/business',
      kind: 'revision',
      free: true,
    },
  ],
  economics: [
    {
      title: 'Cambridge IGCSE Economics',
      description:
        'Susan Grant — a clear introduction to micro and macroeconomics with exam practice.',
      url: bookSearch('Cambridge IGCSE Economics Susan Grant'),
      kind: 'book',
    },
    {
      title: 'tutor2u Economics',
      description:
        'Free topic notes, diagrams and revision videos covering demand, supply and macro policy.',
      url: 'https://www.tutor2u.net/economics',
      kind: 'revision',
      free: true,
    },
  ],
  accounting: [
    {
      title: 'Cambridge IGCSE Accounting',
      description:
        'Catherine Coucom — double-entry bookkeeping, final accounts and analysis with practice questions.',
      url: bookSearch('Cambridge IGCSE Accounting Catherine Coucom'),
      kind: 'book',
    },
    {
      title: 'Investopedia — Accounting',
      description:
        'Plain-English explanations of core accounting terms, ratios and financial statements.',
      url: 'https://www.investopedia.com/',
      kind: 'website',
      free: true,
    },
  ],
  cs: [
    {
      title: 'Cambridge IGCSE Computer Science',
      description:
        'David Watson & Helen Williams — data representation, algorithms, programming and networks.',
      url: bookSearch('Cambridge IGCSE Computer Science David Watson Helen Williams'),
      kind: 'book',
    },
    {
      title: 'W3Schools',
      description:
        'Free interactive tutorials for programming, databases and web technologies.',
      url: 'https://www.w3schools.com/',
      kind: 'website',
      free: true,
    },
    {
      title: 'GeeksforGeeks',
      description:
        'Clear explanations of algorithms, data structures and computer systems concepts.',
      url: 'https://www.geeksforgeeks.org/',
      kind: 'website',
      free: true,
    },
  ],
  geography: [
    {
      title: 'Cambridge IGCSE Geography',
      description:
        'Gary Cambers & Steve Sibley — physical, human and environmental geography with case studies.',
      url: bookSearch('Cambridge IGCSE Geography Gary Cambers'),
      kind: 'book',
    },
    {
      title: 'National Geographic Education',
      description:
        'Maps, articles and case studies on rivers, coasts, population and urbanisation.',
      url: 'https://education.nationalgeographic.org/',
      kind: 'website',
      free: true,
    },
  ],
  history: [
    {
      title: 'Cambridge IGCSE Modern World History',
      description:
        'Source-based depth studies covering the First World War, the Cold War and beyond.',
      url: bookSearch('Cambridge IGCSE Modern World History coursebook'),
      kind: 'book',
    },
    {
      title: 'Imperial War Museums — Learning',
      description:
        'Primary sources, photographs and explainers on twentieth-century conflict.',
      url: 'https://www.iwm.org.uk/learning',
      kind: 'website',
      free: true,
    },
  ],
  art: [
    {
      title: 'Cambridge IGCSE Art and Design',
      description:
        'Guidance on the portfolio, sketchbook work and contextual studies for the practical papers.',
      url: bookSearch('Cambridge IGCSE Art and Design coursebook'),
      kind: 'book',
    },
    {
      title: 'Tate Kids',
      description:
        'Artist techniques, movements and ideas explained with hands-on activities.',
      url: 'https://www.tate.org.uk/kids',
      kind: 'website',
      free: true,
    },
  ],
  dt: [
    {
      title: 'Cambridge IGCSE Design and Technology',
      description:
        'Materials, manufacturing processes and the design cycle, with project guidance.',
      url: bookSearch('Cambridge IGCSE Design and Technology coursebook'),
      kind: 'book',
    },
    {
      title: 'Technology Student',
      description:
        'Free explanations of materials, mechanisms and CAM/CNC manufacturing processes.',
      url: 'https://www.technologystudent.com/',
      kind: 'revision',
      free: true,
    },
  ],
  psychology: [
    {
      title: 'Cambridge International AS & A Level Psychology',
      description:
        'Coursebook covering research methods, biological, cognitive and social psychology.',
      url: bookSearch('Cambridge International AS A Level Psychology coursebook'),
      kind: 'book',
    },
    {
      title: 'Simply Psychology',
      description:
        'Study guides and summaries of classic studies, theories and research methods.',
      url: 'https://www.simplypsychology.org/',
      kind: 'revision',
      free: true,
    },
  ],
  sociology: [
    {
      title: 'Cambridge International AS & A Level Sociology',
      description:
        'Theory, methods and topics such as stratification, family and education with exam support.',
      url: bookSearch('Cambridge International AS A Level Sociology coursebook'),
      kind: 'book',
    },
    {
      title: 'Revise Sociology',
      description:
        'Concise notes, key studies and exam technique for A Level sociology topics.',
      url: 'https://revisesociology.com/',
      kind: 'revision',
      free: true,
    },
  ],
  global_perspectives: [
    {
      title: 'Cambridge IGCSE Global Perspectives',
      description:
        'Guidance on team projects, individual reports and evaluating different perspectives.',
      url: bookSearch('Cambridge IGCSE Global Perspectives coursebook'),
      kind: 'book',
    },
    {
      title: 'UN Sustainable Development Goals',
      description:
        'Primary data and case studies on the global issues you will evaluate in your projects.',
      url: 'https://www.un.org/sustainabledevelopment/',
      kind: 'website',
      free: true,
    },
  ],
};

function withIds(entries: Entry[], subjectCode: string): Resource[] {
  return entries.map((entry, i) => ({
    id: `${subjectCode}-${i}-${entry.kind}`,
    subjectCode,
    kind: entry.kind,
    title: entry.title,
    description: entry.description,
    url: entry.url,
    free: entry.free ?? false,
  }));
}

export const RESOURCES: Resource[] = [
  ...withIds(general, 'all'),
  ...Object.entries(bySubject).flatMap(([code, entries]) => withIds(entries, code)),
];

export const RESOURCE_KIND_LABELS: Record<ResourceKind, string> = {
  book: 'Book',
  website: 'Website',
  revision: 'Revision notes',
  video: 'Video',
};

export const RESOURCE_KIND_ICONS: Record<ResourceKind, string> = {
  book: 'ri-book-3-line',
  website: 'ri-global-line',
  revision: 'ri-file-text-line',
  video: 'ri-play-circle-line',
};