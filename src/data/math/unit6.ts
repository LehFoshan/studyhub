import type { MathSectionSeed } from './types';

export const mathSection6: MathSectionSeed = {
  section: 6,
  title: 'Trigonometry and Vectors',
  overview:
    'Right-angled triangles with Pythagoras and SOHCAHTOA, then the sine and cosine rules for any triangle, 3D problems and vector geometry.',
  objectives: [
    'Find missing sides and angles in right-angled triangles.',
    'Use the sine and cosine rules in non-right-angled triangles.',
    'Apply Pythagoras and trigonometry in three dimensions.',
    'Work with column vectors, magnitude and parallel vectors.',
  ],
  examTip:
    'Label opposite, adjacent and hypotenuse relative to the angle before choosing a ratio. For non-right triangles, check whether you have a matching side-and-angle pair.',
  subtopics: [
    {
      title: 'Pythagoras',
      level: 'Level 4-5',
      notes: [
        'a\u00b2 + b\u00b2 = c\u00b2, where c is the hypotenuse opposite the right angle.',
        'Add the squares to find the hypotenuse; subtract to find a shorter side.',
        'Square root at the end and keep units.',
      ],
      mcqs: [
        {
          q: 'A right-angled triangle has legs 6 cm and 8 cm. Find the hypotenuse.',
          options: ['10 cm', '14 cm', '48 cm', '12 cm'],
          answer: 0,
          difficulty: 'easy',
          explanation: '\u221a(36 + 64) = \u221a100 = 10 cm.',
        },
        {
          q: 'A right-angled triangle has hypotenuse 13 cm and one side 5 cm. Find the third side.',
          options: ['12 cm', '8 cm', '14 cm', '18 cm'],
          answer: 0,
          difficulty: 'easy',
          explanation: '\u221a(169 \u2212 25) = \u221a144 = 12 cm.',
        },
      ],
    },
    {
      title: 'Trigonometry',
      level: 'Level 4-5',
      notes: [
        'SOHCAHTOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.',
        'Only applies to right-angled triangles.',
        'Use the inverse function (sin\u207b\u00b9, cos\u207b\u00b9, tan\u207b\u00b9) to find an angle.',
      ],
      mcqs: [
        {
          q: 'Which ratio is opposite \u00f7 adjacent?',
          options: ['tan', 'sin', 'cos', 'sec'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'TOA: tan of an angle equals opposite divided by adjacent.',
        },
        {
          q: 'A right-angled triangle has an angle of 30\u00b0 and a hypotenuse of 10 cm. Find the opposite side.',
          options: ['5 cm', '8.66 cm', '10 cm', '20 cm'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'opposite = hypotenuse \u00d7 sin 30\u00b0 = 10 \u00d7 0.5 = 5 cm.',
        },
      ],
    },
    {
      title: 'Trigonometry Common Values',
      level: 'Level 4-5',
      notes: [
        'sin 30\u00b0 = 0.5, cos 60\u00b0 = 0.5 and tan 45\u00b0 = 1.',
        'sin 45\u00b0 = cos 45\u00b0 = \u221a2/2 \u2248 0.707.',
        'sin 90\u00b0 = 1 and cos 0\u00b0 = 1; tan 90\u00b0 is undefined.',
      ],
      mcqs: [
        {
          q: 'What is cos 60\u00b0?',
          options: ['0.5', '\u221a3/2', '1', '0'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'cos 60\u00b0 = 0.5, and sin 30\u00b0 equals the same value.',
        },
        {
          q: 'What is tan 45\u00b0?',
          options: ['1', '0', '0.5', 'Undefined'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'At 45\u00b0 the opposite and adjacent sides are equal, so tan 45\u00b0 = 1.',
        },
      ],
    },
    {
      title: 'Sine Rule',
      level: 'Level 6-7',
      notes: [
        'a/sin A = b/sin B = c/sin C, using sides opposite the matching angles.',
        'Use it when you have a matching side-and-angle pair plus one more piece of information.',
        'The ambiguous case means two possible triangles can exist for a given SSA arrangement.',
      ],
      mcqs: [
        {
          q: 'In a triangle, a = 8 cm, angle A = 40\u00b0 and angle B = 60\u00b0. Which rule finds b?',
          options: ['The sine rule', 'The cosine rule', 'Pythagoras', 'SOHCAHTOA'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'There is a matching side and angle pair (a and A), so use a/sin A = b/sin B.',
        },
        {
          q: 'Using the sine rule, b = a sin B \u00f7 sin A. With a = 8, A = 40\u00b0, B = 60\u00b0, find b to 2 decimal places.',
          options: ['10.78 cm', '7.42 cm', '6.13 cm', '12.00 cm'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'b = 8 \u00d7 sin 60\u00b0 \u00f7 sin 40\u00b0 = 6.928 \u00f7 0.643 \u2248 10.78 cm.',
        },
      ],
    },
    {
      title: 'Cosine Rule',
      level: 'Level 6-7',
      notes: [
        'a\u00b2 = b\u00b2 + c\u00b2 \u2212 2bc cos A.',
        'Use it when you have two sides and the included angle, or all three sides.',
        'Rearrange to cos A = (b\u00b2 + c\u00b2 \u2212 a\u00b2) / 2bc to find an angle.',
      ],
      mcqs: [
        {
          q: 'In triangle ABC, a = 7 cm, b = 9 cm and angle C = 40\u00b0. Find side c to 3 significant figures.',
          options: ['5.79 cm', '7.50 cm', '9.40 cm', '11.2 cm'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'c\u00b2 = 49 + 81 \u2212 126 cos 40\u00b0 \u2248 33.5, so c \u2248 5.79 cm.',
        },
        {
          q: 'The cosine rule is needed when you know:',
          options: ['Two sides and the included angle', 'Two angles and one side', 'A right angle and one side', 'Only one angle'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'With two sides and the angle between them, no matching side-and-angle pair exists, so use the cosine rule.',
        },
      ],
    },
    {
      title: '3D Pythagoras and Trigonometry',
      level: 'Level 6-7',
      notes: [
        'Find a diagonal of a face first, then use it as a side in the triangle containing the space diagonal.',
        'The space diagonal of a cuboid a \u00d7 b \u00d7 c is \u221a(a\u00b2 + b\u00b2 + c\u00b2).',
        'Draw the triangle you are working in so it is clear which lengths are involved.',
      ],
      mcqs: [
        {
          q: 'Find the space diagonal of a cuboid measuring 3 cm by 4 cm by 12 cm.',
          options: ['13 cm', '19 cm', '15 cm', '7 cm'],
          answer: 0,
          difficulty: 'hard',
          explanation: '\u221a(9 + 16 + 144) = \u221a169 = 13 cm.',
        },
        {
          q: 'The space diagonal formula for a cuboid a \u00d7 b \u00d7 c is:',
          options: ['\u221a(a\u00b2 + b\u00b2 + c\u00b2)', 'a + b + c', '\u221a(a\u00b2 + b\u00b2)', 'abc'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Apply Pythagoras twice, which gives the three-dimensional version.',
        },
      ],
    },
    {
      title: 'Column Vectors',
      level: 'Level 4-5',
      notes: [
        'A column vector (x, y) means x across and y up.',
        'Add and subtract vectors component by component.',
        'Multiply a vector by a scalar to change its length.',
      ],
      mcqs: [
        {
          q: 'Work out (3, 4) + (2, \u22121).',
          options: ['(5, 3)', '(1, 5)', '(5, 5)', '(6, \u22124)'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Add matching components: 3 + 2 = 5 and 4 + (\u22121) = 3.',
        },
        {
          q: 'What is 2 \u00d7 (3, \u22125)?',
          options: ['(6, \u221210)', '(5, \u22123)', '(6, \u22125)', '(3, \u221210)'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Multiply each component by 2.',
        },
      ],
    },
    {
      title: 'Vectors',
      level: 'Level 6-7',
      notes: [
        'Magnitude = \u221a(x\u00b2 + y\u00b2).',
        'Two vectors are parallel if one is a scalar multiple of the other.',
        'Vector paths follow nose-to-tail addition, e.g. AB + BC = AC.',
      ],
      mcqs: [
        {
          q: 'Find the magnitude of the vector (3, 4).',
          options: ['5', '7', '12', '25'],
          answer: 0,
          difficulty: 'easy',
          explanation: '\u221a(9 + 16) = \u221a25 = 5.',
        },
        {
          q: 'Which vector is parallel to (2, 5)?',
          options: ['(4, 10)', '(5, 2)', '(\u22122, 5)', '(2, \u22125)'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(4, 10) = 2 \u00d7 (2, 5), so they are parallel.',
        },
      ],
    },
  ],
};