import { businessSubtopics } from './business0450';
import { mathSubtopics } from './mathEdexcel';
import { mandarinSubtopics } from './mandarin';
import { scienceSubtopics } from './science';
import { appliedSubtopics } from './applied';

export type SubtopicDef = {
  title: string;
  // Indices into the topic's question list (see src/data/questions.ts).
  questions: number[];
  // Focused revision points shown on the subtopic's Notes tab.
  notes: string[];
  // Optional Edexcel grade band shown alongside the subtopic.
  level?: string;
};

// Topic -> subtopics. Keyed by subject code then by the exact topic title used
// in the question bank. Each subtopic keeps a slice of the topic's questions so
// quizzes and notes can be specialised without duplicating the question data.
export const subtopics: Record<string, Record<string, SubtopicDef[]>> = {
  math: {
    'Number & Arithmetic': [
      {
        title: 'Fractions & Decimals',
        questions: [0, 1, 6],
        notes: [
          'Use a common denominator before adding or subtracting fractions.',
          'A recurring decimal can be written as a fraction by subtracting two multiples of x.',
          'Compare fractions by converting to decimals or to a common denominator.',
        ],
      },
      {
        title: 'Standard Form & Indices',
        questions: [2, 5],
        notes: [
          'Standard form is a \u00d7 10\u207f where 1 \u2264 a < 10.',
          'When multiplying powers of the same base, add the indices.',
        ],
      },
      {
        title: 'Rounding & Bounds',
        questions: [3, 4],
        notes: [
          'The lower bound is the value minus half the rounding unit.',
          'Find the first significant figure, then round using the next digit.',
        ],
      },
    ],
    'Ratio & Proportion': [
      {
        title: 'Sharing in a Ratio',
        questions: [0, 3],
        notes: [
          'Add the parts, find the value of one part, then multiply.',
          'Check that the shares add back up to the original total.',
        ],
      },
      {
        title: 'Direct Proportion',
        questions: [2],
        notes: [
          'Find the value for one unit, then multiply by the quantity you need.',
          'y \u221d x means y = kx for a constant k.',
        ],
      },
      {
        title: 'Inverse Proportion',
        questions: [1, 4],
        notes: [
          'As one quantity increases the other decreases; their product stays constant.',
          'Write k = xy (or k = yx\u00b3 for y \u221d 1/x\u00b3), then rearrange to solve.',
        ],
      },
    ],
    'Percentages & Finance': [
      {
        title: 'Percentage Change',
        questions: [0, 3, 4, 5],
        notes: [
          'Use a multiplier: an increase of 12% means multiply by 1.12.',
          'Percentage change = change \u00f7 original \u00d7 100.',
          'Reverse a percentage change by dividing by the multiplier.',
        ],
      },
      {
        title: 'Compound Interest',
        questions: [1],
        notes: [
          'Multiply by the growth factor once for each year: amount \u00d7 (1 + r)\u207f.',
        ],
      },
      {
        title: 'Profit & Loss',
        questions: [2],
        notes: [
          'Profit = revenue \u2212 cost.',
          'Percentage profit = profit \u00f7 cost \u00d7 100.',
        ],
      },
    ],
    'Algebraic Expressions & Factorisation': [
      {
        title: 'Expanding Brackets',
        questions: [0],
        notes: [
          'Multiply every term in the first bracket by every term in the second.',
          'Collect like terms and watch the signs carefully.',
        ],
      },
      {
        title: 'Factorising',
        questions: [1, 4],
        notes: [
          'Take out the highest common factor first.',
          'For quadratics, find two numbers that multiply to c and add to b.',
        ],
      },
      {
        title: 'Algebraic Fractions & Indices',
        questions: [2, 3],
        notes: [
          'Use a common denominator before adding or subtracting fractions.',
          'Index laws: x\u1d43 \u00f7 x\u1d47 = x\u1d43\u207b\u1d47 and (x\u1d43)\u1d47 = x\u1d43\u1d47.',
        ],
      },
    ],
    'Simultaneous Equations': [
      {
        title: 'Elimination Method',
        questions: [0, 3, 4],
        notes: [
          'Match the coefficients of one variable, then add or subtract to eliminate it.',
          'Substitute the value you find back into either equation.',
        ],
      },
      {
        title: 'Substitution & Graphs',
        questions: [1, 2],
        notes: [
          'Rearrange one equation to make a variable the subject, then substitute.',
          'The point where two lines cross is the solution of the pair.',
        ],
      },
    ],
    'Quadratic Equations & Graphs': [
      {
        title: 'Solving Quadratics',
        questions: [1, 4],
        notes: [
          'Factorise and set each bracket to zero, or take square roots.',
          'A square root has both a positive and a negative value.',
        ],
      },
      {
        title: 'Completing the Square',
        questions: [2, 3],
        notes: [
          'Write ax\u00b2 + bx + c as a(x + b/2a)\u00b2 + c \u2212 b\u00b2/4a.',
          'The turning point of y = (x + p)\u00b2 + q is at (\u2212p, q).',
        ],
      },
      {
        title: 'The Discriminant',
        questions: [5],
        notes: [
          'Discriminant = b\u00b2 \u2212 4ac.',
          'Zero means one repeated root; positive means two; negative means none.',
        ],
      },
      {
        title: 'Differentiation Basics',
        questions: [0],
        notes: [
          'The derivative of x\u207f is nx\u207f\u207b\u00b9.',
          'Differentiate term by term.',
        ],
      },
    ],
    'Inequalities & Calculus': [
      {
        title: 'Linear Inequalities',
        questions: [0, 4],
        notes: [
          'Solve like an equation, but reverse the sign when multiplying or dividing by a negative.',
        ],
      },
      {
        title: 'Quadratic Inequalities',
        questions: [1],
        notes: [
          'Find the roots, sketch the parabola, then read off the range of x.',
        ],
      },
      {
        title: 'Differentiation',
        questions: [2, 3],
        notes: [
          'Set dy/dx = 0 to find stationary points.',
          'The gradient of a curve is the value of dy/dx at that point.',
        ],
      },
    ],
    'Pythagoras, Trigonometry & Geometry': [
      {
        title: 'Pythagoras Theorem',
        questions: [0, 1],
        notes: [
          'Use a\u00b2 + b\u00b2 = c\u00b2, where c is the hypotenuse.',
          'Subtract when finding a shorter side, add when finding the hypotenuse.',
        ],
      },
      {
        title: 'Trigonometry',
        questions: [2],
        notes: [
          'Use the cosine rule c\u00b2 = a\u00b2 + b\u00b2 \u2212 2ab cos C for non-right triangles.',
          'SOHCAHTOA applies only to right-angled triangles.',
        ],
      },
      {
        title: 'Polygon & Angle Facts',
        questions: [3, 4],
        notes: [
          'Angles in a triangle add to 180\u00b0 and angles on a straight line add to 180\u00b0.',
          'Each exterior angle of a regular polygon is 360\u00b0 \u00f7 number of sides.',
        ],
      },
    ],
    'Circles, Sectors & Volume': [
      {
        title: 'Area & Circumference',
        questions: [4],
        notes: ['Area = \u03c0r\u00b2 and circumference = 2\u03c0r.'],
      },
      {
        title: 'Sectors & Arcs',
        questions: [0],
        notes: [
          'Sector area = angle/360 \u00d7 \u03c0r\u00b2.',
          'Arc length = angle/360 \u00d7 2\u03c0r.',
        ],
      },
      {
        title: 'Volume & Surface Area',
        questions: [1, 2, 3],
        notes: [
          'Cylinder volume = \u03c0r\u00b2h and curved surface area = 2\u03c0rh.',
          'Sphere volume = 4/3 \u03c0r\u00b3.',
          'Rearrange the volume formula to find a missing length.',
        ],
      },
    ],
    'Statistics & Probability': [
      {
        title: 'Averages',
        questions: [0, 1, 4],
        notes: [
          'Mean = total \u00f7 number of values; median = the middle ordered value.',
          'The mode is the most frequent value.',
        ],
      },
      {
        title: 'Probability Basics',
        questions: [3, 5],
        notes: [
          'P(event) + P(not event) = 1.',
          'Probability = favourable outcomes \u00f7 total outcomes.',
        ],
      },
      {
        title: 'Without Replacement',
        questions: [2],
        notes: [
          'The denominator drops by one after each pick.',
          'Multiply the probabilities of each stage together.',
        ],
      },
    ],
    'Transformations, Vectors & Sequences': [
      {
        title: 'Transformations',
        questions: [0],
        notes: [
          'Describe a transformation fully: type, centre and scale factor or vector.',
          'An enlargement changes size but not shape.',
        ],
      },
      {
        title: 'Similar Shapes',
        questions: [1],
        notes: ['Lengths scale by k, areas by k\u00b2 and volumes by k\u00b3.'],
      },
      {
        title: 'Sequences & Series',
        questions: [2, 4],
        notes: [
          'Arithmetic sequences add a constant difference d.',
          'nth term = a + (n \u2212 1)d and sum = n/2 (2a + (n \u2212 1)d).',
        ],
      },
      {
        title: 'Vectors',
        questions: [3],
        notes: [
          'Magnitude = \u221a(x\u00b2 + y\u00b2).',
          'Add vectors component by component.',
        ],
      },
    ],
  },
  english: {
    'Grammar & Punctuation': [
      {
        title: 'Punctuation',
        questions: [0],
        notes: [
          'Commas can change meaning; place them so the sentence reads clearly.',
          'Use inverted commas for direct speech.',
        ],
      },
      {
        title: 'Word Classes',
        questions: [1, 4],
        notes: [
          'Conjunctions join clauses, for example and, but and because.',
          'Adverbs describe how, when or where a verb happens, often ending in -ly.',
        ],
      },
      {
        title: 'Agreement & Plurals',
        questions: [2, 3],
        notes: [
          'A singular subject takes a singular verb.',
          'Some plurals are irregular, such as children and mice.',
        ],
      },
    ],
    'Reading & Comprehension': [
      {
        title: 'Identifying Ideas',
        questions: [0, 1],
        notes: [
          'The topic sentence states the main idea of a paragraph.',
          'Inference means reading between the lines using clues in the text.',
        ],
      },
      {
        title: 'Vocabulary in Context',
        questions: [2, 3],
        notes: [
          'Use the surrounding words to work out the meaning of an unfamiliar word.',
          'Replace the word with your guess and check the sentence still makes sense.',
        ],
      },
    ],
    'Writing Skills': [
      {
        title: 'Form & Structure',
        questions: [0, 1],
        notes: [
          'Match your tone and format to the audience and purpose.',
          'A conclusion should summarise the main points and restate the position.',
        ],
      },
      {
        title: 'Accuracy & Spelling',
        questions: [2, 3],
        notes: [
          'Check homophones such as their, there and they\u2019re.',
          'Punctuate direct speech with a comma before the reporting clause.',
        ],
      },
    ],
  },
  mandarin: {
    'Pinyin & Tones': [
      {
        title: 'Tones',
        questions: [0, 2],
        notes: [
          'Mandarin has four main tones plus a neutral tone.',
          'The tone mark sits on the main vowel and changes the meaning.',
        ],
      },
      {
        title: 'Pronunciation',
        questions: [1],
        notes: [
          'Learn pinyin alongside the characters.',
          'Practise listening to tone pairs such as m\u0101 and m\u01ce.',
        ],
      },
    ],
    'Characters & Vocabulary': [
      {
        title: 'Measure Words',
        questions: [0],
        notes: [
          'A measure word sits between a number and a noun, for example \u4e09\u4e2a\u4eba.',
          'Different noun classes use different measure words.',
        ],
      },
      {
        title: 'Everyday Vocabulary',
        questions: [1, 2],
        notes: [
          'Build vocabulary in short phrases, not single characters.',
          'Common characters combine to form new words.',
        ],
      },
    ],
    'Grammar & Sentence Structure': [
      {
        title: 'Core Verbs',
        questions: [0, 2],
        notes: [
          '\u662f means am, is or are.',
          'Question words such as \u4ec0\u4e48 replace the missing information.',
        ],
      },
      {
        title: 'Word Order',
        questions: [1],
        notes: [
          'The basic order is subject + verb + object.',
          'Time words usually come before the verb.',
        ],
      },
    ],
  },
  physics: {
    Mechanics: [
      {
        title: 'Forces & Newton Laws',
        questions: [0, 2, 3],
        notes: [
          'Force is measured in newtons.',
          'An object stays at rest or in uniform motion unless a resultant force acts on it.',
        ],
      },
      {
        title: 'Motion & Acceleration',
        questions: [1],
        notes: [
          'Acceleration = change in velocity \u00f7 time.',
          'For constant acceleration, v = u + at.',
        ],
      },
      {
        title: 'Vectors & Momentum',
        questions: [4, 5],
        notes: [
          'Velocity is speed with a direction, so it is a vector.',
          'Momentum = mass \u00d7 velocity, measured in kg m/s.',
        ],
      },
    ],
    'Waves & Energy': [
      {
        title: 'Energy',
        questions: [0, 2],
        notes: ['Energy is measured in joules.', 'Kinetic energy = \u00bdmv\u00b2.'],
      },
      {
        title: 'Waves',
        questions: [1],
        notes: [
          'In a transverse wave the vibration is perpendicular to the direction of travel.',
          'Wave speed = frequency \u00d7 wavelength.',
        ],
      },
    ],
    'Electricity & Magnetism': [
      {
        title: 'Circuits',
        questions: [1, 2],
        notes: [
          'Current is the same everywhere in a series circuit.',
          'Ohm\u2019s law: V = IR.',
        ],
      },
      {
        title: 'Resistance & Ohm Law',
        questions: [0, 3],
        notes: [
          'Resistance is measured in ohms (\u03a9).',
          'Two equal resistors in parallel halve the total resistance.',
        ],
      },
    ],
  },
  chemistry: {
    'Atomic Structure & Bonding': [
      {
        title: 'The Periodic Table',
        questions: [0],
        notes: [
          'Element symbols can differ from the English name, for example Au for gold.',
          'Elements in the same group have similar chemical properties.',
        ],
      },
      {
        title: 'Atomic Structure',
        questions: [1, 3],
        notes: [
          'Atomic number = number of protons.',
          'A neutral atom has equal numbers of protons and electrons.',
        ],
      },
      {
        title: 'Bonding',
        questions: [2],
        notes: [
          'Covalent bonds share electrons; ionic bonds transfer them.',
          'A metal plus a non-metal usually forms an ionic compound.',
        ],
      },
    ],
    'Chemical Reactions': [
      {
        title: 'Acids & pH',
        questions: [0, 3],
        notes: [
          'pH 7 is neutral; below 7 is acidic and above 7 is alkaline.',
          'Carbon dioxide turns limewater milky.',
        ],
      },
      {
        title: 'Reaction Basics',
        questions: [1, 2],
        notes: [
          'The starting substances are reactants; the new ones are products.',
          'A colour change, gas or heat can signal a chemical reaction.',
        ],
      },
      {
        title: 'Rates & Catalysts',
        questions: [4],
        notes: [
          'A catalyst speeds up a reaction without being used up.',
          'A catalyst does not change the products formed.',
        ],
      },
    ],
    'Organic Chemistry': [
      {
        title: 'Hydrocarbons',
        questions: [1, 2, 3],
        notes: [
          'Alkanes are saturated; alkenes contain a C=C double bond.',
          'Alkenes have the general formula CnH2n.',
        ],
      },
      {
        title: 'Carbon Chemistry',
        questions: [0],
        notes: [
          'Carbon forms chains and rings, which is why organic compounds are so varied.',
        ],
      },
    ],
  },
  biology: {
    'Cells & Organisation': [
      {
        title: 'Cell Structure',
        questions: [0, 1, 2],
        notes: [
          'Mitochondria release energy through respiration.',
          'Plant cells have a cell wall, chloroplasts and a vacuole.',
          'The cell membrane controls what enters and leaves the cell.',
        ],
      },
      {
        title: 'Transport',
        questions: [3],
        notes: [
          'Osmosis is the movement of water across a partially permeable membrane.',
          'Diffusion needs no energy; active transport does.',
        ],
      },
      {
        title: 'Enzymes',
        questions: [4],
        notes: [
          'Enzymes are biological catalysts made of protein.',
          'Each enzyme works best at a particular pH and temperature.',
        ],
      },
    ],
    'Human Biology': [
      {
        title: 'Blood & Circulation',
        questions: [0, 2, 3],
        notes: [
          'The heart pumps blood around the body.',
          'Arteries carry blood away from the heart; veins return it.',
        ],
      },
      {
        title: 'Digestion',
        questions: [1],
        notes: [
          'Saliva contains amylase, which starts starch digestion.',
          'Enzymes break food into small soluble molecules.',
        ],
      },
    ],
    'Ecology & Evolution': [
      {
        title: 'Photosynthesis & Energy',
        questions: [0, 3],
        notes: [
          'Plants make glucose from carbon dioxide and water using light energy.',
          'Energy is lost as heat at each trophic level.',
        ],
      },
      {
        title: 'Food Chains',
        questions: [1],
        notes: [
          'A predator hunts and eats other animals; prey is eaten.',
          'Producers make their own food and start the chain.',
        ],
      },
      {
        title: 'Evolution',
        questions: [2],
        notes: ['Charles Darwin proposed evolution by natural selection.'],
      },
    ],
  },
  business: businessSubtopics,
  business_legacy: {
    'Business Activity & Factors of Production': [
      {
        title: 'Sectors of Industry',
        questions: [0],
        notes: [
          'Primary extracts, secondary manufactures and tertiary provides services.',
          'Farming is a primary sector activity.',
        ],
      },
      {
        title: 'Factors of Production',
        questions: [1, 2],
        notes: [
          'The four factors are land, labour, capital and enterprise.',
          'Capital means man-made resources used to produce goods.',
        ],
      },
    ],
    Marketing: [
      {
        title: 'Marketing Mix',
        questions: [0],
        notes: [
          'The 4 Ps are product, price, place and promotion.',
          'Profit is a result, not part of the mix.',
        ],
      },
      {
        title: 'Market Research',
        questions: [1, 2],
        notes: [
          'Primary research collects new data directly from customers.',
          'Secondary research uses data that already exists.',
        ],
      },
    ],
    'Finance & Accounts': [
      {
        title: 'Costs & Break-even',
        questions: [0, 1],
        notes: [
          'Fixed costs do not change with output, for example rent.',
          'Break-even is where total revenue equals total costs.',
        ],
      },
      {
        title: 'Profit',
        questions: [2],
        notes: ['Profit = revenue \u2212 costs.', 'Revenue = price \u00d7 quantity sold.'],
      },
    ],
  },
  economics: {
    'The Basic Economic Problem': [
      {
        title: 'Scarcity & Choice',
        questions: [0, 1],
        notes: [
          'Scarcity means limited resources against unlimited wants.',
          'Opportunity cost is the next best alternative given up.',
        ],
      },
      {
        title: 'Factors of Production',
        questions: [2],
        notes: [
          'Land, labour, capital and enterprise are the four factors.',
          'Each factor of production earns a different type of reward.',
        ],
      },
    ],
    'Demand, Supply & Markets': [
      {
        title: 'Price Mechanism',
        questions: [0, 1],
        notes: [
          'A higher price usually lowers demand and raises supply.',
          'Equilibrium is the price where demand equals supply.',
        ],
      },
      {
        title: 'Types of Goods',
        questions: [2],
        notes: [
          'Demand for a normal good rises when income rises.',
          'Demand for an inferior good falls when income rises.',
        ],
      },
    ],
    'Macroeconomics & Government': [
      {
        title: 'Inflation',
        questions: [0],
        notes: [
          'Inflation is a general rise in the price level.',
          'It reduces the buying power of money.',
        ],
      },
      {
        title: 'Measuring the Economy',
        questions: [1, 2],
        notes: [
          'GDP measures the total output of an economy.',
          'Unemployment counts people without work who are actively seeking it.',
        ],
      },
    ],
  },
  dt: {
    Materials: [
      {
        title: 'Timbers',
        questions: [0],
        notes: [
          'Oak is a natural timber from hardwood trees.',
          'Manufactured boards are made by gluing wood together.',
        ],
      },
      {
        title: 'Polymers & Metals',
        questions: [1, 2],
        notes: [
          'Thermoplastics can be reheated and reshaped; thermosets cannot.',
          'Metals are strong under both tension and compression.',
        ],
      },
    ],
    'Design Process': [
      {
        title: 'CAD & Briefs',
        questions: [0, 1],
        notes: [
          'CAD stands for Computer-Aided Design.',
          'A design brief states the problem to be solved.',
        ],
      },
      {
        title: 'Iterative Design',
        questions: [2],
        notes: [
          'Iterative design tests and improves a product in cycles.',
          'Feedback from each prototype shapes the next version.',
        ],
      },
    ],
    'Manufacturing & Production': [
      {
        title: 'Computer-Aided Manufacture',
        questions: [0],
        notes: [
          'CAM means Computer-Aided Manufacture.',
          'CNC machines follow computer code for accurate, repeatable work.',
        ],
      },
      {
        title: 'Production Methods',
        questions: [1, 2],
        notes: [
          'Mass production makes large numbers of identical items.',
          'Quality control inspects products against a standard.',
        ],
      },
    ],
  },
  cs: {
    'Data Representation': [
      {
        title: 'Binary',
        questions: [0, 1],
        notes: [
          'Eight bits make one byte.',
          'To convert binary to decimal, add the place values of each 1.',
        ],
      },
      {
        title: 'Number Systems',
        questions: [2],
        notes: ['Hexadecimal is base 16 and is a compact way to write binary.'],
      },
    ],
    'Programming & Algorithms': [
      {
        title: 'Data Structures',
        questions: [0],
        notes: [
          'A queue is First-In-First-Out; a stack is Last-In-First-Out.',
          'An array stores items of the same type in contiguous memory.',
        ],
      },
      {
        title: 'Algorithms & Complexity',
        questions: [1, 2],
        notes: [
          'Time complexity describes how runtime grows with input size.',
          'Iteration repeats steps using a loop.',
        ],
      },
    ],
    'Computer Systems & Networks': [
      {
        title: 'Hardware',
        questions: [0, 1],
        notes: [
          'The CPU processes instructions; RAM holds data currently in use.',
          'RAM is temporary; storage such as a disk is permanent.',
        ],
      },
      {
        title: 'Networking',
        questions: [2],
        notes: ['A router forwards data packets between networks.'],
      },
    ],
  },
  accounting: {
    'The Accounting Equation': [
      {
        title: 'Assets & Liabilities',
        questions: [0, 1],
        notes: [
          'Assets = liabilities + equity.',
          'Cash is a current asset; machinery is a non-current asset.',
        ],
      },
      {
        title: 'Double Entry',
        questions: [2],
        notes: [
          'Every transaction has at least two entries.',
          'A debit increases assets and expenses.',
        ],
      },
    ],
    'Financial Statements': [
      {
        title: 'Income Statement',
        questions: [0],
        notes: [
          'The income statement shows revenues and expenses over a period.',
        ],
      },
      {
        title: 'Balance Sheet',
        questions: [1, 2],
        notes: [
          'The balance sheet shows the financial position at a single point in time.',
          'A loan payable is a liability.',
        ],
      },
    ],
    'Ratios & Analysis': [
      {
        title: 'Profitability',
        questions: [0, 2],
        notes: [
          'Gross profit = sales \u2212 cost of goods sold.',
          'Profit margin shows the profit earned per unit of sales.',
        ],
      },
      {
        title: 'Liquidity',
        questions: [1],
        notes: ['The current ratio compares current assets with current liabilities.'],
      },
    ],
  },
  geography: {
    'Physical Geography': [
      {
        title: 'Rivers & Coasts',
        questions: [0, 2],
        notes: [
          'The Nile is the longest river in the world.',
          'Waves and wind cause coastal erosion.',
        ],
      },
      {
        title: 'Plate Tectonics',
        questions: [1],
        notes: ['Divergent boundaries create new crust as plates move apart.'],
      },
    ],
    'Human Geography': [
      {
        title: 'Urbanisation',
        questions: [0],
        notes: [
          'Urbanisation is the growth in the share of people living in towns and cities.',
        ],
      },
      {
        title: 'Migration',
        questions: [1, 2],
        notes: [
          'Migration is movement from one place to another.',
          'War and disasters are push factors; jobs and services are pull factors.',
        ],
      },
    ],
    'Population & Settlement': [
      {
        title: 'Megacities',
        questions: [0],
        notes: ['A megacity has a population of over 10 million.'],
      },
      {
        title: 'Population Density',
        questions: [1, 2],
        notes: [
          'Population density = population \u00f7 area.',
          'Settlements are ranked by size and importance.',
        ],
      },
    ],
  },
  history: {
    'World War I': [
      {
        title: 'Causes',
        questions: [0, 1],
        notes: [
          'World War I began in 1914.',
          'The assassination of Archduke Franz Ferdinand was the trigger.',
        ],
      },
      {
        title: 'Treaty of Versailles',
        questions: [2],
        notes: ['The Treaty of Versailles formally ended World War I in 1919.'],
      },
    ],
    'World War II': [
      {
        title: 'Causes',
        questions: [0, 1],
        notes: [
          'Hitler led Nazi Germany.',
          'The invasion of Poland in 1939 triggered war in Europe.',
        ],
      },
      {
        title: 'End of the War',
        questions: [2],
        notes: ['World War II ended in 1945.'],
      },
    ],
    'The Cold War': [
      {
        title: 'Superpowers',
        questions: [0, 1],
        notes: [
          'The Cold War was a rivalry between the USA and the USSR.',
          'The Berlin Wall symbolised the division of East and West.',
        ],
      },
      {
        title: 'Fall of the Wall',
        questions: [2],
        notes: ['The Berlin Wall fell in 1989.'],
      },
    ],
  },
  art: {
    'Elements of Art': [
      {
        title: 'Colour',
        questions: [0, 2],
        notes: [
          'The primary colours are red, yellow and blue.',
          'Value describes how light or dark a colour is.',
        ],
      },
      {
        title: 'Perspective',
        questions: [1],
        notes: ['Perspective creates the illusion of depth and distance.'],
      },
    ],
    'Art Movements & Styles': [
      {
        title: 'Modern Movements',
        questions: [0, 1],
        notes: [
          'Cubism, associated with Picasso, broke objects into geometric shapes.',
          'Impressionists captured light and momentary effects.',
        ],
      },
      {
        title: 'Old Masters',
        questions: [2],
        notes: ['Leonardo da Vinci painted the Mona Lisa.'],
      },
    ],
    'Techniques & Media': [
      {
        title: 'Painting Techniques',
        questions: [0, 1],
        notes: [
          'Fresco applies pigment to wet plaster.',
          'Sgraffito scratches through a surface to reveal colour.',
        ],
      },
      {
        title: 'Sculpture',
        questions: [2],
        notes: ['Modelling builds up material; carving removes it.'],
      },
    ],
  },
  add_math: {
    'Functions & Calculus': [
      {
        title: 'Differentiation',
        questions: [0, 2],
        notes: [
          'The derivative of x\u207f is nx\u207f\u207b\u00b9.',
          'The gradient at a point is the value of the derivative there.',
        ],
      },
      {
        title: 'Trig Derivatives',
        questions: [1],
        notes: ['The derivative of sin x is cos x.'],
      },
    ],
    Trigonometry: [
      {
        title: 'Exact Values',
        questions: [0, 2],
        notes: [
          'sin 90\u00b0 = 1 and tan 45\u00b0 = 1.',
          'Learn the exact values for 0\u00b0, 30\u00b0, 45\u00b0, 60\u00b0 and 90\u00b0.',
        ],
      },
      {
        title: 'Identities',
        questions: [1],
        notes: ['sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1 is true for every angle.'],
      },
    ],
    'Vectors & Kinematics': [
      {
        title: 'Vectors',
        questions: [0, 1],
        notes: [
          'A vector has both magnitude and direction.',
          'Displacement is a vector; distance is a scalar.',
        ],
      },
      {
        title: 'Kinematics',
        questions: [2],
        notes: ['Acceleration is the rate of change of velocity.'],
      },
    ],
  },
  further_math: {
    'Complex Numbers': [
      {
        title: 'Imaginary Numbers',
        questions: [0],
        notes: ['The imaginary unit i satisfies i\u00b2 = \u22121.'],
      },
      {
        title: 'Modulus & Conjugates',
        questions: [1, 2],
        notes: [
          'The modulus of a + bi is \u221a(a\u00b2 + b\u00b2).',
          'The complex conjugate of a + bi is a \u2212 bi.',
        ],
      },
    ],
    'Matrices & Determinants': [
      {
        title: 'Determinants',
        questions: [0, 2],
        notes: [
          'For [[a,b],[c,d]] the determinant is ad \u2212 bc.',
          'A zero determinant means the matrix is singular.',
        ],
      },
      {
        title: 'Identity Matrices',
        questions: [1],
        notes: ['Multiplying by the identity matrix leaves a matrix unchanged.'],
      },
    ],
    'Proof, Series & Induction': [
      {
        title: 'Series',
        questions: [0],
        notes: ['The sum of the first n natural numbers is n(n+1)/2.'],
      },
      {
        title: 'Proof Techniques',
        questions: [1, 2],
        notes: [
          'Induction proves a base case and then an inductive step.',
          'Proof by contradiction assumes the opposite and reaches a contradiction.',
        ],
      },
    ],
  },
  psychology: {
    'Research Methods': [
      {
        title: 'Variables & Hypotheses',
        questions: [0, 1],
        notes: [
          'The independent variable is manipulated by the researcher.',
          'A hypothesis is a testable prediction.',
        ],
      },
      {
        title: 'Experimental Control',
        questions: [2],
        notes: ['Laboratory experiments give high control over variables.'],
      },
    ],
    'Biological Psychology': [
      {
        title: 'The Brain',
        questions: [0],
        notes: ['The hippocampus is linked to memory formation.'],
      },
      {
        title: 'Neurons',
        questions: [1, 2],
        notes: [
          'Neurons communicate across a gap called a synapse.',
          'The sympathetic nervous system controls fight or flight.',
        ],
      },
    ],
    'Social & Developmental': [
      {
        title: 'Key Thinkers',
        questions: [0, 1],
        notes: [
          'Freud founded psychoanalysis.',
          'Pavlov demonstrated classical conditioning.',
        ],
      },
      {
        title: 'Social Influence',
        questions: [2],
        notes: ['Conformity is changing behaviour to match a group.'],
      },
    ],
  },
  sociology: {
    'Theory & Methods': [
      {
        title: 'Culture',
        questions: [0],
        notes: ['Culture is the shared norms, values and beliefs of a society.'],
      },
      {
        title: 'Perspectives & Data',
        questions: [1, 2],
        notes: [
          'Marx is associated with conflict theory.',
          'Quantitative data is numerical; qualitative data is descriptive.',
        ],
      },
    ],
    'Social Stratification': [
      {
        title: 'Class & Hierarchy',
        questions: [0, 1],
        notes: [
          'Stratification is a hierarchy of social classes.',
          'Social mobility is movement between social classes.',
        ],
      },
      {
        title: 'Status & Caste',
        questions: [2],
        notes: ['The caste system is based on status ascribed at birth.'],
      },
    ],
    'Family & Education': [
      {
        title: 'Family Types',
        questions: [0],
        notes: ['A nuclear family is parents and their children.'],
      },
      {
        title: 'Education & Socialisation',
        questions: [1, 2],
        notes: [
          'The hidden curriculum teaches informal norms and values.',
          'Socialisation is learning the norms and values of society.',
        ],
      },
    ],
  },
  eng_lit: {
    Poetry: [
      {
        title: 'Figurative Language',
        questions: [0, 1],
        notes: [
          'A simile uses like or as; a metaphor does not.',
          'Imagery appeals to the senses to create a picture.',
        ],
      },
      {
        title: 'Sound Devices',
        questions: [2],
        notes: ['Alliteration repeats the initial consonant sounds in words.'],
      },
    ],
    Prose: [
      {
        title: 'Key Texts',
        questions: [0, 1],
        notes: [
          'Shakespeare wrote Romeo and Juliet.',
          'George Orwell wrote 1984.',
        ],
      },
      {
        title: 'Character Roles',
        questions: [2],
        notes: ['The protagonist is the main character of a story.'],
      },
    ],
    Drama: [
      {
        title: 'Shakespeare Plays',
        questions: [0, 2],
        notes: [
          'Juliet belongs to the Capulet family.',
          'Shakespeare wrote Macbeth.',
        ],
      },
      {
        title: 'Dramatic Devices',
        questions: [1],
        notes: ['A soliloquy reveals a character\u2019s private thoughts.'],
      },
    ],
  },
  global_perspectives: {
    'Global Issues': [
      {
        title: 'Defining Global Issues',
        questions: [0, 1],
        notes: [
          'A global issue affects several countries and needs cooperation.',
          'Climate change is a clear example of a global issue.',
        ],
      },
      {
        title: 'Globalisation',
        questions: [2],
        notes: ['Globalisation is the growing connection between countries and economies.'],
      },
    ],
    Sustainability: [
      {
        title: 'Definition',
        questions: [0],
        notes: [
          'Sustainability meets present needs without harming future generations.',
        ],
      },
      {
        title: 'Energy & Pillars',
        questions: [1, 2],
        notes: [
          'Solar power is a renewable energy source.',
          'The three pillars are economic, social and environmental.',
        ],
      },
    ],
    'Perspectives & Research': [
      {
        title: 'Evaluating Perspectives',
        questions: [0],
        notes: ['Compare viewpoints and evidence rather than looking for one correct answer.'],
      },
      {
        title: 'Source Reliability',
        questions: [1, 2],
        notes: [
          'A reliable source is accurate, credible and well evidenced.',
          'Bias means a one-sided or unfair perspective.',
        ],
      },
    ],
  },
};

