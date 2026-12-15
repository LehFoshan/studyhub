import { businessQuestionBank } from './business0450';
import { mathQuestionBank } from './mathEdexcel';
import { mandarinQuestionBank } from './mandarin';
import { extraQuestions } from './extraQuestions';
import { scienceQuestionBank } from './science';
import { appliedQuestionBank } from './applied';

export type Question = {
  topic: string;
  q: string;
  options: string[];
  answer: number; // index of the correct option
  difficulty?: 'easy' | 'medium' | 'hard';
  explanation?: string;
};

// Group a flat list of questions into topic order for display.
export function groupQuestionsByTopic(qs: Question[]): { topic: string; questions: Question[] }[] {
  const map = new Map<string, Question[]>();
  qs.forEach((q) => {
    const list = map.get(q.topic) ?? [];
    list.push(q);
    map.set(q.topic, list);
  });
  return Array.from(map.entries()).map(([topic, questions]) => ({ topic, questions }));
}

// Question bank keyed by subject code. Each subject is broken into topics,
// and each topic carries multiple auto-scored multiple-choice questions.
export const questions: Record<string, Question[]> = {
  english: [
    {
      topic: 'Grammar & Punctuation',
      q: 'Which sentence uses punctuation correctly?',
      options: ['Lets eat grandma.', "Let's eat, grandma.", 'Lets eat, grandma.', "Let's eat grandma."],
      answer: 1,
    },
    {
      topic: 'Grammar & Punctuation',
      q: 'Which of these words is a conjunction?',
      options: ['run', 'quickly', 'and', 'blue'],
      answer: 2,
    },
    {
      topic: 'Grammar & Punctuation',
      q: 'Choose the sentence with the correct subject-verb agreement.',
      options: [
        'The team of players are winning.',
        'The team of players is winning.',
        'The team of players were winning.',
        'The team of players be winning.',
      ],
      answer: 1,
    },
    {
      topic: 'Reading & Comprehension',
      q: 'What is the main purpose of a topic sentence?',
      options: [
        'To list examples',
        'To state the main idea of the paragraph',
        'To conclude the essay',
        'To ask a question',
      ],
      answer: 1,
    },
    {
      topic: 'Reading & Comprehension',
      q: 'What does it mean to "infer" information from a text?',
      options: [
        'To copy a sentence word for word',
        'To read between the lines using clues',
        'To count the number of paragraphs',
        'To find the author\u2019s name',
      ],
      answer: 1,
    },
    {
      topic: 'Reading & Comprehension',
      q: 'Which word is a synonym for "brief"?',
      options: ['lengthy', 'concise', 'detailed', 'extended'],
      answer: 1,
    },
    {
      topic: 'Writing Skills',
      q: 'Which of these is the most formal opening for a letter of complaint?',
      options: [
        'Hey there, I\u2019m annoyed.',
        'Dear Sir/Madam,',
        'Yo, what\u2019s up?',
        'To whoever,',
      ],
      answer: 1,
    },
    {
      topic: 'Writing Skills',
      q: 'What should the conclusion of an essay do?',
      options: [
        'Introduce a brand new argument',
        'Summarise the main points and restate the position',
        'Repeat the introduction exactly',
        'End with an unrelated question',
      ],
      answer: 1,
    },
    {
      topic: 'Writing Skills',
      q: 'Which sentence uses the correct spelling and homophone?',
      options: [
        'Their going to the shops.',
        'They\u2019re going to the shops.',
        'There going to the shops.',
        'They\u2019re going too the shops.',
      ],
      answer: 1,
    },
    {
      topic: 'Grammar & Punctuation',
      q: 'Choose the correct plural of \u201cchild\u201d.',
      options: ['childs', 'childes', 'children', 'childrens'],
      answer: 2,
      difficulty: 'easy',
      explanation: '\u201cChild\u201d is an irregular noun; its plural is \u201cchildren\u201d.',
    },
    {
      topic: 'Reading & Comprehension',
      q: 'Which word is a synonym for \u201cenormous\u201d?',
      options: ['tiny', 'huge', 'quiet', 'soft'],
      answer: 1,
      difficulty: 'easy',
      explanation: '\u201cEnormous\u201d means very large, so its synonym is \u201chuge\u201d.',
    },
    {
      topic: 'Writing Skills',
      q: 'Which sentence is punctuated correctly?',
      options: ['\u201cCome here\u201d she said.', '\u201cCome here,\u201d she said.', '\u201cCome here,\u201d She said.', 'Come here, she said.'],
      answer: 1,
      difficulty: 'medium',
      explanation: 'Direct speech is enclosed in inverted commas, with a comma before the reporting clause and a lowercase pronoun after it.',
    },
    {
      topic: 'Grammar & Punctuation',
      q: 'Which word is an adverb?',
      options: ['quick', 'quickly', 'quickness', 'quicken'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Many adverbs are formed by adding -ly to an adjective: quickly describes how something is done.',
    },
  ],
  mandarin: [
    {
      topic: 'Pinyin & Tones',
      q: 'How many tones are there in Mandarin Chinese?',
      options: ['3', '4', '5', '6'],
      answer: 1,
    },
    {
      topic: 'Pinyin & Tones',
      q: 'Which pinyin represents "hello" (\u4f60\u597d)?',
      options: ['n\u01d0 h\u01ceo', 'xi\u00e8 xie', 'z\u00e0i ji\u00e0n', 'w\u01cen \u0101n'],
      answer: 0,
    },
    {
      topic: 'Pinyin & Tones',
      q: 'Which of these pinyin words has a rising (second) tone?',
      options: ['m\u0101', 'm\u00e1', 'm\u01ce', 'm\u00e0'],
      answer: 1,
    },
    {
      topic: 'Characters & Vocabulary',
      q: 'Which of these is a measure word (\u91cf\u8bcd)?',
      options: ['\u4e2a', '\u6211', '\u597d', '\u8d70'],
      answer: 0,
    },
    {
      topic: 'Characters & Vocabulary',
      q: 'What does \u201c\u5b66\u6821\u201d mean?',
      options: ['hospital', 'school', 'station', 'library'],
      answer: 1,
    },
    {
      topic: 'Characters & Vocabulary',
      q: 'Which character means "person" or "people"?',
      options: ['\u4eba', '\u5c71', '\u6c34', '\u706b'],
      answer: 0,
    },
    {
      topic: 'Grammar & Sentence Structure',
      q: 'In the sentence \u201c\u6211\u662f\u5b66\u751f\u201d, what does \u201c\u662f\u201d mean?',
      options: ['have', 'am/is', 'go', 'eat'],
      answer: 1,
    },
    {
      topic: 'Grammar & Sentence Structure',
      q: 'What is the correct word order for "I like tea" (\u6211/\u559d\u8336/\u559c\u6b22)?',
      options: [
        '\u559c\u6b22 \u559d\u8336 \u6211',
        '\u6211 \u559c\u6b22 \u559d\u8336',
        '\u559d\u8336 \u6211 \u559c\u6b22',
        '\u6211 \u559d\u8336 \u559c\u6b22',
      ],
      answer: 1,
    },
    {
      topic: 'Grammar & Sentence Structure',
      q: 'Which question word means "what"?',
      options: ['\u54ea\u91cc', '\u4ec0\u4e48', '\u8c01', '\u600e\u4e48'],
      answer: 1,
    },
  ],
  math: [
    // 1. Number & Arithmetic
    {
      topic: 'Number & Arithmetic',
      q: 'Work out 2/3 + 3/4.',
      options: ['5/7', '17/12', '5/12', '6/12'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Use a common denominator of 12: 8/12 + 9/12 = 17/12.',
    },
    {
      topic: 'Number & Arithmetic',
      q: 'Write the recurring decimal 0.7272… as a fraction in its simplest form.',
      options: ['8/11', '72/100', '7/99', '36/50'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'Let x = 0.7272… Then 100x = 72.72…, so 99x = 72 and x = 72/99 = 8/11.',
    },
    {
      topic: 'Number & Arithmetic',
      q: 'Write 520 million in standard form.',
      options: ['5.2 \u00d7 10\u2078', '52 \u00d7 10\u2077', '5.2 \u00d7 10\u2076', '520 \u00d7 10\u2076'],
      answer: 0,
      difficulty: 'easy',
      explanation: '520 million = 520,000,000 = 5.2 \u00d7 10\u2078.',
    },
    {
      topic: 'Number & Arithmetic',
      q: 'A length is 9 cm correct to the nearest centimetre. Write down the lower bound.',
      options: ['8.5 cm', '8 cm', '9 cm', '9.5 cm'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Correct to the nearest cm means \u00b10.5 cm, so the lower bound is 9 \u2212 0.5 = 8.5 cm.',
    },

    // 2. Ratio & Proportion
    {
      topic: 'Ratio & Proportion',
      q: 'Pau, Sam and Tia share \u00a3240 in the ratio 3 : 4 : 5. How much does Sam get?',
      options: ['\u00a360', '\u00a380', '\u00a3100', '\u00a3120'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Total parts = 12, so one part = 240 \u00f7 12 = 20. Sam gets 4 \u00d7 20 = \u00a380.',
    },
    {
      topic: 'Ratio & Proportion',
      q: 'y is inversely proportional to x\u00b3. y = 4 when x = 3. Find x when y = 864.',
      options: ['0.5', '2', '1.5', '0.25'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'k = y\u00b7x\u00b3 = 4 \u00d7 27 = 108. When y = 864, x\u00b3 = 108 \u00f7 864 = 0.125, so x = 0.5.',
    },
    {
      topic: 'Ratio & Proportion',
      q: 'A recipe for 4 people uses 300 g of flour. How much flour is needed for 10 people?',
      options: ['600 g', '750 g', '900 g', '1200 g'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Flour per person = 300 \u00f7 4 = 75 g, so 10 people need 10 \u00d7 75 = 750 g.',
    },
    {
      topic: 'Ratio & Proportion',
      q: 'The ratio of boys to girls in a year group is 3 : 5. There are 24 boys. How many girls are there?',
      options: ['32', '40', '45', '48'],
      answer: 1,
      difficulty: 'medium',
      explanation: 'One part = 24 \u00f7 3 = 8, so girls = 5 \u00d7 8 = 40.',
    },

    // 3. Percentages & Finance
    {
      topic: 'Percentages & Finance',
      q: 'In a sale, prices are reduced by 28%. The sale price of a watch is \u20ac198. Work out the normal price.',
      options: ['\u20ac253.44', '\u20ac275', '\u20ac226', '\u20ac280'],
      answer: 1,
      difficulty: 'medium',
      explanation: 'Normal price \u00d7 0.72 = 198, so normal price = 198 \u00f7 0.72 = \u20ac275.',
    },
    {
      topic: 'Percentages & Finance',
      q: 'A bracelet costs 4000 Swiss francs and increases by 7% each year. Find its value after 3 years, to the nearest franc.',
      options: ['4280', '4560', '4900', '5200'],
      answer: 2,
      difficulty: 'hard',
      explanation: '4000 \u00d7 1.07\u00b3 = 4000 \u00d7 1.225043 = 4900 francs (nearest franc).',
    },
    {
      topic: 'Percentages & Finance',
      q: 'Cups cost 6 francs each to make. Anna sells 80 boxes of 4 cups for 2160 francs. Work out her percentage profit.',
      options: ['10%', '12.5%', '15%', '20%'],
      answer: 1,
      difficulty: 'hard',
      explanation: 'Total cost = 6 \u00d7 4 \u00d7 80 = 1920. Profit = 240. Percentage profit = 240 \u00f7 1920 \u00d7 100 = 12.5%.',
    },
    {
      topic: 'Percentages & Finance',
      q: 'After a 20% increase, a price is \u00a396. Work out the original price.',
      options: ['\u00a376.80', '\u00a380', '\u00a376', '\u00a384'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Original \u00d7 1.2 = 96, so original = 96 \u00f7 1.2 = \u00a380.',
    },

    // 4. Algebraic Expressions & Factorisation
    {
      topic: 'Algebraic Expressions & Factorisation',
      q: 'Expand and simplify 3x(2x + 5)(7x \u2212 4).',
      options: ['42x\u00b3 + 81x\u00b2 \u2212 60x', '42x\u00b3 + 27x\u00b2 \u2212 60x', '14x\u00b3 + 81x\u00b2 \u2212 20x', '42x\u00b3 + 81x\u00b2 + 60x'],
      answer: 0,
      difficulty: 'hard',
      explanation: '(2x + 5)(7x \u2212 4) = 14x\u00b2 + 27x \u2212 20. Multiply by 3x: 42x\u00b3 + 81x\u00b2 \u2212 60x.',
    },
    {
      topic: 'Algebraic Expressions & Factorisation',
      q: 'Factorise y\u00b2 \u2212 11y + 30.',
      options: ['(y \u2212 5)(y \u2212 6)', '(y + 5)(y + 6)', '(y \u2212 10)(y \u2212 3)', '(y \u2212 15)(y \u2212 2)'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Two numbers that multiply to 30 and add to \u221211 are \u22125 and \u22126, so (y \u2212 5)(y \u2212 6).',
    },
    {
      topic: 'Algebraic Expressions & Factorisation',
      q: 'Simplify fully (2a\u00b3 \u00f7 (10a\u2077c\u00b2))\u207b\u00b9.',
      options: ['5a\u2074c\u00b2', 'a\u2074c\u00b2 \u00f7 5', '5a\u207b\u2074c\u207b\u00b2', '5a\u2074 \u00f7 c\u00b2'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'The fraction simplifies to a\u207b\u2074c\u207b\u00b2 \u00f7 5. Taking the reciprocal gives 5a\u2074c\u00b2.',
    },
    {
      topic: 'Algebraic Expressions & Factorisation',
      q: 'Express 5/4 + (x \u2212 3)/(6x) as a single fraction in its simplest form.',
      options: ['(17x \u2212 6) \u00f7 12x', '(17x + 6) \u00f7 12x', '(7x \u2212 6) \u00f7 12x', '(17x \u2212 6) \u00f7 6x'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'Common denominator 12x: 15x/12x + 2(x \u2212 3)/12x = (17x \u2212 6)/12x.',
    },

    // 5. Simultaneous Equations
    {
      topic: 'Simultaneous Equations',
      q: 'Solve 3x + 5y = 8 and 4x + y = \u22123.5.',
      options: ['x = \u22121.5, y = 2.5', 'x = 1.5, y = \u22122.5', 'x = \u22121, y = 2', 'x = 2.5, y = \u22121.5'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'From 4x + y = \u22123.5, y = \u22123.5 \u2212 4x. Substituting gives x = \u22121.5 and y = 2.5.',
    },
    {
      topic: 'Simultaneous Equations',
      q: 'Solve 2x + y = 11 and x \u2212 y = 1.',
      options: ['x = 4, y = 3', 'x = 3, y = 4', 'x = 5, y = 1', 'x = 4, y = 7'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Adding the equations: 3x = 12 so x = 4. Then y = 11 \u2212 2(4) = 3.',
    },
    {
      topic: 'Simultaneous Equations',
      q: 'The lines y = 2x + 1 and y = \u2212x + 7 intersect at which point?',
      options: ['(2, 5)', '(5, 2)', '(1, 3)', '(3, 7)'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Set 2x + 1 = \u2212x + 7: 3x = 6, x = 2. Then y = 2(2) + 1 = 5.',
    },
    {
      topic: 'Simultaneous Equations',
      q: 'Solve 5x + 2y = 16 and 3x \u2212 2y = 0.',
      options: ['x = 2, y = 3', 'x = 3, y = 2', 'x = 2, y = 6', 'x = 1, y = 5.5'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Adding: 8x = 16 so x = 2. Then 3(2) \u2212 2y = 0 gives y = 3.',
    },

    // 6. Quadratic Equations & Graphs
    {
      topic: 'Quadratic Equations & Graphs',
      q: 'Find dy/dx when y = 4x\u00b3 + 5x\u00b2 + 2x.',
      options: ['12x\u00b2 + 10x + 2', '12x\u00b3 + 10x\u00b2 + 2x', '4x\u00b2 + 5x + 2', '12x\u00b2 + 5x + 2'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Differentiate term by term: 12x\u00b2 + 10x + 2.',
    },
    {
      topic: 'Quadratic Equations & Graphs',
      q: 'Solve y\u00b2 \u2212 11y + 30 = 0.',
      options: ['y = 5 or 6', 'y = \u22125 or \u22126', 'y = 10 or 3', 'y = \u221210 or \u22123'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Factorise as (y \u2212 5)(y \u2212 6) = 0, so y = 5 or y = 6.',
    },
    {
      topic: 'Quadratic Equations & Graphs',
      q: 'Write 2x\u00b2 + 8x + 6 in the form a(x + b)\u00b2 + c.',
      options: ['2(x + 2)\u00b2 \u2212 2', '2(x + 2)\u00b2 + 6', '2(x + 4)\u00b2 \u2212 2', '(x + 2)\u00b2 \u2212 2'],
      answer: 0,
      difficulty: 'hard',
      explanation: '2(x\u00b2 + 4x) + 6 = 2((x + 2)\u00b2 \u2212 4) + 6 = 2(x + 2)\u00b2 \u2212 2.',
    },
    {
      topic: 'Quadratic Equations & Graphs',
      q: 'The curve y = x\u00b2 + 2x + 3 has a minimum point. Find its coordinates.',
      options: ['(\u22121, 2)', '(1, 2)', '(\u22121, \u22122)', '(2, \u22121)'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'Complete the square: y = (x + 1)\u00b2 + 2, so the minimum is at (\u22121, 2).',
    },

    // 7. Inequalities & Calculus
    {
      topic: 'Inequalities & Calculus',
      q: 'Solve 7 \u2212 3t < 2t + 15.',
      options: ['t > \u22121.6', 't < \u22121.6', 't > 1.6', 't < 1.6'],
      answer: 0,
      difficulty: 'medium',
      explanation: '7 \u2212 3t < 2t + 15 gives \u22128 < 5t, so t > \u22121.6.',
    },
    {
      topic: 'Inequalities & Calculus',
      q: 'Solve x\u00b2 \u2212 5x + 6 \u2264 0.',
      options: ['2 \u2264 x \u2264 3', 'x \u2264 2 or x \u2265 3', '\u22123 \u2264 x \u2264 \u22122', 'x \u2264 \u22123 or x \u2265 \u22122'],
      answer: 0,
      difficulty: 'hard',
      explanation: '(x \u2212 2)(x \u2212 3) \u2264 0, so 2 \u2264 x \u2264 3.',
    },
    {
      topic: 'Inequalities & Calculus',
      q: 'Find the x-coordinates of the stationary points of y = 4x\u00b3 + 5x\u00b2 + 2x.',
      options: ['x = \u22121/2 or x = \u22121/3', 'x = 1/2 or x = 1/3', 'x = \u22122 or x = \u22123', 'x = 2 or x = 3'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'dy/dx = 12x\u00b2 + 10x + 2 = 0 \u2192 6x\u00b2 + 5x + 1 = 0 \u2192 (2x + 1)(3x + 1) = 0, so x = \u22121/2 or x = \u22121/3.',
    },
    {
      topic: 'Inequalities & Calculus',
      q: 'Differentiate y = x\u00b3 + 2x + 3.',
      options: ['3x\u00b2 + 2', '3x\u00b2 + 2x', 'x\u00b2 + 2', '3x + 2'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'The derivative of x\u00b3 is 3x\u00b2, of 2x is 2 and of 3 is 0, so 3x\u00b2 + 2.',
    },

    // 8. Pythagoras, Trigonometry & Geometry
    {
      topic: 'Pythagoras, Trigonometry & Geometry',
      q: 'In a right-angled triangle with legs 6 cm and 8 cm, find the hypotenuse.',
      options: ['10 cm', '14 cm', '48 cm', '12 cm'],
      answer: 0,
      difficulty: 'easy',
      explanation: '\u221a(6\u00b2 + 8\u00b2) = \u221a(36 + 64) = \u221a100 = 10 cm.',
    },
    {
      topic: 'Pythagoras, Trigonometry & Geometry',
      q: 'A right-angled triangle has a hypotenuse of 13 cm and one side of 5 cm. Find the third side.',
      options: ['8 cm', '12 cm', '14 cm', '18 cm'],
      answer: 1,
      difficulty: 'easy',
      explanation: '\u221a(13\u00b2 \u2212 5\u00b2) = \u221a(169 \u2212 25) = \u221a144 = 12 cm.',
    },
    {
      topic: 'Pythagoras, Trigonometry & Geometry',
      q: 'In triangle ABC, a = 7 cm, b = 9 cm and angle C = 40\u00b0. Find side c (3 s.f.).',
      options: ['5.8 cm', '7.5 cm', '9.4 cm', '11.2 cm'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'c\u00b2 = a\u00b2 + b\u00b2 \u2212 2ab cos C = 49 + 81 \u2212 126cos40\u00b0 \u2248 33.5, so c \u2248 5.8 cm.',
    },
    {
      topic: 'Pythagoras, Trigonometry & Geometry',
      q: 'A regular polygon has each interior angle equal to 150\u00b0. Work out the number of sides.',
      options: ['12', '10', '8', '15'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Each exterior angle = 180\u00b0 \u2212 150\u00b0 = 30\u00b0, so n = 360 \u00f7 30 = 12.',
    },

    // 9. Circles, Sectors & Volume
    {
      topic: 'Circles, Sectors & Volume',
      q: 'A sector has radius 16 cm and angle 140\u00b0. Find its area (3 s.f.).',
      options: ['312.8 cm\u00b2', '156.4 cm\u00b2', '625.6 cm\u00b2', '100.5 cm\u00b2'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'Area = (140/360) \u00d7 \u03c0 \u00d7 16\u00b2 = 312.8 cm\u00b2.',
    },
    {
      topic: 'Circles, Sectors & Volume',
      q: 'A cylinder has radius 8 cm and volume 3892 cm\u00b3. Find its height h (1 d.p.).',
      options: ['19.4 cm', '15.5 cm', '24.0 cm', '12.1 cm'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'h = V \u00f7 (\u03c0r\u00b2) = 3892 \u00f7 (\u03c0 \u00d7 64) = 19.4 cm.',
    },
    {
      topic: 'Circles, Sectors & Volume',
      q: 'Find the volume of a sphere of radius 3 cm (1 d.p.).',
      options: ['113.1 cm\u00b3', '28.3 cm\u00b3', '84.8 cm\u00b3', '36.0 cm\u00b3'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'V = 4/3 \u03c0r\u00b3 = 4/3 \u00d7 \u03c0 \u00d7 27 = 36\u03c0 \u2248 113.1 cm\u00b3.',
    },
    {
      topic: 'Circles, Sectors & Volume',
      q: 'Find the curved surface area of a cylinder with radius 5 cm and height 10 cm (1 d.p.).',
      options: ['314.2 cm\u00b2', '157.1 cm\u00b2', '628.3 cm\u00b2', '78.5 cm\u00b2'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Curved surface area = 2\u03c0rh = 2 \u00d7 \u03c0 \u00d7 5 \u00d7 10 = 100\u03c0 \u2248 314.2 cm\u00b2.',
    },

    // 10. Statistics & Probability
    {
      topic: 'Statistics & Probability',
      q: 'Find the median of 3, 7, 9, 12, 15.',
      options: ['7', '9', '12', '10'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'The middle value of the ordered list is 9.',
    },
    {
      topic: 'Statistics & Probability',
      q: 'Four numbers have a mean of 12. Three of them are 10, 14 and 15. Find the fourth.',
      options: ['9', '11', '13', '15'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Total = 4 \u00d7 12 = 48. Fourth = 48 \u2212 (10 + 14 + 15) = 9.',
    },
    {
      topic: 'Statistics & Probability',
      q: 'A bag has 5 red, 3 blue and 2 green counters. Two are taken without replacement. Find P(both red).',
      options: ['2/9', '1/4', '1/5', '5/9'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'P = 5/10 \u00d7 4/9 = 20/90 = 2/9.',
    },
    {
      topic: 'Statistics & Probability',
      q: 'The probability of winning a game is 0.7. Work out the probability of not winning.',
      options: ['0.3', '0.7', '0.5', '0.2'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'Probabilities add to 1, so P(not winning) = 1 \u2212 0.7 = 0.3.',
    },

    // 11. Transformations, Vectors & Sequences
    {
      topic: 'Transformations, Vectors & Sequences',
      q: 'A shape is enlarged with scale factor 3 and centre (0, 1). Name the transformation.',
      options: ['Enlargement', 'Rotation', 'Reflection', 'Translation'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'Changing size by a scale factor about a centre is an enlargement.',
    },
    {
      topic: 'Transformations, Vectors & Sequences',
      q: 'Two similar solids have heights 31 cm and 18.6 cm. The difference in volume is 735 cm\u00b3. Find the volume of the larger solid.',
      options: ['937.5 cm\u00b3', '735 cm\u00b3', '1200 cm\u00b3', '850 cm\u00b3'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'Scale factor = 31 \u00f7 18.6 = 5/3, so volume ratio = (5/3)\u00b3 = 125/27. With VolA \u2212 VolB = 735, VolA = 937.5 cm\u00b3.',
    },
    {
      topic: 'Transformations, Vectors & Sequences',
      q: 'An arithmetic series has 20th term 123 and the sum of 30 terms 2880. Find a and d.',
      options: ['a = 9, d = 6', 'a = 6, d = 9', 'a = 3, d = 6', 'a = 9, d = 3'],
      answer: 0,
      difficulty: 'hard',
      explanation: 'a + 19d = 123 and 15(2a + 29d) = 2880 give 2a + 29d = 192. Solving: d = 6, a = 9.',
    },
    {
      topic: 'Transformations, Vectors & Sequences',
      q: 'The vector a = (3, 4). Find its magnitude |a|.',
      options: ['5', '7', '12', '25'],
      answer: 0,
      difficulty: 'easy',
      explanation: '|a| = \u221a(3\u00b2 + 4\u00b2) = \u221a25 = 5.',
    },

    // Extra questions to build a deeper, exam-ready bank
    {
      topic: 'Number & Arithmetic',
      q: 'Round 0.004062 to 2 significant figures.',
      options: ['0.0041', '0.004', '0.00406', '0.0040'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'The first two significant figures are 4 and 0; the next digit 6 rounds the 0 up to give 0.0041.',
    },
    {
      topic: 'Number & Arithmetic',
      q: 'Evaluate 3\u207b\u00b2 \u00d7 3\u2075.',
      options: ['27', '9', '81', '1/9'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Add the indices: 3\u207b\u00b2\u207a\u2075 = 3\u00b3 = 27.',
    },
    {
      topic: 'Ratio & Proportion',
      q: 'It takes 6 workers 12 days to build a wall. How long would 9 workers take, working at the same rate?',
      options: ['8 days', '9 days', '18 days', '24 days'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Total work = 6 \u00d7 12 = 72 worker-days, so 9 workers take 72 \u00f7 9 = 8 days.',
    },
    {
      topic: 'Percentages & Finance',
      q: 'Increase \u00a3250 by 12%.',
      options: ['\u00a3280', '\u00a3262', '\u00a3312', '\u00a3270'],
      answer: 0,
      difficulty: 'easy',
      explanation: '\u00a3250 \u00d7 1.12 = \u00a3280.',
    },
    {
      topic: 'Algebraic Expressions & Factorisation',
      q: 'Factorise fully 6x\u00b2 + 9x.',
      options: ['3x(2x + 3)', '3(2x\u00b2 + 3x)', '6x(x + 9)', 'x(6x + 9)'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'The highest common factor is 3x: 6x\u00b2 \u00f7 3x = 2x and 9x \u00f7 3x = 3, giving 3x(2x + 3).',
    },
    {
      topic: 'Simultaneous Equations',
      q: 'Solve x + y = 10 and x \u2212 y = 4.',
      options: ['x = 7, y = 3', 'x = 6, y = 4', 'x = 8, y = 2', 'x = 5, y = 5'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'Adding gives 2x = 14 so x = 7; then y = 10 \u2212 7 = 3.',
    },
    {
      topic: 'Quadratic Equations & Graphs',
      q: 'Solve x\u00b2 = 16.',
      options: ['x = 4 or x = \u22124', 'x = 4', 'x = 8', 'x = 2 or x = \u22122'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'Take the square root of both sides remembering both signs: x = \u00b14.',
    },
    {
      topic: 'Inequalities & Calculus',
      q: 'Solve the inequality 2x + 1 > 7.',
      options: ['x > 3', 'x < 3', 'x > 4', 'x > 6'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'Subtract 1: 2x > 6, then divide by 2: x > 3.',
    },
    {
      topic: 'Pythagoras, Trigonometry & Geometry',
      q: 'The interior angles of any triangle add up to:',
      options: ['180\u00b0', '360\u00b0', '90\u00b0', '270\u00b0'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'The three interior angles of a triangle always sum to 180\u00b0.',
    },
    {
      topic: 'Circles, Sectors & Volume',
      q: 'Find the area of a circle with radius 7 cm (2 d.p.).',
      options: ['153.94 cm\u00b2', '43.98 cm\u00b2', '49 cm\u00b2', '21.99 cm\u00b2'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Area = \u03c0r\u00b2 = \u03c0 \u00d7 7\u00b2 = 49\u03c0 \u2248 153.94 cm\u00b2.',
    },
    {
      topic: 'Statistics & Probability',
      q: 'What is the mode of 2, 4, 4, 5, 7?',
      options: ['4', '5', '2', '7'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'The mode is the most frequent value; 4 appears twice, more than any other.',
    },
    {
      topic: 'Transformations, Vectors & Sequences',
      q: 'Find the nth term of the sequence 3, 7, 11, 15, \u2026',
      options: ['4n \u2212 1', '4n + 1', '3n + 1', 'n + 4'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'The common difference is 4, so the term is 4n + c. For n = 1, 4 + c = 3, so c = \u22121, giving 4n \u2212 1.',
    },
    {
      topic: 'Number & Arithmetic',
      q: 'Which is larger: 3/5 or 5/8?',
      options: ['5/8', '3/5', 'They are equal', 'Cannot be decided'],
      answer: 0,
      difficulty: 'easy',
      explanation: '3/5 = 0.6 and 5/8 = 0.625, so 5/8 is larger.',
    },
    {
      topic: 'Percentages & Finance',
      q: 'A coat is reduced from \u00a380 to \u00a360. What is the percentage decrease?',
      options: ['25%', '20%', '33%', '15%'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Decrease = 80 \u2212 60 = 20. Percentage decrease = 20 \u00f7 80 \u00d7 100 = 25%.',
    },
    {
      topic: 'Quadratic Equations & Graphs',
      q: 'Find the discriminant of x\u00b2 + 4x + 4.',
      options: ['0', '16', '4', '8'],
      answer: 0,
      difficulty: 'medium',
      explanation: 'Discriminant = b\u00b2 \u2212 4ac = 4\u00b2 \u2212 4(1)(4) = 16 \u2212 16 = 0, so there is a repeated root.',
    },
    {
      topic: 'Statistics & Probability',
      q: 'A fair six-sided die is rolled. What is the probability of getting an even number?',
      options: ['1/2', '1/3', '1/6', '2/3'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'The even numbers are 2, 4 and 6 \u2014 three of six outcomes \u2014 so P = 3/6 = 1/2.',
    },
  ],
  physics: [
    {
      topic: 'Mechanics',
      q: 'What is the SI unit of force?',
      options: ['Joule', 'Watt', 'Newton', 'Pascal'],
      answer: 2,
    },
    {
      topic: 'Mechanics',
      q: 'A car accelerates at 2 m/s\u00b2 from rest. What is its speed after 5 seconds?',
      options: ['5 m/s', '10 m/s', '2.5 m/s', '25 m/s'],
      answer: 1,
    },
    {
      topic: 'Mechanics',
      q: 'What does Newton\u2019s first law state?',
      options: [
        'Force equals mass times acceleration',
        'Every action has an equal and opposite reaction',
        'An object stays at rest or in uniform motion unless acted on by a force',
        'Energy cannot be created or destroyed',
      ],
      answer: 2,
    },
    {
      topic: 'Waves & Energy',
      q: 'What is the unit of energy?',
      options: ['Watt', 'Joule', 'Volt', 'Amp'],
      answer: 1,
    },
    {
      topic: 'Waves & Energy',
      q: 'Which of these is a transverse wave?',
      options: ['Sound wave', 'Light wave', 'Wave in a spring (compression)', 'Ultrasound'],
      answer: 1,
    },
    {
      topic: 'Waves & Energy',
      q: 'Kinetic energy is calculated using which formula?',
      options: ['mgh', '\u00bdmv\u00b2', 'mv', 'Fd'],
      answer: 1,
    },
    {
      topic: 'Electricity & Magnetism',
      q: 'What is the unit of electrical resistance?',
      options: ['Volt', 'Amp', 'Ohm', 'Watt'],
      answer: 2,
    },
    {
      topic: 'Electricity & Magnetism',
      q: 'In a series circuit, what happens to the current?',
      options: [
        'It is the same at every point',
        'It splits equally at every branch',
        'It decreases to zero',
        'It doubles at the battery',
      ],
      answer: 0,
    },
    {
      topic: 'Electricity & Magnetism',
      q: 'Ohm\u2019s law relates voltage (V), current (I) and resistance (R) as:',
      options: ['V = IR', 'V = I/R', 'V = R/I', 'V = I + R'],
      answer: 0,
    },
    {
      topic: 'Mechanics',
      q: 'A resultant force of 20 N acts on a 4 kg mass. What is its acceleration?',
      options: ['5 m/s\u00b2', '80 m/s\u00b2', '0.2 m/s\u00b2', '24 m/s\u00b2'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'From F = ma, a = F \u00f7 m = 20 \u00f7 4 = 5 m/s\u00b2.',
    },
    {
      topic: 'Mechanics',
      q: 'Which of these quantities is a vector?',
      options: ['Speed', 'Distance', 'Velocity', 'Mass'],
      answer: 2,
      difficulty: 'easy',
      explanation: 'Velocity has both magnitude and direction, so it is a vector. Speed, distance and mass are scalars.',
    },
    {
      topic: 'Electricity & Magnetism',
      q: 'Two 6 \u03a9 resistors are connected in parallel. What is their combined resistance?',
      options: ['3 \u03a9', '12 \u03a9', '6 \u03a9', '1.5 \u03a9'],
      answer: 0,
      difficulty: 'medium',
      explanation: '1/R = 1/6 + 1/6 = 1/3, so R = 3 \u03a9. Parallel resistance is always less than the smallest resistor.',
    },
    {
      topic: 'Mechanics',
      q: 'What is the unit of momentum?',
      options: ['kg m/s', 'N', 'J', 'm/s\u00b2'],
      answer: 0,
      difficulty: 'easy',
      explanation: 'Momentum = mass \u00d7 velocity, so its unit is kg \u00d7 m/s = kg m/s.',
    },
  ],
  chemistry: [
    {
      topic: 'Atomic Structure & Bonding',
      q: 'What is the chemical symbol for gold?',
      options: ['Go', 'Gd', 'Ag', 'Au'],
      answer: 3,
    },
    {
      topic: 'Atomic Structure & Bonding',
      q: 'How many electrons does a neutral oxygen atom have (atomic number 8)?',
      options: ['6', '7', '8', '9'],
      answer: 2,
    },
    {
      topic: 'Atomic Structure & Bonding',
      q: 'Which type of bond involves the sharing of electron pairs?',
      options: ['Ionic', 'Covalent', 'Metallic', 'Hydrogen'],
      answer: 1,
    },
    {
      topic: 'Chemical Reactions',
      q: 'What is the pH of a neutral solution?',
      options: ['0', '7', '14', '1'],
      answer: 1,
    },
    {
      topic: 'Chemical Reactions',
      q: 'Which of these is a sign of a chemical reaction?',
      options: [
        'A change in colour',
        'The substance melting',
        'Water boiling',
        'Ice freezing',
      ],
      answer: 0,
    },
    {
      topic: 'Chemical Reactions',
      q: 'In a reaction, the substances you start with are called:',
      options: ['products', 'reactants', 'catalysts', 'precipitates'],
      answer: 1,
    },
    {
      topic: 'Organic Chemistry',
      q: 'Which element is present in all organic compounds?',
      options: ['Oxygen', 'Nitrogen', 'Carbon', 'Sulphur'],
      answer: 2,
    },
    {
      topic: 'Organic Chemistry',
      q: 'What is the simplest hydrocarbon, CH\u2084, called?',
      options: ['Ethane', 'Methane', 'Propane', 'Butane'],
      answer: 1,
    },
    {
      topic: 'Organic Chemistry',
      q: 'Alkanes are described as which type of hydrocarbon?',
      options: ['Unsaturated', 'Saturated', 'Aromatic', 'Polar'],
      answer: 1,
    },
    {
      topic: 'Atomic Structure & Bonding',
      q: 'The number of protons in an atom is its:',
      options: ['mass number', 'atomic number', 'valency', 'relative charge'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Atomic number = number of protons. Mass number = protons + neutrons.',
    },
    {
      topic: 'Chemical Reactions',
      q: 'Which gas turns limewater milky?',
      options: ['Hydrogen', 'Oxygen', 'Carbon dioxide', 'Nitrogen'],
      answer: 2,
      difficulty: 'easy',
      explanation: 'Carbon dioxide reacts with limewater to form a white precipitate of calcium carbonate, turning it milky.',
    },
    {
      topic: 'Organic Chemistry',
      q: 'What is the general formula of the alkenes?',
      options: ['C\u2099H\u2082\u2099\u208a\u2082', 'C\u2099H\u2082\u2099', 'C\u2099H\u2082\u2099\u208b\u2082', 'C\u2099H\u2099'],
      answer: 1,
      difficulty: 'medium',
      explanation: 'Alkenes contain one C=C double bond, giving the formula CnH2n.',
    },
    {
      topic: 'Chemical Reactions',
      q: 'A catalyst:',
      options: ['is used up in the reaction', 'speeds up a reaction without being used up', 'always increases the yield', 'changes the products formed'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'A catalyst lowers the activation energy so the reaction is faster, but it is not used up and does not change the products.',
    },
  ],
  biology: [
    {
      topic: 'Cells & Organisation',
      q: 'Which organelle is the site of cellular respiration?',
      options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Chloroplast'],
      answer: 2,
    },
    {
      topic: 'Cells & Organisation',
      q: 'What does a plant cell have that an animal cell does not?',
      options: ['Nucleus', 'Cell wall', 'Cytoplasm', 'Mitochondria'],
      answer: 1,
    },
    {
      topic: 'Cells & Organisation',
      q: 'Which structure controls what enters and leaves a cell?',
      options: ['Cell membrane', 'Nucleus', 'Ribosome', 'Vacuole'],
      answer: 0,
    },
    {
      topic: 'Human Biology',
      q: 'Which type of blood cell fights infection?',
      options: ['Red blood cell', 'White blood cell', 'Platelet', 'Plasma'],
      answer: 1,
    },
    {
      topic: 'Human Biology',
      q: 'Where does the digestion of food mainly begin in terms of enzyme action in the mouth?',
      options: ['Stomach', 'Saliva contains amylase', 'Small intestine', 'Liver'],
      answer: 1,
    },
    {
      topic: 'Human Biology',
      q: 'Which organ pumps blood around the body?',
      options: ['Liver', 'Lungs', 'Heart', 'Kidney'],
      answer: 2,
    },
    {
      topic: 'Ecology & Evolution',
      q: 'What is the process by which plants make their own food?',
      options: ['Respiration', 'Photosynthesis', 'Digestion', 'Fermentation'],
      answer: 1,
    },
    {
      topic: 'Ecology & Evolution',
      q: 'What is the term for an animal that hunts and eats other animals?',
      options: ['Prey', 'Producer', 'Predator', 'Decomposer'],
      answer: 2,
    },
    {
      topic: 'Ecology & Evolution',
      q: 'Which scientist is famous for the theory of evolution by natural selection?',
      options: ['Gregor Mendel', 'Charles Darwin', 'Louis Pasteur', 'Isaac Newton'],
      answer: 1,
    },
    {
      topic: 'Cells & Organisation',
      q: 'Which process moves water across a partially permeable membrane?',
      options: ['Diffusion', 'Osmosis', 'Active transport', 'Respiration'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Osmosis is the net movement of water across a partially permeable membrane from high to low water potential.',
    },
    {
      topic: 'Human Biology',
      q: 'Which blood vessel carries blood away from the heart?',
      options: ['Vein', 'Artery', 'Capillary', 'Ventricle'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Arteries carry blood away from the heart under high pressure; veins return it.',
    },
    {
      topic: 'Ecology & Evolution',
      q: 'In a food chain, energy is:',
      options: ['gained at each level', 'lost at each level', 'constant between levels', 'unlimited'],
      answer: 1,
      difficulty: 'medium',
      explanation: 'Energy is lost as heat at each trophic level, so fewer organisms can be supported further up the chain.',
    },
    {
      topic: 'Cells & Organisation',
      q: 'Enzymes are:',
      options: ['lipids', 'biological catalysts', 'hormones', 'vitamins'],
      answer: 1,
      difficulty: 'easy',
      explanation: 'Enzymes are proteins that act as biological catalysts, speeding up reactions without being used up.',
    },
  ],
  business: businessQuestionBank,
  business_legacy: [
    {
      topic: 'Business Activity & Factors of Production',
      q: 'Which of these is a primary sector activity?',
      options: ['Farming', 'Car manufacturing', 'Banking', 'Retail'],
      answer: 0,
    },
    {
      topic: 'Business Activity & Factors of Production',
      q: 'What are the four factors of production?',
      options: [
        'Land, labour, capital, enterprise',
        'Land, money, machines, workers',
        'Product, price, place, promotion',
        'Revenue, cost, profit, loss',
      ],
      answer: 0,
    },
    {
      topic: 'Business Activity & Factors of Production',
      q: 'In the factors of production, what does "capital" refer to?',
      options: [
        'Money in the bank only',
        'Man-made resources used to produce goods and services',
        'Natural resources from the earth',
        'The workers in a business',
      ],
      answer: 1,
    },
    {
      topic: 'Marketing',
      q: 'Which of these is NOT part of the marketing mix (the 4 Ps)?',
      options: ['Price', 'Product', 'Profit', 'Promotion'],
      answer: 2,
    },
    {
      topic: 'Marketing',
      q: 'What is market research?',
      options: [
        'Selling products in a market',
        'Gathering information about customers and competitors',
        'Advertising on television',
        'Setting the highest possible price',
      ],
      answer: 1,
    },
    {
      topic: 'Marketing',
      q: 'Primary research involves:',
      options: [
        'Collecting data directly from original sources',
        'Using already published reports',
        'Copying a competitor\u2019s data',
        'Guessing what customers want',
      ],
      answer: 0,
    },
    {
      topic: 'Finance & Accounts',
      q: 'What does "break-even point" mean?',
      options: [
        'When profit is maximised',
        'When total revenue equals total costs',
        'When a business first opens',
        'When market share is highest',
      ],
      answer: 1,
    },
    {
      topic: 'Finance & Accounts',
      q: 'Which is an example of a fixed cost?',
      options: ['Raw materials', 'Rent', 'Packaging', 'Sales commission'],
      answer: 1,
    },
    {
      topic: 'Finance & Accounts',
      q: 'Profit is calculated as:',
      options: [
        'Revenue \u2212 costs',
        'Revenue + costs',
        'Revenue \u00f7 costs',
        'Costs \u2212 revenue',
      ],
      answer: 0,
    },
  ],
  economics: [
    {
      topic: 'The Basic Economic Problem',
      q: 'What is scarcity in economics?',
      options: [
        'A shortage of money',
        'Limited resources relative to unlimited wants',
        'High unemployment',
        'Excess supply of goods',
      ],
      answer: 1,
    },
    {
      topic: 'The Basic Economic Problem',
      q: 'What is an opportunity cost?',
      options: [
        'The price of a good in a sale',
        'The next best alternative forgone when a choice is made',
        'The total cost of production',
        'The tax paid on income',
      ],
      answer: 1,
    },
    {
      topic: 'The Basic Economic Problem',
      q: 'The factors of production in economics are:',
      options: [
        'Land, labour, capital, enterprise',
        'Supply, demand, price, quantity',
        'Goods, services, needs, wants',
        'Imports, exports, taxes, subsidies',
      ],
      answer: 0,
    },
    {
      topic: 'Demand, Supply & Markets',
      q: 'If demand increases while supply stays the same, what happens to price?',
      options: ['It falls', 'It stays the same', 'It rises', 'It becomes zero'],
      answer: 2,
    },
    {
      topic: 'Demand, Supply & Markets',
      q: 'What is the equilibrium price?',
      options: [
        'The highest price buyers will pay',
        'The price where demand equals supply',
        'The lowest price sellers will accept',
        'The price set by the government',
      ],
      answer: 1,
    },
    {
      topic: 'Demand, Supply & Markets',
      q: 'A normal good is one where demand:',
      options: [
        'Falls when income rises',
        'Rises when income rises',
        'Is always zero',
        'Never changes',
      ],
      answer: 1,
    },
    {
      topic: 'Macroeconomics & Government',
      q: 'Which best describes inflation?',
      options: [
        'A fall in interest rates',
        'A general rise in the price level',
        'An increase in exports',
        'A reduction in taxes',
      ],
      answer: 1,
    },
    {
      topic: 'Macroeconomics & Government',
      q: 'What does GDP measure?',
      options: [
        'The total value of goods and services produced in an economy',
        'The amount of money in circulation',
        'The level of unemployment',
        'The government\u2019s debt',
      ],
      answer: 0,
    },
    {
      topic: 'Macroeconomics & Government',
      q: 'Unemployment is a measure of:',
      options: [
        'People without jobs who are actively seeking work',
        'People who choose not to work',
        'Students in full-time education',
        'Retired people',
      ],
      answer: 0,
    },
  ],
  dt: [
    {
      topic: 'Materials',
      q: 'Which material is a natural timber?',
      options: ['PVC', 'Oak', 'Aluminium', 'Acrylic'],
      answer: 1,
    },
    {
      topic: 'Materials',
      q: 'Which of these is a thermoplastic?',
      options: ['Epoxy resin', 'Melamine', 'PVC', 'Phenolic resin'],
      answer: 2,
    },
    {
      topic: 'Materials',
      q: 'A material that is strong under tension but weak under compression would most likely be a:',
      options: ['Ceramic', 'Wood', 'Concrete', 'Metal alloy'],
      answer: 1,
    },
    {
      topic: 'Design Process',
      q: 'What does CAD stand for?',
      options: [
        'Computer-Aided Design',
        'Computer-Assisted Drawing',
        'Creative Art Design',
        'Calculated Architecture Design',
      ],
      answer: 0,
    },
    {
      topic: 'Design Process',
      q: 'What is the purpose of a design brief?',
      options: [
        'To state the problem and needs to be solved',
        'To list the final cost of the product',
        'To order raw materials',
        'To hire a design team',
      ],
      answer: 0,
    },
    {
      topic: 'Design Process',
      q: 'Which of these is an example of iterative design?',
      options: [
        'Making one final product with no testing',
        'Repeatedly testing and improving a design',
        'Copying an existing product exactly',
        'Skipping the research stage',
      ],
      answer: 1,
    },
    {
      topic: 'Manufacturing & Production',
      q: 'What does CAM stand for?',
      options: [
        'Computer-Aided Manufacture',
        'Creative Art Method',
        'Cost And Materials',
        'Computer-Assisted Marketing',
      ],
      answer: 0,
    },
    {
      topic: 'Manufacturing & Production',
      q: 'Which production method is best for making large quantities of identical items?',
      options: ['Job production', 'Batch production', 'Mass (flow) production', 'One-off production'],
      answer: 2,
    },
    {
      topic: 'Manufacturing & Production',
      q: 'A quality control check involves:',
      options: [
        'Inspecting finished products against standards',
        'Only checking at the very end of a year',
        'Ignoring customer feedback',
        'Using the cheapest materials available',
      ],
      answer: 0,
    },
  ],
  cs: [
    {
      topic: 'Data Representation',
      q: 'What is the decimal value of the binary number 1010?',
      options: ['8', '9', '10', '12'],
      answer: 2,
    },
    {
      topic: 'Data Representation',
      q: 'How many bits are in one byte?',
      options: ['4', '8', '16', '32'],
      answer: 1,
    },
    {
      topic: 'Data Representation',
      q: 'Which number system uses base 16?',
      options: ['Binary', 'Decimal', 'Hexadecimal', 'Octal'],
      answer: 2,
    },
    {
      topic: 'Programming & Algorithms',
      q: 'Which data structure operates on a First-In-First-Out basis?',
      options: ['Stack', 'Queue', 'Tree', 'Graph'],
      answer: 1,
    },
    {
      topic: 'Programming & Algorithms',
      q: 'What does an algorithm\u2019s "time complexity" describe?',
      options: [
        'How long the code is',
        'How runtime grows as input size grows',
        'How many lines of code run',
        'The number of bugs in the code',
      ],
      answer: 1,
    },
    {
      topic: 'Programming & Algorithms',
      q: 'Which of these is an example of iteration (looping)?',
      options: ['An if statement', 'A for loop', 'A function call', 'A variable assignment'],
      answer: 1,
    },
    {
      topic: 'Computer Systems & Networks',
      q: 'What does CPU stand for?',
      options: [
        'Central Processing Unit',
        'Computer Personal Unit',
        'Central Program Utility',
        'Control Processing Unit',
      ],
      answer: 0,
    },
    {
      topic: 'Computer Systems & Networks',
      q: 'What is RAM used for?',
      options: [
        'Permanent long-term storage',
        'Temporary storage of data in use',
        'Connecting to the internet',
        'Cooling the processor',
      ],
      answer: 1,
    },
    {
      topic: 'Computer Systems & Networks',
      q: 'Which device forwards data packets between networks?',
      options: ['Monitor', 'Router', 'Keyboard', 'Speaker'],
      answer: 1,
    },
  ],
  accounting: [
    {
      topic: 'The Accounting Equation',
      q: 'What is the accounting equation?',
      options: [
        'Assets = Liabilities + Equity',
        'Revenue = Costs + Profit',
        'Assets = Revenue - Expenses',
        'Equity = Assets + Liabilities',
      ],
      answer: 0,
    },
    {
      topic: 'The Accounting Equation',
      q: 'Which of these is a current asset?',
      options: ['Machinery', 'Buildings', 'Cash', 'Goodwill'],
      answer: 2,
    },
    {
      topic: 'The Accounting Equation',
      q: 'What does a debit do to an asset account?',
      options: ['Increases it', 'Decreases it', 'Has no effect', 'Closes it'],
      answer: 0,
    },
    {
      topic: 'Financial Statements',
      q: 'Which financial statement shows a company\u2019s revenues and expenses over a period?',
      options: ['Balance sheet', 'Income statement', 'Cash flow statement', 'Statement of equity'],
      answer: 1,
    },
    {
      topic: 'Financial Statements',
      q: 'The balance sheet reports a company\u2019s financial position:',
      options: [
        'Over a period of time',
        'At a specific point in time',
        'Only at year end in cash',
        'In terms of market share',
      ],
      answer: 1,
    },
    {
      topic: 'Financial Statements',
      q: 'Which of these is a liability?',
      options: ['Inventory', 'Accounts receivable', 'Loan payable', 'Equipment'],
      answer: 2,
    },
    {
      topic: 'Ratios & Analysis',
      q: 'Gross profit is calculated as:',
      options: [
        'Sales \u2212 cost of goods sold',
        'Sales \u2212 all expenses',
        'Assets \u2212 liabilities',
        'Revenue + expenses',
      ],
      answer: 0,
    },
    {
      topic: 'Ratios & Analysis',
      q: 'The current ratio measures:',
      options: [
        'A company\u2019s ability to pay short-term debts',
        'Profitability over five years',
        'The number of employees',
        'Market share',
      ],
      answer: 0,
    },
    {
      topic: 'Ratios & Analysis',
      q: 'Which ratio shows how efficiently a business earns profit from sales?',
      options: ['Current ratio', 'Profit margin', 'Debt ratio', 'Inventory turnover'],
      answer: 1,
    },
  ],
  geography: [
    {
      topic: 'Physical Geography',
      q: 'Which is the longest river in the world?',
      options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'],
      answer: 1,
    },
    {
      topic: 'Physical Geography',
      q: 'Which type of plate boundary creates new crust?',
      options: ['Convergent', 'Transform', 'Divergent', 'Subduction'],
      answer: 2,
    },
    {
      topic: 'Physical Geography',
      q: 'What is the main cause of coastal erosion?',
      options: [
        'Wind and waves wearing away the land',
        'Volcanic activity',
        'Earthquakes',
        'Deforestation',
      ],
      answer: 0,
    },
    {
      topic: 'Human Geography',
      q: 'What is urbanisation?',
      options: [
        'The movement of people from cities to the countryside',
        'The growth in the proportion of people living in urban areas',
        'The building of roads',
        'A decline in population',
      ],
      answer: 1,
    },
    {
      topic: 'Human Geography',
      q: 'What does "migration" refer to?',
      options: [
        'The movement of people from one place to another',
        'The growth of plants',
        'The weather changing',
        'The building of houses',
      ],
      answer: 0,
    },
    {
      topic: 'Human Geography',
      q: 'Which of these is a push factor for migration?',
      options: [
        'Better jobs available',
        'War or natural disaster',
        'Higher wages',
        'Better healthcare',
      ],
      answer: 1,
    },
    {
      topic: 'Population & Settlement',
      q: 'What is the term for a city with a population over 10 million?',
      options: ['Metropolis', 'Megacity', 'Megalopolis', 'Conurbation'],
      answer: 1,
    },
    {
      topic: 'Population & Settlement',
      q: 'Population density is calculated as:',
      options: [
        'Population \u00f7 area',
        'Population \u00d7 area',
        'Population + area',
        'Population \u2212 area',
      ],
      answer: 0,
    },
    {
      topic: 'Population & Settlement',
      q: 'A settlement hierarchy ranks settlements by:',
      options: [
        'Size and importance',
        'Alphabetical order',
        'Age of buildings',
        'Distance from the sea',
      ],
      answer: 0,
    },
  ],
  history: [
    {
      topic: 'World War I',
      q: 'In which year did World War I begin?',
      options: ['1912', '1914', '1916', '1918'],
      answer: 1,
    },
    {
      topic: 'World War I',
      q: 'The assassination of which figure triggered the start of World War I?',
      options: [
        'Archduke Franz Ferdinand',
        'Kaiser Wilhelm II',
        'Tsar Nicholas II',
        'Winston Churchill',
      ],
      answer: 0,
    },
    {
      topic: 'World War I',
      q: 'The Treaty that ended World War I was the Treaty of:',
      options: ['Paris', 'Versailles', 'Berlin', 'Vienna'],
      answer: 1,
    },
    {
      topic: 'World War II',
      q: 'Who was the leader of Nazi Germany?',
      options: ['Mussolini', 'Stalin', 'Hitler', 'Franco'],
      answer: 2,
    },
    {
      topic: 'World War II',
      q: 'Which event triggered the start of World War II in Europe?',
      options: [
        'The bombing of Pearl Harbor',
        'The invasion of Poland',
        'The Battle of Britain',
        'The fall of France',
      ],
      answer: 1,
    },
    {
      topic: 'World War II',
      q: 'World War II ended in which year?',
      options: ['1943', '1944', '1945', '1946'],
      answer: 2,
    },
    {
      topic: 'The Cold War',
      q: 'The Cold War was primarily a rivalry between which two superpowers?',
      options: [
        'Britain and France',
        'USA and USSR',
        'Germany and Japan',
        'China and India',
      ],
      answer: 1,
    },
    {
      topic: 'The Cold War',
      q: 'What was the Berlin Wall a symbol of?',
      options: [
        'The division between East and West during the Cold War',
        'A celebration of unity',
        'A trade agreement',
        'A sporting event',
      ],
      answer: 0,
    },
    {
      topic: 'The Cold War',
      q: 'In which year did the Berlin Wall fall?',
      options: ['1987', '1989', '1991', '1993'],
      answer: 1,
    },
  ],
  art: [
    {
      topic: 'Elements of Art',
      q: 'Which of these are the primary colours?',
      options: [
        'Red, green, blue',
        'Red, yellow, blue',
        'Cyan, magenta, yellow',
        'Orange, green, purple',
      ],
      answer: 1,
    },
    {
      topic: 'Elements of Art',
      q: 'What does "perspective" refer to in art?',
      options: [
        'The use of bright colours',
        'Representing depth and distance',
        'The frame around a painting',
        'The artist\u2019s signature',
      ],
      answer: 1,
    },
    {
      topic: 'Elements of Art',
      q: 'Which element of art refers to the lightness or darkness of a colour?',
      options: ['Hue', 'Value', 'Texture', 'Line'],
      answer: 1,
    },
    {
      topic: 'Art Movements & Styles',
      q: 'Which art movement is Pablo Picasso most associated with?',
      options: ['Impressionism', 'Surrealism', 'Cubism', 'Realism'],
      answer: 2,
    },
    {
      topic: 'Art Movements & Styles',
      q: 'Impressionist painters were known for their focus on:',
      options: [
        'Precise, detailed realism',
        'Capturing light and momentary effects',
        'Geometric abstraction',
        'Religious iconography',
      ],
      answer: 1,
    },
    {
      topic: 'Art Movements & Styles',
      q: 'Which artist painted the Mona Lisa?',
      options: ['Michelangelo', 'Leonardo da Vinci', 'Raphael', 'Van Gogh'],
      answer: 1,
    },
    {
      topic: 'Techniques & Media',
      q: 'Which medium uses pigment mixed with water on a plaster surface?',
      options: ['Oil paint', 'Watercolour', 'Fresco', 'Pastel'],
      answer: 2,
    },
    {
      topic: 'Techniques & Media',
      q: 'What is the technique of scratching into a surface to create an image called?',
      options: ['Painting', 'Sgraffito', 'Collage', 'Mosaic'],
      answer: 1,
    },
    {
      topic: 'Techniques & Media',
      q: 'A sculpture made by adding material together is created using which method?',
      options: ['Carving', 'Modelling', 'Casting', 'Printing'],
      answer: 1,
    },
  ],
  add_math: [
    {
      topic: 'Functions & Calculus',
      q: 'What is the derivative of x\u00b2 with respect to x?',
      options: ['x', '2x', 'x\u00b2', '2'],
      answer: 1,
    },
    {
      topic: 'Functions & Calculus',
      q: 'What is the derivative of sin(x)?',
      options: ['cos(x)', '-cos(x)', 'sin(x)', 'tan(x)'],
      answer: 0,
    },
    {
      topic: 'Functions & Calculus',
      q: 'The gradient of a curve at a point is found by:',
      options: [
        'Differentiating the function',
        'Integrating the function',
        'Finding the y-intercept',
        'Solving for x = 0',
      ],
      answer: 0,
    },
    {
      topic: 'Trigonometry',
      q: 'What is sin(90\u00b0)?',
      options: ['0', '0.5', '1', 'undefined'],
      answer: 2,
    },
    {
      topic: 'Trigonometry',
      q: 'Which identity is always true?',
      options: [
        'sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1',
        'sin\u03b8 = 1/cos\u03b8',
        'tan\u03b8 = sin\u03b8 \u00d7 cos\u03b8',
        'cos\u03b8 = 1/sin\u03b8',
      ],
      answer: 0,
    },
    {
      topic: 'Trigonometry',
      q: 'What is tan(45\u00b0)?',
      options: ['0', '0.5', '1', 'undefined'],
      answer: 2,
    },
    {
      topic: 'Vectors & Kinematics',
      q: 'A vector has both:',
      options: ['magnitude only', 'direction only', 'magnitude and direction', 'neither'],
      answer: 2,
    },
    {
      topic: 'Vectors & Kinematics',
      q: 'Displacement is a vector, whereas distance is a:',
      options: ['vector', 'scalar', 'force', 'gradient'],
      answer: 1,
    },
    {
      topic: 'Vectors & Kinematics',
      q: 'If velocity is the derivative of displacement, then acceleration is the derivative of:',
      options: ['distance', 'velocity', 'time', 'mass'],
      answer: 1,
    },
  ],
  further_math: [
    {
      topic: 'Complex Numbers',
      q: 'What is i\u00b2, where i is the imaginary unit?',
      options: ['1', '-1', 'i', '-i'],
      answer: 1,
    },
    {
      topic: 'Complex Numbers',
      q: 'What is the modulus of the complex number 3 + 4i?',
      options: ['5', '7', '12', '25'],
      answer: 0,
    },
    {
      topic: 'Complex Numbers',
      q: 'The complex conjugate of a + bi is:',
      options: ['a - bi', '-a + bi', '-a - bi', 'a + b'],
      answer: 0,
    },
    {
      topic: 'Matrices & Determinants',
      q: 'What is the determinant of the matrix [[1, 2], [3, 4]]?',
      options: ['-2', '2', '10', '-10'],
      answer: 0,
    },
    {
      topic: 'Matrices & Determinants',
      q: 'The identity matrix, when multiplied by any matrix A, gives:',
      options: ['A', 'The zero matrix', 'The transpose of A', 'The inverse of A'],
      answer: 0,
    },
    {
      topic: 'Matrices & Determinants',
      q: 'A matrix is singular when its determinant is:',
      options: ['1', '0', 'positive', 'negative'],
      answer: 1,
    },
    {
      topic: 'Proof, Series & Induction',
      q: 'What is the sum of the first n natural numbers?',
      options: ['n\u00b2', 'n(n+1)/2', 'n(n-1)/2', '2n'],
      answer: 1,
    },
    {
      topic: 'Proof, Series & Induction',
      q: 'Mathematical induction proves a statement by:',
      options: [
        'Checking one example only',
        'Proving a base case and an inductive step',
        'Guessing the answer',
        'Using a calculator',
      ],
      answer: 1,
    },
    {
      topic: 'Proof, Series & Induction',
      q: 'A proof by contradiction works by:',
      options: [
        'Assuming the opposite is true and reaching a contradiction',
        'Showing many examples',
        'Using a diagram',
        'Estimating the result',
      ],
      answer: 0,
    },
  ],
  psychology: [
    {
      topic: 'Research Methods',
      q: 'An independent variable is the one that is:',
      options: [
        'Measured as the outcome',
        'Changed or manipulated by the researcher',
        'Kept constant',
        'Ignored',
      ],
      answer: 1,
    },
    {
      topic: 'Research Methods',
      q: 'A hypothesis is:',
      options: [
        'A proven fact',
        'A testable prediction',
        'A random guess',
        'The conclusion of a study',
      ],
      answer: 1,
    },
    {
      topic: 'Research Methods',
      q: 'In a laboratory experiment, the aim is to achieve high:',
      options: ['external validity', 'control over variables', 'sample size only', 'cost'],
      answer: 1,
    },
    {
      topic: 'Biological Psychology',
      q: 'Which part of the brain is most linked to memory formation?',
      options: ['Cerebellum', 'Hippocampus', 'Brainstem', 'Corpus callosum'],
      answer: 1,
    },
    {
      topic: 'Biological Psychology',
      q: 'Neurons communicate with each other across a gap called the:',
      options: ['axon', 'synapse', 'dendrite', 'myelin'],
      answer: 1,
    },
    {
      topic: 'Biological Psychology',
      q: 'Which nervous system controls the "fight or flight" response?',
      options: ['Sympathetic', 'Parasympathetic', 'Somatic', 'Central only'],
      answer: 0,
    },
    {
      topic: 'Social & Developmental',
      q: 'Who founded psychoanalysis?',
      options: ['Skinner', 'Freud', 'Pavlov', 'Piaget'],
      answer: 1,
    },
    {
      topic: 'Social & Developmental',
      q: 'Classical conditioning is most associated with which researcher?',
      options: ['Bandura', 'Maslow', 'Pavlov', 'Erikson'],
      answer: 2,
    },
    {
      topic: 'Social & Developmental',
      q: 'Conformity refers to:',
      options: [
        'Changing behaviour to match a group',
        'Always disagreeing with others',
        'Ignoring social norms',
        'Acting alone',
      ],
      answer: 0,
    },
  ],
  sociology: [
    {
      topic: 'Theory & Methods',
      q: 'What is the term for the shared norms, values, and beliefs of a society?',
      options: ['Culture', 'Economy', 'Polity', 'Bureaucracy'],
      answer: 0,
    },
    {
      topic: 'Theory & Methods',
      q: 'Which sociologist is most associated with conflict theory?',
      options: ['Durkheim', 'Weber', 'Marx', 'Comte'],
      answer: 2,
    },
    {
      topic: 'Theory & Methods',
      q: 'Quantitative data is data that is:',
      options: ['numerical', 'descriptive', 'opinion-based', 'visual'],
      answer: 0,
    },
    {
      topic: 'Social Stratification',
      q: 'What does "social stratification" refer to?',
      options: [
        'The study of social media',
        'A hierarchical arrangement of social classes',
        'Population distribution',
        'The process of urbanisation',
      ],
      answer: 1,
    },
    {
      topic: 'Social Stratification',
      q: 'Social mobility refers to:',
      options: [
        'Movement between social classes',
        'Physical movement of people',
        'Changing jobs within the same role',
        'Migration between countries',
      ],
      answer: 0,
    },
    {
      topic: 'Social Stratification',
      q: 'The "caste system" is an example of a system based on:',
      options: ['achievement', 'ascribed status at birth', 'wealth only', 'education'],
      answer: 1,
    },
    {
      topic: 'Family & Education',
      q: 'Which type of family consists of parents and their children only?',
      options: ['Extended family', 'Nuclear family', 'Reconstituted family', 'Lone-parent family'],
      answer: 1,
    },
    {
      topic: 'Family & Education',
      q: 'The "hidden curriculum" in schools refers to:',
      options: [
        'The formal subject content taught',
        'The informal norms and values learned at school',
        'Homework set each week',
        'Exam preparation only',
      ],
      answer: 1,
    },
    {
      topic: 'Family & Education',
      q: 'Socialisation is the process of:',
      options: [
        'Learning the norms and values of society',
        'Moving to a new country',
        'Choosing a career',
        'Building a family home',
      ],
      answer: 0,
    },
  ],
  eng_lit: [
    {
      topic: 'Poetry',
      q: 'What is a simile?',
      options: [
        'A comparison using "like" or "as"',
        'A word that sounds like its meaning',
        'An exaggeration for effect',
        'A repeated consonant sound',
      ],
      answer: 0,
    },
    {
      topic: 'Poetry',
      q: 'A metaphor is:',
      options: [
        'A comparison without using "like" or "as"',
        'A comparison using "like" or "as"',
        'A repeated vowel sound',
        'A question that needs no answer',
      ],
      answer: 0,
    },
    {
      topic: 'Poetry',
      q: 'What is the repetition of initial consonant sounds called?',
      options: ['Assonance', 'Alliteration', 'Onomatopoeia', 'Rhyme'],
      answer: 1,
    },
    {
      topic: 'Prose',
      q: 'Who wrote "Romeo and Juliet"?',
      options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'George Orwell'],
      answer: 1,
    },
    {
      topic: 'Prose',
      q: 'Who wrote "1984"?',
      options: ['George Orwell', 'Aldous Huxley', 'Ray Bradbury', 'H.G. Wells'],
      answer: 0,
    },
    {
      topic: 'Prose',
      q: 'The main character of a story is called the:',
      options: ['antagonist', 'protagonist', 'narrator', 'foil'],
      answer: 1,
    },
    {
      topic: 'Drama',
      q: 'In "Romeo and Juliet", which family does Juliet belong to?',
      options: ['Montague', 'Capulet', 'Escalus', 'Benvolio'],
      answer: 1,
    },
    {
      topic: 'Drama',
      q: 'A soliloquy is:',
      options: [
        'A speech by a character alone revealing their thoughts',
        'A conversation between two characters',
        'A stage direction',
        'A poem within a play',
      ],
      answer: 0,
    },
    {
      topic: 'Drama',
      q: 'Who wrote the play "Macbeth"?',
      options: ['Christopher Marlowe', 'William Shakespeare', 'Ben Jonson', 'Thomas Kyd'],
      answer: 1,
    },
  ],
  global_perspectives: [
    {
      topic: 'Global Issues',
      q: 'What is a "global issue"?',
      options: [
        'A problem only in one city',
        'An issue that affects multiple countries and requires cooperation',
        'A personal disagreement',
        'A local school policy',
      ],
      answer: 1,
    },
    {
      topic: 'Global Issues',
      q: 'Which of these is an example of a global issue?',
      options: [
        'A traffic jam in one street',
        'Climate change',
        'A broken window',
        'A local election',
      ],
      answer: 1,
    },
    {
      topic: 'Global Issues',
      q: 'Globalisation refers to:',
      options: [
        'The increasing interconnection of countries and economies',
        'The isolation of nations',
        'A decline in trade',
        'The growth of a single city',
      ],
      answer: 0,
    },
    {
      topic: 'Sustainability',
      q: 'What does "sustainability" mean?',
      options: [
        'Meeting present needs without compromising future generations',
        'Maximising short-term profit',
        'Using up all available resources',
        'Building taller cities',
      ],
      answer: 0,
    },
    {
      topic: 'Sustainability',
      q: 'Which of these is a renewable energy source?',
      options: ['Coal', 'Solar', 'Oil', 'Natural gas'],
      answer: 1,
    },
    {
      topic: 'Sustainability',
      q: 'The "three pillars" of sustainability are often described as:',
      options: [
        'Economic, social, and environmental',
        'Political, military, and cultural',
        'Local, national, and global',
        'Past, present, and future',
      ],
      answer: 0,
    },
    {
      topic: 'Perspectives & Research',
      q: 'What is the purpose of evaluating different perspectives?',
      options: [
        'To find the single correct answer',
        'To critically compare viewpoints and evidence',
        'To ignore disagreement',
        'To pick the most popular opinion',
      ],
      answer: 1,
    },
    {
      topic: 'Perspectives & Research',
      q: 'A reliable source of information is one that is:',
      options: [
        'Accurate, credible, and well-evidenced',
        'Always the first result found',
        'Based on opinion only',
        'Popular on social media',
      ],
      answer: 0,
    },
    {
      topic: 'Perspectives & Research',
      q: 'What is "bias" in a source?',
      options: [
        'A one-sided or unfair perspective',
        'A balanced argument',
        'Factual accuracy',
        'A large amount of data',
      ],
      answer: 0,
    },
  ],
};

// Merge the supplementary bank in so every subject has a pool deep enough to
// build a full 15-question quiz (focus + same-topic + spaced recall).
Object.entries(extraQuestions).forEach(([code, extra]) => {
  questions[code] = [...(questions[code] ?? []), ...extra];
});

// Mathematics follows the Edexcel eight-strand structure, so its question bank
// lives in ./mathEdexcel.ts and replaces the older four-strand topic list.
questions.math = mathQuestionBank;

// Chinese (Mandarin) uses the dedicated Writing / Reading / Listening / Speaking /
// Pinyin structure from ./mandarin so every quiz stays on its own skill.
questions.mandarin = mandarinQuestionBank;

// Physics, Chemistry and Biology use the unit → chapter structure in ./science,
// where every chapter carries its own 15-question deck.
questions.physics = scienceQuestionBank('physics');
questions.chemistry = scienceQuestionBank('chemistry');
questions.biology = scienceQuestionBank('biology');

// Design & Technology, Economics and Computer Science follow the same
// unit → chapter structure (see ./dt, ./economics, ./computerScience).
questions.dt = appliedQuestionBank('dt');
questions.economics = appliedQuestionBank('economics');
questions.cs = appliedQuestionBank('cs');

// English Language and English Literature follow the same unit → chapter
// structure (see ./englishLanguage, ./englishLiterature).
questions.english = appliedQuestionBank('english');
questions.eng_lit = appliedQuestionBank('eng_lit');

// Accounting and Geography follow the same unit → chapter structure
// (see ./accounting, ./geography).
questions.accounting = appliedQuestionBank('accounting');
questions.geography = appliedQuestionBank('geography');

// History, Art & Design, Additional Mathematics, Further Mathematics, Psychology,
// Sociology and Global Perspectives use the same unit → chapter structure
// (see ./history, ./artDesign, ./addMath, ./furtherMath, ./psychology,
// ./sociology, ./globalPerspectives).
[
  'history',
  'art',
  'add_math',
  'further_math',
  'psychology',
  'sociology',
  'global_perspectives',
].forEach((code) => {
  questions[code] = appliedQuestionBank(code);
});