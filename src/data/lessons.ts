import { businessLesson } from './business0450';
import { mathLesson } from './mathEdexcel';
import { mandarinLesson } from './mandarin';
import { scienceLesson } from './science';
import { appliedLesson } from './applied';

export type LessonSection = {
  heading: string;
  points: string[];
};

export type Lesson = {
  code: string;
  title: string;
  intro: string;
  sections: LessonSection[];
};

// Reference material + key concepts for every subject. Each lesson is a short,
// self-contained study session that ends with a quiz (see src/data/questions.ts).
export const lessons: Record<string, Lesson> = {
  english: {
    code: 'english',
    title: 'English Language',
    intro:
      'This session covers the core skills tested in IGCSE English Language: reading comprehension, summary writing, and directed writing. Focus on accuracy, structure, and clarity.',
    sections: [
      {
        heading: 'Reading comprehension',
        points: [
          'Identify the writer\u2019s purpose, tone, and audience before answering.',
          'Use your own words where the question asks you to paraphrase \u2014 avoid copying directly.',
          'Back every point with a short quotation or close reference to the text.',
          'Manage time: read once for gist, then re-read the relevant paragraph for detail.',
        ],
      },
      {
        heading: 'Summary writing',
        points: [
          'Underline only the points that answer the specific question, not everything.',
          'Write in continuous prose, not bullet points, unless told otherwise.',
          'Stay within the word limit \u2014 aim for about 90% of the maximum.',
          'Use a range of linking words to connect ideas smoothly.',
        ],
      },
      {
        heading: 'Directed writing',
        points: [
          'Match your register and format to the task (letter, article, speech, report).',
          'Plan a clear structure: opening, developed paragraphs, and a conclusion.',
          'Vary sentence length and use precise vocabulary for a higher mark.',
          'Proofread for spelling, punctuation, and subject-verb agreement.',
        ],
      },
    ],
  },
  mandarin: {
    code: 'mandarin',
    title: 'Chinese (Mandarin)',
    intro:
      'This session builds the four skills assessed in Mandarin: listening, reading, speaking, and writing. Pay close attention to tones and character accuracy.',
    sections: [
      {
        heading: 'Pinyin and tones',
        points: [
          'Mandarin has four tones plus a neutral tone \u2014 tone changes the meaning.',
          'Practise minimal pairs like m\u0101 (mother) vs m\u01ce (horse).',
          'Write tone marks on the correct vowel and keep pinyin and characters consistent.',
        ],
      },
      {
        heading: 'Characters and radicals',
        points: [
          'Recognise common radicals (\u8a00, \u6c34, \u6728) to guess meaning and pronunciation.',
          'Practise stroke order \u2014 correct order improves memory and legibility.',
          'Learn characters in words and phrases, not in isolation.',
        ],
      },
      {
        heading: 'Common structures',
        points: [
          'Master basic patterns: subject + verb + object, and \u628a (b\u01ce) sentences.',
          'Use measure words correctly: \u4e2a, \u672c, \u5f20, \u6761.',
          'Practise question forms with \u5417 (ma), \u4ec0\u4e48 (sh\u00e9nme), and \u54ea (n\u01ce).',
        ],
      },
    ],
  },
  math: {
    code: 'math',
    title: 'Mathematics',
    intro:
      'This session revises the core number, algebra, geometry, statistics and calculus skills tested across IGCSE Mathematics, grouped by topic.',
    sections: [
      {
        heading: 'Number & Arithmetic',
        points: [
          'Use place value, negative numbers and the four operations confidently.',
          'Convert between fractions, decimals and percentages, including recurring decimals.',
          'Write large and small numbers in standard form a \u00d7 10\u207f where 1 \u2264 a < 10.',
          'Calculate upper and lower bounds from a value rounded to a given accuracy.',
          'Apply the rules of indices, including negative and fractional powers.',
        ],
      },
      {
        heading: 'Ratio & Proportion',
        points: [
          'Simplify ratios and divide a quantity into a given ratio.',
          'Solve direct proportion problems using the unitary method.',
          'Recognise and solve inverse proportion, where y \u221d 1/x\u207f.',
          'Use scale factors in recipes, maps and similar figures.',
        ],
      },
      {
        heading: 'Percentages & Finance',
        points: [
          'Find a percentage of an amount and express one quantity as a percentage of another.',
          'Calculate percentage increase and decrease, including compound interest.',
          'Work out reverse percentages to find the original amount.',
          'Solve profit, loss and VAT problems using multipliers.',
        ],
      },
      {
        heading: 'Algebraic Expressions & Factorisation',
        points: [
          'Expand and simplify expressions, including double brackets.',
          'Factorise by taking out a common factor and factorising quadratics.',
          'Simplify algebraic fractions and use the laws of indices.',
          'Rearrange formulae to change the subject, including when the subject appears twice.',
        ],
      },
      {
        heading: 'Simultaneous Equations',
        points: [
          'Solve two linear simultaneous equations by elimination or substitution.',
          'Solve a linear and a quadratic equation simultaneously.',
          'Set up simultaneous equations from a worded or geometric problem.',
          'Check your solution by substituting back into both equations.',
        ],
      },
      {
        heading: 'Quadratic Equations & Graphs',
        points: [
          'Solve quadratic equations by factorising, completing the square and using the formula.',
          'Find the turning point of a quadratic by completing the square.',
          'Sketch quadratic graphs, showing intercepts, roots and the line of symmetry.',
          'Use the discriminant to determine the number of real roots.',
        ],
      },
      {
        heading: 'Inequalities & Calculus',
        points: [
          'Solve linear inequalities, reversing the sign when multiplying or dividing by a negative.',
          'Solve quadratic inequalities using a sketch of the curve.',
          'Find the gradient of a curve by differentiating.',
          'Locate stationary points by solving dy/dx = 0.',
        ],
      },
      {
        heading: 'Pythagoras, Trigonometry & Geometry',
        points: [
          'Use Pythagoras\u2019 theorem to find missing sides in right-angled triangles.',
          'Use SOHCAHTOA to find missing sides and angles.',
          'Use the sine and cosine rules and area = \u00bdab sin C for non-right-angled triangles.',
          'Use polygon angle facts, including the interior angle sum (n \u2212 2) \u00d7 180\u00b0.',
        ],
      },
      {
        heading: 'Circles, Sectors & Volume',
        points: [
          'Calculate the area and circumference of a circle.',
          'Find the arc length and area of a sector as a fraction of 360\u00b0.',
          'Find the volume and surface area of prisms, cylinders, spheres and cones.',
          'Give answers to a sensible degree of accuracy and include the correct units.',
        ],
      },
      {
        heading: 'Statistics & Probability',
        points: [
          'Find the mean, median, mode and range of data sets and frequency tables.',
          'Estimate the mean from grouped data using midpoints.',
          'Draw and use probability trees, including without replacement.',
          'Use the fact that the probabilities of all outcomes sum to 1.',
        ],
      },
      {
        heading: 'Transformations, Vectors & Sequences',
        points: [
          'Describe and perform translations, rotations, reflections and enlargements.',
          'Use similar shapes and the scale factor for length, area and volume.',
          'Find the nth term and the sum of arithmetic sequences and series.',
          'Add, subtract and find the magnitude of vectors.',
        ],
      },
    ],
  },
  physics: {
    code: 'physics',
    title: 'Physics',
    intro:
      'This session reviews core mechanics, waves, and electricity concepts that appear regularly in IGCSE Physics papers.',
    sections: [
      {
        heading: 'Forces and motion',
        points: [
          'Speed = distance \u00f7 time; acceleration = change in velocity \u00f7 time.',
          'Newton\u2019s laws: an object stays at rest or in motion unless a resultant force acts; F = ma.',
          'Weight is a force: W = mg, where g \u2248 10 m/s\u00b2 on Earth.',
          'Momentum = mass \u00d7 velocity, and is conserved in collisions.',
        ],
      },
      {
        heading: 'Energy',
        points: [
          'Energy is conserved \u2014 it is transferred, never created or destroyed.',
          'Kinetic energy = \u00bd mv\u00b2; gravitational potential energy = mgh.',
          'Work done = force \u00d7 distance moved in the direction of the force.',
          'Efficiency = useful energy output \u00f7 total energy input.',
        ],
      },
      {
        heading: 'Waves and electricity',
        points: [
          'Wave speed = frequency \u00d7 wavelength (v = f\u03bb).',
          'Current is the rate of flow of charge; voltage is energy per unit charge.',
          'Ohm\u2019s law: V = IR for a resistor at constant temperature.',
          'In a series circuit current is the same everywhere; in parallel voltage is the same.',
        ],
      },
    ],
  },
  chemistry: {
    code: 'chemistry',
    title: 'Chemistry',
    intro:
      'This session covers atomic structure, the periodic table, and basic chemical reactions \u2014 the building blocks of IGCSE Chemistry.',
    sections: [
      {
        heading: 'Atomic structure',
        points: [
          'An atom has a nucleus of protons and neutrons, surrounded by electrons.',
          'Atomic number = number of protons; mass number = protons + neutrons.',
          'Electrons fill shells: 2, then 8, then 8.',
          'Isotopes have the same number of protons but different numbers of neutrons.',
        ],
      },
      {
        heading: 'The periodic table',
        points: [
          'Elements in the same group have similar chemical properties.',
          'Group 1 are reactive alkali metals; Group 7 are reactive halogens.',
          'Group 0 (noble gases) are unreactive because their outer shell is full.',
        ],
      },
      {
        heading: 'Reactions and equations',
        points: [
          'Balance chemical equations so the number of each atom is equal on both sides.',
          'Acids react with metals to produce a salt and hydrogen gas.',
          'Neutralisation: acid + alkali \u2192 salt + water.',
          'The pH scale runs 0\u201314; 7 is neutral, below 7 acidic, above 7 alkaline.',
        ],
      },
    ],
  },
  biology: {
    code: 'biology',
    title: 'Biology',
    intro:
      'This session reviews cell biology, human body systems, and ecology \u2014 key areas for IGCSE Biology.',
    sections: [
      {
        heading: 'Cells',
        points: [
          'Animal cells have a nucleus, cytoplasm, cell membrane, and mitochondria.',
          'Plant cells also have a cell wall, chloroplasts, and a permanent vacuole.',
          'The nucleus controls the cell and contains DNA; mitochondria release energy.',
          'Diffusion moves particles from high to low concentration \u2014 no energy needed.',
        ],
      },
      {
        heading: 'Human body systems',
        points: [
          'The heart pumps blood; arteries carry blood away, veins return it.',
          'Breathing brings oxygen in and removes carbon dioxide via the lungs.',
          'Digestion breaks food into small, soluble molecules absorbed in the small intestine.',
          'Enzymes are biological catalysts \u2014 each works best at a specific pH and temperature.',
        ],
      },
      {
        heading: 'Ecology',
        points: [
          'Photosynthesis: carbon dioxide + water \u2192 glucose + oxygen (using light energy).',
          'A food chain shows energy transfer; energy is lost at each trophic level.',
          'Respiration releases energy from glucose; aerobic respiration uses oxygen.',
        ],
      },
    ],
  },
  business: businessLesson,
  business_legacy: {
    code: 'business',
    title: 'Business Studies',
    intro:
      'This session introduces the key business concepts: types of business, finance, and marketing.',
    sections: [
      {
        heading: 'Types of business',
        points: [
          'A sole trader has one owner; a partnership has two or more sharing profits and liability.',
          'A private limited company (Ltd) has shareholders with limited liability.',
          'Primary sector extracts raw materials; secondary manufactures; tertiary provides services.',
        ],
      },
      {
        heading: 'Finance',
        points: [
          'Revenue = price \u00d7 quantity sold; profit = revenue \u2212 total costs.',
          'Fixed costs do not change with output (e.g. rent); variable costs do (e.g. materials).',
          'Break-even is where total revenue equals total costs.',
          'Cash flow is the movement of money in and out \u2014 a shortage can cause failure even with profit.',
        ],
      },
      {
        heading: 'Marketing',
        points: [
          'The marketing mix is the 4 Ps: Product, Price, Place, Promotion.',
          'Market research can be primary (new data) or secondary (existing data).',
          'Segmentation divides the market into groups with similar needs.',
        ],
      },
    ],
  },
  economics: {
    code: 'economics',
    title: 'Economics',
    intro:
      'This session covers scarcity, supply and demand, and the role of government \u2014 the core of IGCSE Economics.',
    sections: [
      {
        heading: 'The basic economic problem',
        points: [
          'Scarcity means limited resources and unlimited wants, forcing choices.',
          'Opportunity cost is the next best alternative given up when a choice is made.',
          'The factors of production are land, labour, capital, and enterprise.',
        ],
      },
      {
        heading: 'Supply and demand',
        points: [
          'Demand falls as price rises; supply rises as price rises.',
          'Equilibrium price is where quantity demanded equals quantity supplied.',
          'A shift in demand (not just price) is caused by income, tastes, or substitutes.',
          'Elasticity measures how responsive quantity is to a change in price.',
        ],
      },
      {
        heading: 'Government and the economy',
        points: [
          'Inflation is a general rise in the price level over time.',
          'Unemployment is the share of the labour force without work but seeking it.',
          'Taxes and government spending are tools of fiscal policy; interest rates are monetary policy.',
        ],
      },
    ],
  },
  dt: {
    code: 'dt',
    title: 'Design & Technology',
    intro:
      'This session reviews materials, manufacturing processes, and design principles for IGCSE Design & Technology.',
    sections: [
      {
        heading: 'Materials',
        points: [
          'Natural timbers (e.g. oak) come from trees; manufactured boards (e.g. MDF) are composite.',
          'Thermoplastics can be reheated and reshaped; thermosets cannot.',
          'Ferrous metals contain iron (e.g. steel); non-ferrous do not (e.g. aluminium).',
        ],
      },
      {
        heading: 'Manufacturing processes',
        points: [
          'Casting pours molten material into a mould; injection moulding forces molten plastic in.',
          'CNC machines follow computer code for accurate, repeatable cutting.',
          '3D printing builds an object layer by layer \u2014 great for prototypes.',
        ],
      },
      {
        heading: 'Design principles',
        points: [
          'The design process: research, specification, ideas, development, and evaluation.',
          'Ergonomics is designing for human comfort and safe use.',
          'Sustainability means using fewer resources and recyclable materials.',
        ],
      },
    ],
  },
  cs: {
    code: 'cs',
    title: 'Computer Science',
    intro:
      'This session covers binary, data structures, and programming logic \u2014 the essentials of IGCSE Computer Science.',
    sections: [
      {
        heading: 'Number systems',
        points: [
          'Computers use binary (0 and 1); each digit is a bit, eight bits are a byte.',
          'Convert binary to decimal by adding the place values of each 1.',
          'Hexadecimal (base 16) is a compact way to write binary.',
        ],
      },
      {
        heading: 'Data structures',
        points: [
          'A stack is Last-In-First-Out (LIFO); a queue is First-In-First-Out (FIFO).',
          'An array stores items of the same type in contiguous memory.',
          'A record combines fields of different types into one structure.',
        ],
      },
      {
        heading: 'Programming and algorithms',
        points: [
          'Sequence, selection (if), and iteration (loops) are the three building blocks.',
          'Pseudocode describes an algorithm without strict syntax.',
          'A linear search checks each item; a binary search needs a sorted list.',
          'Time complexity describes how runtime grows with input size.',
        ],
      },
    ],
  },
  accounting: {
    code: 'accounting',
    title: 'Accounting',
    intro:
      'This session introduces the accounting equation, double-entry bookkeeping, and financial statements.',
    sections: [
      {
        heading: 'The accounting equation',
        points: [
          'Assets = Liabilities + Equity (Capital).',
          'Assets are what the business owns; liabilities are what it owes.',
          'Every transaction affects at least two accounts \u2014 this is double entry.',
        ],
      },
      {
        heading: 'Double entry',
        points: [
          'Debits increase assets and expenses; credits increase liabilities, equity, and income.',
          'For every debit there is an equal credit.',
          'The trial balance lists all debit and credit balances to check they match.',
        ],
      },
      {
        heading: 'Financial statements',
        points: [
          'The income statement shows profit = revenue \u2212 expenses over a period.',
          'The statement of financial position shows assets, liabilities, and capital at a point in time.',
          'Depreciation spreads the cost of a non-current asset over its useful life.',
        ],
      },
    ],
  },
  geography: {
    code: 'geography',
    title: 'Geography',
    intro:
      'This session covers physical geography, human geography, and the links between people and the environment.',
    sections: [
      {
        heading: 'Physical geography',
        points: [
          'Plate tectonics explains earthquakes, volcanoes, and mountain building.',
          'Rivers erode, transport, and deposit material as they flow.',
          'Weather is short-term; climate is the average weather over 30+ years.',
        ],
      },
      {
        heading: 'Human geography',
        points: [
          'Urbanisation is the growth in the proportion of people living in towns and cities.',
          'Push factors drive people from rural areas; pull factors attract them to cities.',
          'Population structure can be shown in a population pyramid.',
        ],
      },
      {
        heading: 'People and environment',
        points: [
          'Climate change is driven by rising greenhouse gas emissions.',
          'Sustainability balances meeting needs today with protecting the future.',
          'Development is often measured by the Human Development Index (HDI).',
        ],
      },
    ],
  },
  history: {
    code: 'history',
    title: 'History',
    intro:
      'This session reviews the causes and consequences of major 20th-century events and how to analyse sources.',
    sections: [
      {
        heading: 'World War I',
        points: [
          'Long-term causes include alliances, militarism, imperialism, and nationalism.',
          'The assassination of Archduke Franz Ferdinand in 1914 was the trigger.',
          'Trench warfare on the Western Front led to a long war of attrition.',
        ],
      },
      {
        heading: 'World War II',
        points: [
          'Hitler\u2019s invasion of Poland in 1939 triggered war in Europe.',
          'Appeasement failed to prevent German aggression.',
          'The war in Europe ended in May 1945; in the Pacific in August 1945.',
        ],
      },
      {
        heading: 'Source analysis',
        points: [
          'Consider the origin, purpose, and audience of a source.',
          'Check reliability by comparing sources and weighing bias.',
          'Use the source\u2019s own details as evidence to support your answer.',
        ],
      },
    ],
  },
  art: {
    code: 'art',
    title: 'Art & Design',
    intro:
      'This session covers colour theory, composition, and key art movements for IGCSE Art & Design.',
    sections: [
      {
        heading: 'Colour theory',
        points: [
          'Primary colours are red, yellow, and blue; secondary colours mix two primaries.',
          'Complementary colours sit opposite on the colour wheel and create contrast.',
          'Warm colours advance; cool colours recede.',
        ],
      },
      {
        heading: 'Composition',
        points: [
          'The rule of thirds places key elements off-centre for balance.',
          'Perspective creates the illusion of depth and distance.',
          'Contrast, balance, and emphasis guide the viewer\u2019s eye.',
        ],
      },
      {
        heading: 'Art movements',
        points: [
          'Impressionism used visible brushstrokes to capture light and movement.',
          'Cubism (Picasso) broke objects into geometric shapes and multiple viewpoints.',
          'Surrealism explored dreams and the unconscious mind.',
        ],
      },
    ],
  },
  add_math: {
    code: 'add_math',
    title: 'Additional Mathematics',
    intro:
      'This session revises differentiation, logarithms, and trigonometry \u2014 the core of IGCSE Additional Mathematics.',
    sections: [
      {
        heading: 'Differentiation',
        points: [
          'The derivative of x\u207f is nx\u207f\u207b\u00b9.',
          'The derivative gives the gradient of a curve at a point.',
          'Set the derivative to zero to find stationary points (maxima/minima).',
        ],
      },
      {
        heading: 'Logarithms and exponentials',
        points: [
          'log\u2090(mn) = log\u2090m + log\u2090n; log\u2090(m/n) = log\u2090m \u2212 log\u2090n.',
          'log\u2090(m\u207f) = n\u00b7log\u2090m.',
          'e\u02e3 and ln x are inverse functions.',
        ],
      },
      {
        heading: 'Trigonometry',
        points: [
          'sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1.',
          'Know exact values for 0\u00b0, 30\u00b0, 45\u00b0, 60\u00b0, 90\u00b0.',
          'The sine and cosine rules solve non-right-angled triangles.',
        ],
      },
    ],
  },
  further_math: {
    code: 'further_math',
    title: 'Further Mathematics',
    intro:
      'This session covers complex numbers, matrices, and series for A Level Further Mathematics.',
    sections: [
      {
        heading: 'Complex numbers',
        points: [
          'The imaginary unit i satisfies i\u00b2 = \u22121.',
          'A complex number is written a + bi, where a is the real part.',
          'Multiply complex numbers using FOIL, remembering i\u00b2 = \u22121.',
        ],
      },
      {
        heading: 'Matrices',
        points: [
          'The determinant of [[a,b],[c,d]] is ad \u2212 bc.',
          'A matrix is singular (no inverse) when its determinant is zero.',
          'Matrix multiplication is not commutative: AB \u2260 BA in general.',
        ],
      },
      {
        heading: 'Series',
        points: [
          'The sum of the first n natural numbers is n(n+1)/2.',
          'An arithmetic series has a constant difference; geometric has a constant ratio.',
          'The sum to infinity of a geometric series with |r| < 1 is a/(1\u2212r).',
        ],
      },
    ],
  },
  psychology: {
    code: 'psychology',
    title: 'Psychology',
    intro:
      'This session introduces key approaches, research methods, and classic studies in Psychology.',
    sections: [
      {
        heading: 'Approaches',
        points: [
          'The biological approach links behaviour to genes, brain, and hormones.',
          'The behaviourist approach studies observable behaviour and learning.',
          'The cognitive approach focuses on internal mental processes like memory.',
        ],
      },
      {
        heading: 'Key studies',
        points: [
          'Pavlov demonstrated classical conditioning with dogs and a bell.',
          'Skinner showed operant conditioning through reinforcement.',
          'Bandura\u2019s Bobo doll study explored observational learning.',
        ],
      },
      {
        heading: 'Research methods',
        points: [
          'Experiments manipulate a variable to measure an effect.',
          'A correlation shows a relationship but not causation.',
          'Ethics require informed consent, confidentiality, and the right to withdraw.',
        ],
      },
    ],
  },
  sociology: {
    code: 'sociology',
    title: 'Sociology',
    intro:
      'This session covers sociological perspectives, social structures, and key thinkers.',
    sections: [
      {
        heading: 'Perspectives',
        points: [
          'Functionalism sees society as a system of parts working together.',
          'Conflict theory (Marx) focuses on inequality and power.',
          'Symbolic interactionism studies everyday meaning and interaction.',
        ],
      },
      {
        heading: 'Social structures',
        points: [
          'Social stratification is the ranking of groups by wealth, power, and status.',
          'Socialisation is the lifelong process of learning norms and values.',
          'Family, education, and media are key agents of socialisation.',
        ],
      },
      {
        heading: 'Key thinkers',
        points: [
          'Durkheim studied social solidarity and the functions of institutions.',
          'Weber analysed social action and bureaucracy.',
          'Marx argued society is divided by class conflict.',
        ],
      },
    ],
  },
  eng_lit: {
    code: 'eng_lit',
    title: 'English Literature',
    intro:
      'This session covers literary techniques, poetry analysis, and drama \u2014 the core of IGCSE English Literature.',
    sections: [
      {
        heading: 'Literary techniques',
        points: [
          'A simile compares using \u201clike\u201d or \u201cas\u201d; a metaphor states one thing is another.',
          'Personification gives human qualities to objects or ideas.',
          'Imagery appeals to the senses to create a vivid picture.',
        ],
      },
      {
        heading: 'Poetry analysis',
        points: [
          'Consider form, structure, rhyme, and rhythm, not just meaning.',
          'Identify the speaker\u2019s voice and the poem\u2019s tone.',
          'Link language choices to the overall theme or effect.',
        ],
      },
      {
        heading: 'Drama',
        points: [
          'Shakespeare used blank verse (unrhymed iambic pentameter).',
          'Stage directions reveal character and setting.',
          'Dramatic irony is when the audience knows more than a character.',
        ],
      },
    ],
  },
  global_perspectives: {
    code: 'global_perspectives',
    title: 'Global Perspectives',
    intro:
      'This session develops skills in analysing global issues, evaluating perspectives, and building arguments.',
    sections: [
      {
        heading: 'Understanding global issues',
        points: [
          'A global issue affects multiple countries and requires cooperation.',
          'Examples include climate change, poverty, and migration.',
          'Consider the local, national, and global dimensions of an issue.',
        ],
      },
      {
        heading: 'Evaluating perspectives',
        points: [
          'Different groups hold different viewpoints based on their interests and values.',
          'Weigh evidence for and against before reaching a conclusion.',
          'Check the reliability and bias of your sources.',
        ],
      },
      {
        heading: 'Building an argument',
        points: [
          'State a clear claim, support it with evidence, and explain the reasoning.',
          'Acknowledge counter-arguments to strengthen your position.',
          'Conclude by synthesising the different perspectives you considered.',
        ],
      },
    ],
  },
};

// Mathematics is defined in ./mathEdexcel.ts with the Edexcel eight-strand structure.
lessons.math = mathLesson;

// Chinese (Mandarin) is defined in ./mandarin with its skill-based topics.
lessons.mandarin = mandarinLesson;

// Science subjects are defined in ./science: four units, twelve chapters each.
['physics', 'chemistry', 'biology'].forEach((code) => {
  const built = scienceLesson(code);
  if (built) lessons[code] = built;
});

// Design & Technology, Economics and Computer Science use the unit → chapter
// structure from ./dt, ./economics and ./computerScience.
['dt', 'economics', 'cs', 'english', 'eng_lit', 'accounting', 'geography', 'history', 'art', 'add_math', 'further_math', 'psychology', 'sociology', 'global_perspectives'].forEach((code) => {
  const built = appliedLesson(code);
  if (built) lessons[code] = built;
});

export function getLesson(code: string): Lesson | undefined {
  return lessons[code];
}