// Mathematics follows the Edexcel eight-strand structure from ./mathEdexcel.ts.
subtopics.math = mathSubtopics;

// Chinese (Mandarin) uses the skill-based subtopics from ./mandarin.
subtopics.mandarin = mandarinSubtopics;

// Physics, Chemistry and Biology use one subtopic per chapter (see ./science).
subtopics.physics = scienceSubtopics('physics');
subtopics.chemistry = scienceSubtopics('chemistry');
subtopics.biology = scienceSubtopics('biology');

// Design & Technology, Economics and Computer Science use one subtopic per
// chapter (see ./dt, ./economics, ./computerScience).
subtopics.dt = appliedSubtopics('dt');
subtopics.economics = appliedSubtopics('economics');
subtopics.cs = appliedSubtopics('cs');

// English Language and Literature use one subtopic per chapter.
subtopics.english = appliedSubtopics('english');
subtopics.eng_lit = appliedSubtopics('eng_lit');

// Accounting and Geography use one subtopic per chapter.
subtopics.accounting = appliedSubtopics('accounting');
subtopics.geography = appliedSubtopics('geography');

// History, Art & Design, Additional Mathematics, Further Mathematics, Psychology,
// Sociology and Global Perspectives use one subtopic per chapter.
[
  'history',
  'art',
  'add_math',
  'further_math',
  'psychology',
  'sociology',
  'global_perspectives',
].forEach((code) => {
  subtopics[code] = appliedSubtopics(code);
});

export function getSubtopicDefs(code: string, topic: string): SubtopicDef[] {
  return subtopics[code]?.[topic] ?? [];
}