export type GuideSection = {
  heading: string;
  body: string[];
};

export type KeyTerm = {
  term: string;
  definition: string;
};

export type StudyGuide = {
  code: string;
  title: string;
  tagline: string;
  overview: string;
  image: string;
  readMinutes: number;
  sections: GuideSection[];
  keyTerms: KeyTerm[];
  examTips: string[];
};

// Every guide is written in-app so students never leave the site to study.
export const GUIDES: Record<string, StudyGuide> = {
  math: {
    code: 'math',
    title: 'Mathematics',
    tagline: 'Number, algebra, geometry and statistics — the full IGCSE toolkit.',
    overview:
      'Mathematics rewards method as much as answer. This guide walks through the core techniques — fractions and standard form, factorising, solving equations, trigonometry and probability — and shows the exact steps examiners look for, so you can pick up every method mark.',
    image:
      'https://readdy.ai/api/search-image?query=Clean%20modern%20desk%20with%20open%20mathematics%20notebook%20showing%20handwritten%20equations%2C%20graph%20paper%2C%20pencil%20and%20calculator%2C%20soft%20natural%20window%20light%2C%20warm%20neutral%20tones%2C%20editorial%20study%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-math-hero&orientation=landscape',
    readMinutes: 12,
    sections: [
      {
        heading: 'Fractions, decimals and standard form',
        body: [
          'To add or subtract fractions, put them over a common denominator first. For 2/3 + 3/4, use 12: 8/12 + 9/12 = 17/12.',
          'Recurring decimals can be turned into fractions by algebra. Let x = 0.7272…, then 100x = 72.72…, so 99x = 72 and x = 8/11.',
          'Standard form writes a number as a × 10ⁿ where 1 ≤ a < 10. 520 million is 5.2 × 10⁸.',
        ],
      },
      {
        heading: 'Algebra and factorising',
        body: [
          'Always take out the highest common factor first: 6x² + 9x = 3x(2x + 3).',
          'To factorise a quadratic like y² − 11y + 30, find two numbers that multiply to 30 and add to −11: −5 and −6, giving (y − 5)(y − 6).',
          'Completing the square rewrites a quadratic to reveal its turning point: 2x² + 8x + 6 = 2(x + 2)² − 2, so the minimum is at (−2, −2).',
        ],
      },
      {
        heading: 'Solving equations and inequalities',
        body: [
          'For simultaneous equations, eliminate one variable by adding or subtracting the equations, then substitute back.',
          'When you multiply or divide an inequality by a negative, flip the sign: −8 < 5t becomes t > −1.6.',
          'Quadratic inequalities are quickest to solve with a sketch: x² − 5x + 6 ≤ 0 factorises to (x − 2)(x − 3) ≤ 0, giving 2 ≤ x ≤ 3.',
        ],
      },
      {
        heading: 'Geometry and trigonometry',
        body: [
          'Pythagoras: a² + b² = c² for right-angled triangles. SOHCAHTOA gives the trig ratios for missing sides and angles.',
          'For non-right triangles, use the cosine rule c² = a² + b² − 2ab cos C and area = ½ab sin C.',
          'The interior angles of an n-sided polygon sum to (n − 2) × 180°. A sector’s area is (θ/360) × πr².',
        ],
      },
      {
        heading: 'Statistics and probability',
        body: [
          'Mean, median, mode and range describe a data set — know which is affected by outliers.',
          'For without-replacement probability, multiply along branches: P(both red) = 5/10 × 4/9 = 2/9.',
          'All probabilities of a complete set of outcomes add to 1, so P(not A) = 1 − P(A).',
        ],
      },
    ],
    keyTerms: [
      { term: 'Coefficient', definition: 'The number multiplying a variable, e.g. 5 in 5x.' },
      { term: 'Discriminant', definition: 'b² − 4ac; it tells you how many real roots a quadratic has.' },
      { term: 'Sector', definition: 'A slice of a circle bounded by two radii and an arc.' },
      { term: 'Upper bound', definition: 'The largest value a rounded measurement could be.' },
    ],
    examTips: [
      'Show every step — method marks are often worth more than the final answer.',
      'Check units and give answers to the requested degree of accuracy.',
      'If stuck, write down the formula you would use; it can still earn marks.',
    ],
  },
  physics: {
    code: 'physics',
    title: 'Physics',
    tagline: 'Forces, energy, waves and circuits explained from first principles.',
    overview:
      'Physics is about spotting which principle applies and applying it cleanly. This guide connects motion and forces to energy, then builds up waves and electricity — the three areas that dominate the exam.',
    image:
      'https://readdy.ai/api/search-image?query=Modern%20physics%20study%20scene%20with%20pendulum%20experiment%2C%20circuit%20diagram%20sketch%20and%20notebook%20on%20a%20wooden%20table%2C%20soft%20daylight%2C%20clean%20neutral%20background%2C%20editorial%20science%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-physics-hero&orientation=landscape',
    readMinutes: 10,
    sections: [
      {
        heading: 'Forces and motion',
        body: [
          'Speed = distance ÷ time; acceleration = change in velocity ÷ time.',
          'Newton’s second law: the resultant force equals mass × acceleration (F = ma).',
          'Weight is a force: W = mg, with g ≈ 10 m/s² on Earth. Momentum = mass × velocity and is conserved in collisions.',
        ],
      },
      {
        heading: 'Energy',
        body: [
          'Energy is transferred, never created or destroyed. Kinetic energy = ½mv²; gravitational potential energy = mgh.',
          'Work done = force × distance moved in the direction of the force.',
          'Efficiency = useful energy output ÷ total energy input. Some energy is always lost to the surroundings as heat.',
        ],
      },
      {
        heading: 'Waves and electricity',
        body: [
          'Wave speed = frequency × wavelength (v = fλ).',
          'Ohm’s law: V = IR for a resistor at constant temperature.',
          'In series, current is the same everywhere and voltages add; in parallel, voltage is the same across each branch.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Resultant force', definition: 'The single force that has the same effect as all forces combined.' },
      { term: 'Frequency', definition: 'The number of waves passing a point each second, measured in hertz.' },
      { term: 'Resistance', definition: 'How much a component opposes current, measured in ohms.' },
    ],
    examTips: [
      'Write the formula, substitute with units, then give the answer with units.',
      'Describe energy transfers in order (e.g. chemical → kinetic → thermal).',
      'Read the command word — “explain” needs reasoning, not just a fact.',
    ],
  },
  chemistry: {
    code: 'chemistry',
    title: 'Chemistry',
    tagline: 'Atoms, bonding, reactions and the periodic table, made visual.',
    overview:
      'Chemistry connects the structure of atoms to the behaviour of substances. This guide covers atomic structure, bonding, the periodic table and reaction types, with the practical details that earn marks.',
    image:
      'https://readdy.ai/api/search-image?query=Chemistry%20lab%20bench%20with%20glass%20beakers%20of%20coloured%20solutions%2C%20periodic%20table%20chart%20and%20molecular%20model%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20science%20photography%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-chemistry-hero&orientation=landscape',
    readMinutes: 10,
    sections: [
      {
        heading: 'Atomic structure',
        body: [
          'An atom has a nucleus of protons and neutrons, surrounded by electrons in shells.',
          'Atomic number = number of protons; mass number = protons + neutrons.',
          'Electrons fill shells 2, 8, 8. Isotopes have the same protons but different neutrons.',
        ],
      },
      {
        heading: 'The periodic table and bonding',
        body: [
          'Elements in the same group have similar properties because they share outer-shell electron counts.',
          'Ionic bonds transfer electrons between a metal and non-metal; covalent bonds share electrons between non-metals.',
          'Group 1 metals are reactive; Group 7 halogens are reactive; Group 0 noble gases are unreactive because their outer shell is full.',
        ],
      },
      {
        heading: 'Reactions and equations',
        body: [
          'Balance equations so the number of each atom is equal on both sides.',
          'Acid + metal → salt + hydrogen; acid + alkali → salt + water (neutralisation).',
          'The pH scale runs 0–14: below 7 is acidic, 7 neutral, above 7 alkaline. Test hydrogen with a lighted splint (squeaky pop).',
        ],
      },
    ],
    keyTerms: [
      { term: 'Isotope', definition: 'Atoms of the same element with different numbers of neutrons.' },
      { term: 'Ionic bond', definition: 'Electrostatic attraction between oppositely charged ions.' },
      { term: 'Neutralisation', definition: 'The reaction of an acid with a base to form a salt and water.' },
    ],
    examTips: [
      'Always balance symbol equations and include state symbols if asked.',
      'Learn the tests for common gases (hydrogen, oxygen, carbon dioxide, chlorine).',
      'Link structure to properties — “why” questions want the reason.',
    ],
  },
  biology: {
    code: 'biology',
    title: 'Biology',
    tagline: 'Cells, body systems, genetics and ecology, clearly structured.',
    overview:
      'Biology is the study of living systems at every scale, from cells to ecosystems. This guide covers cell structure, transport, human systems, genetics and ecology, with the practical skills examiners test.',
    image:
      'https://readdy.ai/api/search-image?query=Biology%20study%20scene%20with%20microscope%2C%20plant%20leaf%20specimen%2C%20cell%20diagram%20sketch%20and%20notebook%2C%20soft%20natural%20light%2C%20clean%20warm%20neutral%20background%2C%20editorial%20science%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-biology-hero&orientation=landscape',
    readMinutes: 11,
    sections: [
      {
        heading: 'Cells and transport',
        body: [
          'Animal cells have a nucleus, cytoplasm, membrane and mitochondria; plant cells also have a cell wall, chloroplasts and a permanent vacuole.',
          'Diffusion moves particles from high to low concentration (no energy); osmosis is the diffusion of water across a partially permeable membrane.',
          'Active transport moves substances against a concentration gradient and needs energy from respiration.',
        ],
      },
      {
        heading: 'Human body systems',
        body: [
          'The heart pumps blood; arteries carry blood away, veins return it, capillaries exchange materials.',
          'Enzymes are biological catalysts, each working best at a specific pH and temperature.',
          'Digestion breaks food into small soluble molecules absorbed in the small intestine, whose villi increase surface area.',
        ],
      },
      {
        heading: 'Genetics and ecology',
        body: [
          'Photosynthesis: carbon dioxide + water → glucose + oxygen, using light energy and chlorophyll.',
          'A food chain shows energy transfer; energy is lost at each trophic level.',
          'Alleles are different versions of a gene; genetic diagrams predict offspring ratios.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Osmosis', definition: 'The net movement of water across a partially permeable membrane.' },
      { term: 'Enzyme', definition: 'A biological catalyst that speeds up reactions.' },
      { term: 'Allele', definition: 'A version of a gene that determines a characteristic.' },
    ],
    examTips: [
      'Use precise terms (e.g. “partially permeable membrane”, not “skin”).',
      'For data questions, quote figures from the table or graph.',
      'Link structure to function in every “explain” question.',
    ],
  },
  english: {
    code: 'english',
    title: 'English Language',
    tagline: 'Reading, summary and directed writing — marked with confidence.',
    overview:
      'English Language rewards clear, accurate writing and close reading. This guide builds the skills examiners look for: identifying purpose, writing precise summaries, and crafting directed writing in the right form and tone.',
    image:
      'https://readdy.ai/api/search-image?query=Cozy%20reading%20and%20writing%20desk%20with%20open%20book%2C%20fountain%20pen%2C%20notebook%20and%20warm%20lamp%20light%2C%20soft%20neutral%20background%2C%20editorial%20literary%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-english-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'Reading and comprehension',
        body: [
          'Identify the writer’s purpose, tone and audience before you answer.',
          'Separate what a text states directly from what it only implies, and support every inference with a quotation.',
          'Name a technique, quote it, then explain the effect on the reader — labelling alone earns nothing.',
        ],
      },
      {
        heading: 'Analytical and directed writing',
        body: [
          'Match your register and format to the task: letter, article, speech or report.',
          'Summarise only the points that answer the question, in continuous prose and within the word limit.',
          'Build an argument from reasons and evidence, answer a counter-argument, and use persuasive devices deliberately.',
        ],
      },
      {
        heading: 'Descriptive and narrative writing',
        body: [
          'Show, don’t tell: reveal feeling through action, sensory detail and precise verbs.',
          'Structure a story with exposition, rising action, a clear climax and a resolution.',
          'Control pace with sentence length, and keep one consistent narrative voice.',
        ],
      },
      {
        heading: 'Grammar, punctuation and accuracy',
        body: [
          'Vary sentence types — simple, compound and complex — and check every clause has a subject and verb.',
          'Use semicolons to join related main clauses, and punctuate direct speech with inverted commas.',
          'Proofread for homophones and subject-verb agreement; two minutes can recover several marks.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Register', definition: 'The level of formality suited to the audience and purpose.' },
      { term: 'Paraphrase', definition: 'Restating meaning in your own words.' },
      { term: 'Discourse marker', definition: 'A linking word such as “however” or “therefore”.' },
    ],
    examTips: [
      'Read the question twice and highlight exactly what it asks.',
      'Leave two minutes to proofread — it protects easy marks.',
      'Quality of description beats quantity.',
    ],
  },
  cs: {
    code: 'cs',
    title: 'Computer Science',
    tagline: 'Binary, algorithms and how computers actually work.',
    overview:
      'Computer Science explains how data is represented and how algorithms solve problems. This guide covers number systems, data structures, algorithms and computer systems, with the logic examiners want to see.',
    image:
      'https://readdy.ai/api/search-image?query=Modern%20coding%20desk%20with%20laptop%20showing%20code%2C%20binary%20sketches%20on%20notebook%20and%20mechanical%20keyboard%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20tech%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-cs-hero&orientation=landscape',
    readMinutes: 10,
    sections: [
      {
        heading: 'Number systems',
        body: [
          'Computers use binary (0 and 1); eight bits make a byte.',
          'Convert binary to denary by adding place values: 1010 = 8 + 2 = 10.',
          'Hexadecimal (base 16) is a compact way to write binary — each hex digit is four bits.',
        ],
      },
      {
        heading: 'Data structures',
        body: [
          'A stack is Last-In-First-Out (LIFO); a queue is First-In-First-Out (FIFO).',
          'Arrays store items of the same type; records combine fields of different types.',
          'Linked lists allow efficient insertion and deletion without shifting elements.',
        ],
      },
      {
        heading: 'Algorithms and systems',
        body: [
          'Sequence, selection (if) and iteration (loops) are the three building blocks of programs.',
          'A linear search checks each item; a binary search needs a sorted list and is far faster.',
          'The CPU uses the fetch–decode–execute cycle; RAM is temporary memory, storage is long-term.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Algorithm', definition: 'A sequence of steps that solves a problem.' },
      { term: 'Byte', definition: 'A group of eight bits.' },
      { term: 'Iteration', definition: 'Repeating steps, for example in a loop.' },
    ],
    examTips: [
      'Show your working when converting between number systems.',
      'Write pseudocode with clear indentation and logic.',
      'Name the algorithm and justify why it suits the data.',
    ],
  },
  business: {
    code: 'business',
    title: 'Business Studies',
    tagline: 'How businesses start, run, market and finance themselves.',
    overview:
      'Business Studies looks at how organisations combine resources to meet customer needs profitably. This guide covers business activity, marketing, finance and operations, with the case-study skills the exam rewards.',
    image:
      'https://readdy.ai/api/search-image?query=Modern%20business%20desk%20with%20financial%20charts%2C%20laptop%2C%20notebook%20and%20coffee%20in%20a%20bright%20office%2C%20soft%20daylight%2C%20clean%20neutral%20background%2C%20editorial%20corporate%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-business-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'Business activity',
        body: [
          'The four factors of production are land, labour, capital and enterprise.',
          'Primary sector extracts raw materials, secondary manufactures, tertiary provides services.',
          'Sole traders have unlimited liability; limited companies protect owners’ personal finances.',
        ],
      },
      {
        heading: 'Marketing',
        body: [
          'The marketing mix is the 4 Ps: Product, Price, Place and Promotion.',
          'Market research is primary (new data) or secondary (existing data).',
          'Segmentation divides a market into groups with similar needs.',
        ],
      },
      {
        heading: 'Finance',
        body: [
          'Profit = revenue − total costs; revenue = price × quantity sold.',
          'Fixed costs stay the same with output; variable costs change with output.',
          'Break-even is where total revenue equals total costs; cash flow is money in minus money out.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Break-even', definition: 'The output where revenue equals total costs and profit is zero.' },
      { term: 'Segmentation', definition: 'Dividing a market into groups with similar needs.' },
      { term: 'Liability', definition: 'The extent to which owners are responsible for business debts.' },
    ],
    examTips: [
      'Use the case study — name the business and its context.',
      'Evaluate: give both sides, then a justified conclusion.',
      'Show calculations clearly with the formula.',
    ],
  },
  economics: {
    code: 'economics',
    title: 'Economics',
    tagline: 'Scarcity, markets and the role of government.',
    overview:
      'Economics studies how societies allocate scarce resources. This guide covers the basic economic problem, supply and demand, and government policy, with the diagrams and reasoning exams require.',
    image:
      'https://readdy.ai/api/search-image?query=Economics%20study%20scene%20with%20supply%20and%20demand%20graph%20sketches%2C%20calculator%2C%20coins%20and%20notebook%20on%20a%20desk%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-economics-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'The basic economic problem',
        body: [
          'Scarcity means limited resources but unlimited wants, forcing choices.',
          'Opportunity cost is the next best alternative given up.',
          'The factors of production are land, labour, capital and enterprise.',
        ],
      },
      {
        heading: 'Supply and demand',
        body: [
          'Demand falls as price rises; supply rises as price rises.',
          'Equilibrium price is where quantity demanded equals quantity supplied.',
          'A shift in demand is caused by income, tastes or substitutes — not by price itself.',
        ],
      },
      {
        heading: 'Government and the economy',
        body: [
          'Inflation is a general rise in the price level over time.',
          'Unemployment is the share of the labour force without work but seeking it.',
          'Fiscal policy uses taxes and spending; monetary policy uses interest rates.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Opportunity cost', definition: 'The next best alternative forgone when choosing.' },
      { term: 'Equilibrium', definition: 'The price where demand equals supply.' },
      { term: 'Inflation', definition: 'A sustained rise in the general price level.' },
    ],
    examTips: [
      'Draw and label diagrams clearly, showing shifts with arrows.',
      'Always explain the chain of reasoning, link by link.',
      'For evaluate questions, weigh both sides then conclude.',
    ],
  },
  accounting: {
    code: 'accounting',
    title: 'Accounting',
    tagline: 'Double entry, financial statements, adjustments and ratio analysis.',
    overview:
      'Accounting records and reports the financial life of a business. This guide follows the course’s four units: the accounting equation and double entry, preparing financial statements, adjustments and control, then analysis and decision making — with the accuracy and reasoning the subject demands.',
    image:
      'https://readdy.ai/api/search-image?query=Accounting%20desk%20with%20ledger%20book%2C%20calculator%2C%20financial%20statements%20and%20pen%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20finance%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-accounting-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'The accounting equation and double entry',
        body: [
          'Assets = Liabilities + Capital. Assets are what the business owns; liabilities are what it owes; capital is the owner’s stake.',
          'Every transaction is recorded twice: a debit increasing assets and expenses, and an equal credit increasing liabilities, capital and income.',
          'Transactions enter the books of prime entry — sales and purchases day books, the cash book — before being posted to the ledgers.',
        ],
      },
      {
        heading: 'Preparing financial statements',
        body: [
          'A trial balance lists every balance to check total debits equal total credits, though it cannot catch errors of principle or complete omission.',
          'Gross profit = revenue − cost of sales, where cost of sales = opening inventory + purchases − closing inventory. Profit for the year then deducts the expenses.',
          'The statement of financial position shows assets, liabilities and capital on a single date, with non-current assets at net book value.',
        ],
      },
      {
        heading: 'Adjustments and control',
        body: [
          'Depreciation spreads an asset’s cost over its useful life — straight-line charges an equal amount, reducing balance charges a percentage of book value.',
          'Accruals add expenses incurred but unpaid; prepayments deduct expenses paid in advance. Bad debts are written off under the prudence principle.',
          'A bank reconciliation explains differences such as unpresented cheques, and control accounts prove a ledger agrees with its list of balances.',
        ],
      },
      {
        heading: 'Analysis and decision making',
        body: [
          'Profitability: gross profit margin and profit margin express profit as a percentage of revenue; return on capital employed measures profit on the owner’s investment.',
          'Liquidity: the current ratio compares current assets with current liabilities; the liquid ratio removes inventory for a stricter test.',
          'Cash flow is not profit. A forecast predicts receipts and payments, and a profitable business can still fail if it runs short of cash to pay its debts.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Debit', definition: 'An entry that increases assets or expenses.' },
      { term: 'Trial balance', definition: 'A list of all balances to check debits equal credits.' },
      { term: 'Depreciation', definition: 'The fall in value of an asset over its useful life.' },
      { term: 'Current ratio', definition: 'Current assets divided by current liabilities.' },
    ],
    examTips: [
      'Keep debits and credits balanced for every entry.',
      'Show workings in calculations for method marks.',
      'Interpret each ratio, do not just calculate it.',
    ],
  },
  geography: {
    code: 'geography',
    title: 'Geography',
    tagline: 'Rivers, coasts, tectonics, population and development.',
    overview:
      'Geography connects physical processes with human activity. This guide follows the course’s four units: rivers, coasts and climate, tectonics and landscapes, population and settlement, then development and the environment — with the case-study detail and map skills exams test.',
    image:
      'https://readdy.ai/api/search-image?query=Geography%20study%20scene%20with%20topographic%20map%2C%20globe%2C%20compass%20and%20notebook%20on%20a%20wooden%20desk%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-geography-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'Rivers, coasts and climate',
        body: [
          'Rivers erode by hydraulic action, abrasion, attrition and solution, shaping V-shaped valleys, waterfalls, meanders and deltas from source to mouth.',
          'On the coast, waves erode headlands and longshore drift moves sediment, building spits, bars and beaches where deposition dominates.',
          'Weather is short-term; climate is the average weather over 30 years or more. Climate graphs show average monthly temperature and rainfall.',
        ],
      },
      {
        heading: 'Tectonics and landscapes',
        body: [
          'The crust is broken into plates that move on the mantle. Divergent boundaries create new crust, convergent boundaries collide, and transform boundaries slide past.',
          'Earthquakes release built-up pressure along faults; volcanoes occur at boundaries and at hot spots over rising mantle plumes.',
          'Igneous, sedimentary and metamorphic rocks form in different ways, and weathering breaks them down where they lie.',
        ],
      },
      {
        heading: 'Population and settlement',
        body: [
          'Population density = population ÷ area. Population pyramids show age and sex structure, and birth and death rates drive natural change.',
          'Migration is driven by push factors away from a place and pull factors towards another, and can be voluntary or forced.',
          'Urbanisation raises the share of people in towns and cities, creating megacities and, where growth is rapid, shanty towns.',
        ],
      },
      {
        heading: 'Development and the environment',
        body: [
          'Development is measured by GDP per capita and the Human Development Index, which combines income, education and life expectancy.',
          'Economies shift from primary to secondary and tertiary sectors as they develop, with resources distributed unevenly.',
          'Sustainability balances present needs with protecting the future through conservation, renewable energy and recycling.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Urbanisation', definition: 'The rise in the proportion of people living in urban areas.' },
      { term: 'Push factor', definition: 'A reason that drives people away from a place.' },
      { term: 'Sustainability', definition: 'Meeting present needs without harming future generations.' },
      { term: 'Longshore drift', definition: 'The movement of sediment along a coast by waves.' },
    ],
    examTips: [
      'Refer to specific places and case studies by name.',
      'Use map and data skills — describe patterns, then explain.',
      'Balance physical and human factors in “evaluate” answers.',
    ],
  },
  history: {
    code: 'history',
    title: 'History',
    tagline: 'Causes, consequences and how to analyse sources.',
    overview:
      'History explains why events happened and how they changed the world. This guide covers the World Wars and the Cold War, plus the source-analysis skills that carry marks across every paper.',
    image:
      'https://readdy.ai/api/search-image?query=History%20study%20scene%20with%20old%20books%2C%20vintage%20maps%2C%20documents%20and%20a%20brass%20lamp%20on%20a%20wooden%20desk%2C%20warm%20soft%20light%2C%20clean%20neutral%20background%2C%20editorial%20academic%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-history-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'World War I',
        body: [
          'Long-term causes include alliances, militarism, imperialism and nationalism.',
          'The assassination of Archduke Franz Ferdinand in 1914 was the trigger.',
          'Trench warfare on the Western Front led to a long war of attrition.',
        ],
      },
      {
        heading: 'World War II',
        body: [
          'Hitler’s invasion of Poland in 1939 triggered war in Europe.',
          'Appeasement failed to prevent German aggression.',
          'The war in Europe ended in May 1945; in the Pacific in August 1945.',
        ],
      },
      {
        heading: 'Source analysis',
        body: [
          'Consider the origin, purpose and audience of a source.',
          'Check reliability by comparing sources and weighing bias.',
          'Use the source’s own details as evidence in your answer.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Appeasement', definition: 'Giving in to demands to avoid conflict.' },
      { term: 'Propaganda', definition: 'Information used to promote a particular viewpoint.' },
      { term: 'Reliability', definition: 'How trustworthy a source is as evidence.' },
    ],
    examTips: [
      'Answer the question asked — usually about change or causation.',
      'Use the source directly and explain its message.',
      'A judgement is required for “how useful” questions.',
    ],
  },
  art: {
    code: 'art',
    title: 'Art & Design',
    tagline: 'Colour, composition and the major art movements.',
    overview:
      'Art & Design combines practical making with critical understanding. This guide covers colour theory, composition and key movements, so you can discuss and create with confidence.',
    image:
      'https://readdy.ai/api/search-image?query=Art%20studio%20scene%20with%20colour%20palette%2C%20paintbrushes%2C%20sketchbook%20and%20colour%20wheel%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20creative%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-art-hero&orientation=landscape',
    readMinutes: 8,
    sections: [
      {
        heading: 'Colour theory',
        body: [
          'Primary colours are red, yellow and blue; secondary colours mix two primaries.',
          'Complementary colours sit opposite on the colour wheel and create contrast.',
          'Warm colours advance; cool colours recede.',
        ],
      },
      {
        heading: 'Composition',
        body: [
          'The rule of thirds places key elements off-centre for balance.',
          'Perspective creates the illusion of depth and distance.',
          'Contrast, balance and emphasis guide the viewer’s eye.',
        ],
      },
      {
        heading: 'Art movements',
        body: [
          'Impressionism used visible brushstrokes to capture light and movement.',
          'Cubism (Picasso) broke objects into geometric shapes and multiple viewpoints.',
          'Surrealism explored dreams and the unconscious mind.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Composition', definition: 'How elements are arranged within a picture.' },
      { term: 'Hue', definition: 'The name of a colour on the colour wheel.' },
      { term: 'Perspective', definition: 'A technique for showing depth and distance.' },
    ],
    examTips: [
      'Name artists and works accurately.',
      'Describe techniques, then explain their effect.',
      'Keep a sketchbook that documents your process.',
    ],
  },
  dt: {
    code: 'dt',
    title: 'Design & Technology',
    tagline: 'Materials, manufacturing and the design process.',
    overview:
      'Design & Technology is about turning a need into a working product. This guide covers materials, manufacturing processes and the design cycle, with the practical knowledge the exam tests.',
    image:
      'https://readdy.ai/api/search-image?query=Design%20and%20technology%20workshop%20with%20material%20samples%2C%20calipers%2C%20sketches%20and%20prototype%20on%20a%20bench%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20maker%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-dt-hero&orientation=landscape',
    readMinutes: 8,
    sections: [
      {
        heading: 'Materials',
        body: [
          'Natural timbers (e.g. oak) come from trees; manufactured boards (e.g. MDF) are composite.',
          'Thermoplastics can be reheated and reshaped; thermosets cannot.',
          'Ferrous metals contain iron (e.g. steel); non-ferrous do not (e.g. aluminium).',
        ],
      },
      {
        heading: 'Manufacturing processes',
        body: [
          'Casting pours molten material into a mould; injection moulding forces molten plastic in.',
          'CNC machines follow computer code for accurate, repeatable cutting.',
          '3D printing builds an object layer by layer — great for prototypes.',
        ],
      },
      {
        heading: 'Design principles',
        body: [
          'The design process: research, specification, ideas, development and evaluation.',
          'Ergonomics is designing for human comfort and safe use.',
          'Sustainability means using fewer resources and recyclable materials.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Thermoplastic', definition: 'A plastic that can be reheated and reshaped.' },
      { term: 'Ergonomics', definition: 'Designing products for comfort and safe use.' },
      { term: 'CNC', definition: 'Computer numerical control — machine tools run by code.' },
    ],
    examTips: [
      'Link structure and properties to the product’s use.',
      'Describe processes step by step.',
      'Justify design decisions with the user in mind.',
    ],
  },
  mandarin: {
    code: 'mandarin',
    title: '中文（普通话）',
    tagline: '拼音、声调、汉字与日常表达。',
    overview:
      '中文（普通话）培养四项技能：听力、阅读、口语和写作。本指南涵盖声调、汉字与常用句式，并强调能得分的准确性。',
    image:
      'https://readdy.ai/api/search-image?query=Mandarin%20study%20scene%20with%20Chinese%20calligraphy%20characters%2C%20brush%2C%20notebook%20and%20pinyin%20charts%20on%20a%20wooden%20desk%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-mandarin-hero&orientation=landscape',
    readMinutes: 8,
    sections: [
      {
        heading: '拼音与声调',
        body: [
          '普通话有四个声调，外加轻声——声调会改变意思。',
          '练习成对对比，例如 mā（妈）与 mǎ（马）。',
          '调号写在正确的元音上，并保持拼音书写一致。',
        ],
      },
      {
        heading: '汉字与部首',
        body: [
          '认识常见部首，可以推测字义和读音。',
          '练习笔顺——正确的笔顺能提高记忆和书写清晰度。',
          '把汉字放在词语和短语里学，不要孤立地记。',
        ],
      },
      {
        heading: '常用句式',
        body: [
          '掌握基本句式：主语＋动词＋宾语，以及「把」字句。',
          '正确使用量词：个、本、张、条。',
          '用「吗」「什么」「哪」练习疑问句。',
        ],
      },
    ],
    keyTerms: [
      { term: '拼音', definition: '普通话读音的罗马字母拼写系统。' },
      { term: '部首', definition: '提示汉字意义的组成部分。' },
      { term: '量词', definition: '用在数词和名词之间的词。' },
    ],
    examTips: [
      '准确掌握调号——它会影响意思。',
      '注意汉字大小和笔顺。',
      '经常大声练习口语话题。',
    ],
  },
  add_math: {
    code: 'add_math',
    title: 'Additional Mathematics',
    tagline: 'Calculus, logarithms and trigonometry, pushed further.',
    overview:
      'Additional Mathematics extends the core syllabus into calculus, logarithms and advanced trigonometry. This guide builds the techniques and the fluency the exam rewards.',
    image:
      'https://readdy.ai/api/search-image?query=Advanced%20mathematics%20desk%20with%20calculus%20graphs%2C%20scientific%20calculator%20and%20dense%20equations%20in%20a%20notebook%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20academic%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-addmath-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'Differentiation',
        body: [
          'The derivative of xⁿ is nxⁿ⁻¹.',
          'The derivative gives the gradient of a curve at a point.',
          'Set the derivative to zero to find stationary points (maxima and minima).',
        ],
      },
      {
        heading: 'Logarithms and exponentials',
        body: [
          'logₐ(mn) = logₐm + logₐn; logₐ(m/n) = logₐm − logₐn.',
          'logₐ(mⁿ) = n·logₐm.',
          'eˣ and ln x are inverse functions.',
        ],
      },
      {
        heading: 'Trigonometry',
        body: [
          'sin²θ + cos²θ = 1.',
          'Know exact values for 0°, 30°, 45°, 60° and 90°.',
          'The sine and cosine rules solve non-right-angled triangles.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Derivative', definition: 'The rate of change of a function; the gradient.' },
      { term: 'Logarithm', definition: 'The power a base must be raised to give a number.' },
      { term: 'Stationary point', definition: 'A point where the gradient is zero.' },
    ],
    examTips: [
      'Show each differentiation step.',
      'Sketch curves to identify maxima vs minima.',
      'Check trigonometric solutions within the given range.',
    ],
  },
  further_math: {
    code: 'further_math',
    title: 'Further Mathematics',
    tagline: 'Complex numbers, matrices and proof.',
    overview:
      'Further Mathematics explores abstract structures that power higher maths. This guide covers complex numbers, matrices and series, with the rigour the exam demands.',
    image:
      'https://readdy.ai/api/search-image?query=Advanced%20abstract%20mathematics%20scene%20with%20complex%20plane%20diagrams%2C%20matrices%20and%20proof%20sketches%20in%20a%20notebook%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-furthermath-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'Complex numbers',
        body: [
          'The imaginary unit i satisfies i² = −1.',
          'A complex number is written a + bi, where a is the real part.',
          'Multiply complex numbers using FOIL, remembering i² = −1.',
        ],
      },
      {
        heading: 'Matrices',
        body: [
          'The determinant of [[a, b], [c, d]] is ad − bc.',
          'A matrix is singular (no inverse) when its determinant is zero.',
          'Matrix multiplication is not commutative: AB ≠ BA in general.',
        ],
      },
      {
        heading: 'Series and proof',
        body: [
          'The sum of the first n natural numbers is n(n + 1)/2.',
          'An arithmetic series has a constant difference; a geometric series a constant ratio.',
          'Mathematical induction proves a base case and an inductive step.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Modulus', definition: 'The distance of a complex number from the origin.' },
      { term: 'Determinant', definition: 'A value that determines whether a matrix has an inverse.' },
      { term: 'Induction', definition: 'A proof technique using a base case and an inductive step.' },
    ],
    examTips: [
      'Set out proofs with a clear base case and assumption.',
      'Keep complex arithmetic organised to avoid sign errors.',
      'Check whether a matrix is singular before inverting.',
    ],
  },
  psychology: {
    code: 'psychology',
    title: 'Psychology',
    tagline: 'Approaches, classic studies and research methods.',
    overview:
      'Psychology explains behaviour using evidence and theory. This guide covers the main approaches, key studies and research methods, with the evaluation skills the exam rewards.',
    image:
      'https://readdy.ai/api/search-image?query=Psychology%20study%20scene%20with%20brain%20diagram%2C%20notebook%20and%20classic%20experiment%20sketches%20on%20a%20desk%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-psychology-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'Approaches',
        body: [
          'The biological approach links behaviour to genes, brain and hormones.',
          'The behaviourist approach studies observable behaviour and learning.',
          'The cognitive approach focuses on internal mental processes like memory.',
        ],
      },
      {
        heading: 'Key studies',
        body: [
          'Pavlov demonstrated classical conditioning with dogs and a bell.',
          'Skinner showed operant conditioning through reinforcement.',
          'Bandura’s Bobo doll study explored observational learning.',
        ],
      },
      {
        heading: 'Research methods',
        body: [
          'Experiments manipulate a variable to measure an effect.',
          'A correlation shows a relationship but not causation.',
          'Ethics require informed consent, confidentiality and the right to withdraw.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Independent variable', definition: 'The variable the researcher manipulates.' },
      { term: 'Correlation', definition: 'A relationship between two variables, not necessarily causal.' },
      { term: 'Reinforcement', definition: 'A consequence that increases a behaviour.' },
    ],
    examTips: [
      'Name the study, its method and its findings.',
      'Evaluate using GRAVE (generalisability, reliability, etc.).',
      'Link behaviour to the relevant approach.',
    ],
  },
  sociology: {
    code: 'sociology',
    title: 'Sociology',
    tagline: 'Perspectives, structures and key thinkers.',
    overview:
      'Sociology studies how society shapes individuals and groups. This guide covers the main perspectives, social structures and key thinkers, with the analysis the exam requires.',
    image:
      'https://readdy.ai/api/search-image?query=Sociology%20study%20scene%20with%20society%20diagrams%2C%20books%20and%20notes%20on%20a%20desk%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-sociology-hero&orientation=landscape',
    readMinutes: 9,
    sections: [
      {
        heading: 'Perspectives',
        body: [
          'Functionalism sees society as a system of parts working together.',
          'Conflict theory (Marx) focuses on inequality and power.',
          'Symbolic interactionism studies everyday meaning and interaction.',
        ],
      },
      {
        heading: 'Social structures',
        body: [
          'Social stratification is the ranking of groups by wealth, power and status.',
          'Socialisation is the lifelong process of learning norms and values.',
          'Family, education and media are key agents of socialisation.',
        ],
      },
      {
        heading: 'Key thinkers',
        body: [
          'Durkheim studied social solidarity and the functions of institutions.',
          'Weber analysed social action and bureaucracy.',
          'Marx argued society is divided by class conflict.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Socialisation', definition: 'Learning the norms and values of society.' },
      { term: 'Stratification', definition: 'The ranking of groups by wealth, power and status.' },
      { term: 'Norms', definition: 'Shared expectations of behaviour in a society.' },
    ],
    examTips: [
      'Name sociologists and their ideas.',
      'Compare perspectives before concluding.',
      'Use contemporary examples to support points.',
    ],
  },
  eng_lit: {
    code: 'eng_lit',
    title: 'English Literature',
    tagline: 'Techniques, poetry analysis and drama.',
    overview:
      'English Literature is about close reading and clear argument. This guide covers literary techniques, poetry analysis and drama, with the terminology and structure that earn marks.',
    image:
      'https://readdy.ai/api/search-image?query=Literary%20study%20scene%20with%20open%20poetry%20book%2C%20annotated%20pages%20and%20a%20warm%20lamp%20on%20a%20wooden%20desk%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-englit-hero&orientation=landscape',
    readMinutes: 8,
    sections: [
      {
        heading: 'Reading poetry',
        body: [
          'Consider form, structure, rhyme and rhythm, not just meaning.',
          'Explain what imagery suggests and how it shapes the reader’s response, rather than only naming the device.',
          'Analyse sound devices such as alliteration, assonance and sibilance for the effect they create.',
        ],
      },
      {
        heading: 'Prose and the novel',
        body: [
          'Distinguish the narrator’s voice from the writer’s, and judge how reliable that voice is.',
          'Analyse character and setting through language, dialogue and contrast.',
          'Explain how structure — flashbacks, subplots, cyclical endings — develops theme.',
        ],
      },
      {
        heading: 'Drama and Shakespeare',
        body: [
          'Shakespeare used blank verse (unrhymed iambic pentameter) for noble characters and prose for comedy or low status.',
          'Discuss stagecraft, soliloquy, aside and dramatic irony as things an audience watches.',
          'Analyse tragedy through the tragic hero, hamartia and the release of catharsis.',
        ],
      },
      {
        heading: 'Writing about literature',
        body: [
          'Build a thesis and let every paragraph advance it rather than retelling the plot.',
          'Embed short quotations in your own sentences and zoom in on single words.',
          'Use context to support analysis, offer an alternative reading, and resolve the argument in your conclusion.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Simile', definition: 'A comparison using “like” or “as”.' },
      { term: 'Dramatic irony', definition: 'When the audience knows more than a character.' },
      { term: 'Tone', definition: 'The attitude the writer conveys through language.' },
    ],
    examTips: [
      'Embed short quotations in your sentences.',
      'Always explain the effect on the reader.',
      'Plan a clear line of argument before writing.',
    ],
  },
  global_perspectives: {
    code: 'global_perspectives',
    title: 'Global Perspectives',
    tagline: 'Analysing global issues and evaluating viewpoints.',
    overview:
      'Global Perspectives develops the skills to analyse issues that cross borders and to evaluate different viewpoints. This guide covers global issues, sustainability and source evaluation.',
    image:
      'https://readdy.ai/api/search-image?query=Global%20perspectives%20study%20scene%20with%20world%20map%2C%20globe%2C%20newspapers%20and%20notes%20on%20a%20desk%2C%20soft%20natural%20light%2C%20clean%20neutral%20background%2C%20editorial%20aesthetic%20with%20shallow%20depth%20of%20field&width=1200&height=600&seq=guide-global-hero&orientation=landscape',
    readMinutes: 8,
    sections: [
      {
        heading: 'Understanding global issues',
        body: [
          'A global issue affects multiple countries and requires cooperation.',
          'Examples include climate change, poverty and migration.',
          'Consider the local, national and global dimensions of an issue.',
        ],
      },
      {
        heading: 'Evaluating perspectives',
        body: [
          'Different groups hold different viewpoints based on their interests and values.',
          'Weigh evidence for and against before reaching a conclusion.',
          'Check the reliability and bias of your sources.',
        ],
      },
      {
        heading: 'Building an argument',
        body: [
          'State a clear claim, support it with evidence, and explain the reasoning.',
          'Acknowledge counter-arguments to strengthen your position.',
          'Conclude by synthesising the different perspectives you considered.',
        ],
      },
    ],
    keyTerms: [
      { term: 'Globalisation', definition: 'The growing interconnection of countries and economies.' },
      { term: 'Bias', definition: 'A one-sided or unfair perspective in a source.' },
      { term: 'Sustainability', definition: 'Meeting needs without compromising the future.' },
    ],
    examTips: [
      'Evaluate sources for origin, purpose and bias.',
      'Balance perspectives before concluding.',
      'Use specific, current examples.',
    ],
  },
};

// The subjects rebuilt on the unit → chapter structure publish a guide that
// follows their four units, so the overview a student reads matches the
// chapters they actually see in the learning hub.
const UNIT_GUIDE_SECTIONS: Record<string, GuideSection[]> = {
  history: [
    {
      heading: 'Peacemaking and the League of Nations',
      body: [
        'The Treaty of Versailles blamed Germany through Article 231, limited its armed forces, removed territory and colonies, and imposed reparations.',
        'The League worked through an Assembly of equal votes and a Council of great powers, but the USA never joined and it had no army of its own.',
        'The Manchurian and Abyssinian crises showed that economic sanctions could not stop a determined great power.',
      ],
    },
    {
      heading: 'The Road to War and the Cold War',
      body: [
        'Hitler\u2019s aims were to overturn Versailles, unite German speakers and win Lebensraum; appeasement met each step until Poland in 1939.',
        'The Cold War grew from ideological division and from the Yalta and Potsdam settlements, which left Germany and Europe divided.',
        'Containment was tested in Korea, Cuba and Vietnam, and each case revealed the limits of what force could achieve.',
      ],
    },
    {
      heading: 'Germany, 1918\u201345',
      body: [
        'The Weimar Republic survived invasion, hyperinflation and the Munich Putsch, then stabilised through the Dawes Plan and Stresemann\u2019s diplomacy.',
        'The Depression destroyed that stability, and the Reichstag Fire and Enabling Act turned Nazi electoral support into dictatorship.',
        'The regime combined terror through the SS and Gestapo with consent built by propaganda and the Hitler Youth.',
      ],
    },
    {
      heading: 'Russia, 1905\u201341',
      body: [
        'The 1905 Revolution failed because the army stayed loyal and the October Manifesto split the opposition.',
        'War, food shortages and the loss of army loyalty brought down Tsardom in February 1917, and the Bolsheviks seized power in October.',
        'Stalin used the General Secretaryship, socialism in one country and then the Five-Year Plans, collectivisation and the purges to build a totalitarian state.',
      ],
    },
  ],
  art: [
    {
      heading: 'Recording and researching',
      body: [
        'Recording means drawing from primary sources, measuring proportion before adding tone and detail.',
        'Each medium behaves differently, so testing pencil, charcoal and paint shows exploration rather than repetition.',
        'Research into artists counts only when it is analysed and connected to your own intentions.',
      ],
    },
    {
      heading: 'Exploring ideas and composition',
      body: [
        'Composition arranges line, shape, form, tone, texture and space using balance, contrast and emphasis.',
        'Colour choices should be justified: complementary colours create tension, analogous colours create harmony.',
        'Development is a visible sequence of studies that refine one idea rather than a set of unrelated outcomes.',
      ],
    },
    {
      heading: 'Areas of study',
      body: [
        'Painting and related media are assessed on layering, colour and composition.',
        'Graphic communication is judged on clarity, typography and visual hierarchy.',
        'Three-dimensional design and photography depend on form, structure, light and viewpoint.',
      ],
    },
    {
      heading: 'Presenting and evaluating',
      body: [
        'The portfolio is marked on the whole journey, so select work that shows progression and discard repetition.',
        'The externally set assignment rewards preparation: record, explore and develop before the timed session.',
        'Evaluation judges your work against your stated intentions and the assessment objectives, ending with a specific next step.',
      ],
    },
  ],
  add_math: [
    {
      heading: 'Functions and quadratics',
      body: [
        'A function maps each input in its domain to one output, and an inverse exists only for one-to-one functions.',
        'Completing the square reveals the turning point, and the discriminant b\u00b2 \u2212 4ac determines how many real roots exist.',
        'Simultaneous equations, including one linear and one quadratic, are solved by substitution or elimination.',
      ],
    },
    {
      heading: 'Algebra and logarithms',
      body: [
        'Index laws and surd simplification underpin almost every later topic.',
        'The factor and remainder theorems turn polynomial division into evaluation.',
        'Logarithm laws convert exponential equations into linear ones, and ln is the logarithm to base e.',
      ],
    },
    {
      heading: 'Geometry and trigonometry',
      body: [
        'Gradient, midpoint and perpendicularity drive straight-line geometry.',
        'In radians, arc length is r\u03b8 and sector area is \u00bdr\u00b2\u03b8 \u2014 set your calculator to radians first.',
        'Sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1, the sine and cosine rules, and \u00bdab sin C cover non-right-angled triangles.',
      ],
    },
    {
      heading: 'Counting, series, vectors and calculus',
      body: [
        'Permutations count arrangements where order matters; combinations count selections where it does not.',
        'Arithmetic series add a constant difference, geometric series multiply by a constant ratio.',
        'Differentiation gives gradients and stationary points, while integration reverses it to find areas.',
      ],
    },
  ],
  further_math: [
    {
      heading: 'Further Pure 1',
      body: [
        'Roots and coefficients are linked by the sum and product relationships for quadratics and cubics.',
        'The method of differences sums series by cancelling consecutive terms.',
        'Matrices, polar coordinates, three-dimensional vectors and proof by induction complete the paper.',
      ],
    },
    {
      heading: 'Further Pure 2',
      body: [
        'Hyperbolic functions mirror the circular identities, with cosh\u00b2x \u2212 sinh\u00b2x = 1.',
        'Maclaurin series, reduction formulae and improper integrals extend differentiation and integration.',
        'De Moivre\u2019s theorem handles powers and roots of complex numbers; second-order equations need a complementary function plus a particular integral.',
      ],
    },
    {
      heading: 'Further Mechanics',
      body: [
        'Projectiles separate into constant horizontal velocity and vertical acceleration g.',
        'Rigid-body equilibrium needs both zero resultant force and zero resultant moment.',
        'Circular motion requires mv\u00b2/r towards the centre, while Hooke\u2019s law governs elastic strings and springs.',
      ],
    },
    {
      heading: 'Further Probability and Statistics',
      body: [
        'A density function integrates to 1, and E(X) and Var(X) come from integrating x f(x) and x\u00b2 f(x).',
        'Confidence intervals and hypothesis tests use the normal or t distribution depending on whether \u03c3 is known.',
        'Chi-squared, non-parametric tests and probability generating functions extend inference beyond the normal model.',
      ],
    },
  ],
  psychology: [
    {
      heading: 'Approaches, issues and debates',
      body: [
        'Biological explanations use genes, neurotransmitters and brain structure; cognitive explanations use schemas and processing.',
        'Learning explanations use conditioning and observation, and the social approach adds group identity and norms.',
        'Debates over nature and nurture, determinism and free will, culture bias and reductionism decide how far each explanation holds.',
      ],
    },
    {
      heading: 'Research methods',
      body: [
        'Experiments manipulate an independent variable and measure a dependent variable, with designs chosen to control bias.',
        'Observations, questionnaires, interviews and case studies answer questions experiments cannot address.',
        'Validity, reliability, representativeness and ethics decide what the data can support.',
      ],
    },
    {
      heading: 'Clinical and health psychology',
      body: [
        'Schizophrenia is explained through the dopamine hypothesis and family environment, and treated with antipsychotics and therapy.',
        'Depression and bipolar disorder involve negative schemas as well as neurotransmitter activity.',
        'Stress, pain perception and adherence show how psychology shapes physical health outcomes.',
      ],
    },
    {
      heading: 'Organisational and consumer psychology',
      body: [
        'Herzberg separates hygiene factors that prevent dissatisfaction from motivators that create satisfaction.',
        'Leadership style and group processes such as groupthink and social loafing shape performance.',
        'Consumer decisions rely on heuristics, and advertising exploits anchoring, social proof and scarcity.',
      ],
    },
  ],
  sociology: [
    {
      heading: 'Socialisation, identity and research methods',
      body: [
        'Primary socialisation happens in the family, with secondary socialisation continuing through school, peers and media.',
        'Social control works formally through laws and informally through the reactions of those around us.',
        'Primary and secondary data, and the criteria of validity, reliability and representativeness, decide how much research can support.',
      ],
    },
    {
      heading: 'The family',
      body: [
        'Functionalists stress the functions the family performs; Marxists stress inequality; feminists stress patriarchy.',
        'Family diversity includes lone-parent, reconstituted, cohabiting, same-sex and beanpole families.',
        'Gender and age shape roles within the home, producing the dual burden and the triple shift.',
      ],
    },
    {
      heading: 'Education',
      body: [
        'Functionalism sees education creating solidarity, while Marxism sees it reproducing class inequality.',
        'Material deprivation, cultural factors and labelling all help explain differences in achievement.',
        'Policy from the tripartite system through comprehensivisation to marketisation has aimed at mobility with mixed results.',
      ],
    },
    {
      heading: 'Globalisation and development',
      body: [
        'Globalisation intensifies economic and cultural connections, with transnational corporations at its centre.',
        'Modernisation and dependency theory give opposing accounts of why some countries remain poor.',
        'Poverty, migration, media and religion show how global forces reshape local identities.',
      ],
    },
  ],
  global_perspectives: [
    {
      heading: 'Research and critical thinking',
      body: [
        'A global issue affects several countries and requires cooperation beyond a single government.',
        'Primary and secondary sources, and quantitative and qualitative data, serve different purposes.',
        'Arguments consist of claims, evidence, reasoning and often unstated assumptions worth exposing.',
      ],
    },
    {
      heading: 'The written paper',
      body: [
        'Judge sources on their provenance, purpose and audience before trusting their content.',
        'Structure responses around a thesis, with each paragraph making one point supported by evidence.',
        'A conclusion must state a judgement, justify it with the evidence discussed, and acknowledge its limits.',
      ],
    },
    {
      heading: 'The individual report',
      body: [
        'Choose an approved topic and frame a research question that is focused, answerable and arguable.',
        'Analyse the issue at local, national and global scales, since each reveals different causes and stakeholders.',
        'Reference every factual claim, and never paraphrase a source without attribution.',
      ],
    },
    {
      heading: 'The team project and global topics',
      body: [
        'The team project is assessed on both the outcome and the evidence of how the team worked together.',
        'Sustainability topics such as biodiversity loss, water scarcity and energy connect environment to development.',
        'Poverty, inequality and human rights are examined through competing perspectives and named examples.',
      ],
    },
  ],
};

const UNIT_GUIDE_OVERVIEWS: Record<string, string> = {
  history:
    'History rewards causal reasoning as much as knowledge. This guide follows the Cambridge IGCSE 0470 shape \u2014 peacemaking and the League, the road to war and the Cold War, then the depth studies on Germany and Russia \u2014 and shows how to use evidence to reach a judgement.',
  art:
    'Art & Design is assessed on how you record, explore, develop and present ideas. This guide follows the Cambridge IGCSE 0400 structure: recording and researching, exploring composition and colour, the areas of study, then the portfolio and externally set assignment.',
  add_math:
    'Additional Mathematics extends the core syllabus into functions, logarithms, circular measure, vectors and calculus. This guide follows the Cambridge IGCSE 0606 content overview, with the exact results and methods examiners award marks for.',
  further_math:
    'Further Mathematics rewards precision across four demanding papers. This guide follows Cambridge A Level 9231: Further Pure 1 and 2, Further Mechanics, and Further Probability and Statistics, with the standard results and proof structures you need.',
  psychology:
    'Psychology explains behaviour through competing approaches and tests those explanations with research. This guide follows Cambridge A Level 9990: approaches, issues and debates, research methods, then clinical, health, organisational and consumer psychology.',
  sociology:
    'Sociology asks how society shapes individuals and how groups reproduce inequality. This guide follows Cambridge A Level 9699: socialisation, identity and research methods, the family, education, then globalisation and development.',
  global_perspectives:
    'Global Perspectives is assessed on thinking, not recall. This guide follows the Cambridge IGCSE 0457 structure: research and critical thinking, the written paper, the individual report, then the team project and the global topics.',
};

Object.entries(UNIT_GUIDE_SECTIONS).forEach(([code, sections]) => {
  const guide = GUIDES[code];
  if (guide) guide.sections = sections;
});

Object.entries(UNIT_GUIDE_OVERVIEWS).forEach(([code, overview]) => {
  const guide = GUIDES[code];
  if (guide) guide.overview = overview;
});

export function getGuide(code: string): StudyGuide | undefined {
  return GUIDES[code];
}