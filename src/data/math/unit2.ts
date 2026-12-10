import type { MathSectionSeed } from './types';

export const mathSection2: MathSectionSeed = {
  section: 2,
  title: 'Algebra',
  overview:
    'Manipulating expressions, equations, formulae and functions \u2014 from collecting like terms through to surds, quadratics, inequalities, sequences and proof. Algebra carries the most marks of any strand.',
  objectives: [
    'Simplify, expand and factorise expressions fluently.',
    'Solve equations, inequalities and pairs of simultaneous equations.',
    'Use function notation, sequences and formal proof with the right justification.',
  ],
  examTip:
    'Show the line where you rearrange before substituting. Algebra marks are awarded for technique, so keep every stage visible.',
  subtopics: [
    {
      title: 'Collecting Like Terms',
      level: 'Level 1-3',
      notes: [
        'Like terms have exactly the same letter part with the same powers.',
        'Add or subtract the coefficients and keep the letter part unchanged.',
        'Deal with signs carefully: 4x \u2212 (x) means subtract one x, giving 3x.',
      ],
      mcqs: [
        {
          q: 'Simplify 3a + 5a \u2212 2a.',
          options: ['6a', '10a', '6a\u00b2', '2a'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The coefficients are 3 + 5 \u2212 2 = 6, so the simplified expression is 6a.',
        },
        {
          q: 'Simplify 4x\u00b2 + 2x \u2212 x\u00b2 + 3x.',
          options: ['3x\u00b2 + 5x', '3x\u00b2 + 5', '4x\u00b2 + 5x', '3x\u2074 + 5x'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'x\u00b2 terms: 4 \u2212 1 = 3x\u00b2. x terms: 2 + 3 = 5x. Result 3x\u00b2 + 5x.',
        },
      ],
    },
    {
      title: 'Powers and Roots',
      level: 'Level 4-5',
      notes: [
        'A power counts repeated multiplication: 2\u2075 means five 2s multiplied together.',
        'The square root undoes squaring; the cube root undoes cubing.',
        'Learn the squares to 15 and the cubes to 5 to save time in the exam.',
      ],
      mcqs: [
        {
          q: 'Work out 2\u2075.',
          options: ['32', '10', '25', '16'],
          answer: 0,
          difficulty: 'easy',
          explanation: '2 \u00d7 2 \u00d7 2 \u00d7 2 \u00d7 2 = 32; 2 \u00d7 5 = 10 is a common slip.',
        },
        {
          q: 'Work out the cube root of 27.',
          options: ['3', '9', '13.5', '81'],
          answer: 0,
          difficulty: 'easy',
          explanation: '3 \u00d7 3 \u00d7 3 = 27, so the cube root of 27 is 3.',
        },
      ],
    },
    {
      title: 'Rules of Indices: Negative Powers',
      level: 'Level 4-5',
      notes: [
        'A negative index means a reciprocal: x\u207b\u207f = 1/x\u207f.',
        'Anything to the power zero equals 1.',
        'When multiplying powers of the same base, add the indices; when dividing, subtract.',
      ],
      mcqs: [
        {
          q: 'Write 2\u207b\u00b3 as a fraction.',
          options: ['1/8', '8', '\u22128', '1/6'],
          answer: 0,
          difficulty: 'medium',
          explanation: '2\u207b\u00b3 = 1/2\u00b3 = 1/8.',
        },
        {
          q: 'Work out 3\u207b\u00b2 \u00d7 3\u2075.',
          options: ['27', '9', '81', '1/9'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Add the indices: 3\u207b\u00b2\u207a\u2075 = 3\u00b3 = 27.',
        },
      ],
    },
    {
      title: 'Rules of Indices: Fractional Powers',
      level: 'Level 6-7',
      notes: [
        'x^(1/n) means the nth root of x, so x^(1/2) = \u221ax.',
        'The denominator is the root and the numerator is the power: x^(m/n) = (x^(1/n))^m.',
        'Take the root first \u2014 the numbers stay small and manageable.',
      ],
      mcqs: [
        {
          q: 'Work out 16^(3/4).',
          options: ['8', '12', '64', '4'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'The fourth root of 16 is 2, and 2\u00b3 = 8.',
        },
        {
          q: 'Work out 27^(2/3).',
          options: ['9', '18', '3', '81'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'The cube root of 27 is 3, and 3\u00b2 = 9.',
        },
      ],
    },
    {
      title: 'Expanding Single Brackets',
      level: 'Level 1-3',
      notes: [
        'Multiply every term inside the bracket by the term outside.',
        'A negative multiplier flips the sign of every term inside.',
        'Check by substituting a small value of x into both versions.',
      ],
      mcqs: [
        {
          q: 'Expand 3(x + 4).',
          options: ['3x + 12', '3x + 4', 'x + 12', '3x + 7'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Multiply both terms by 3: 3 \u00d7 x = 3x and 3 \u00d7 4 = 12.',
        },
        {
          q: 'Expand \u22122(3x \u2212 5).',
          options: ['\u22126x + 10', '\u22126x \u2212 10', '6x \u2212 10', '\u22126x + 5'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A negative times negative gives a positive: \u22122 \u00d7 \u22125 = +10.',
        },
      ],
    },
    {
      title: 'Expanding Double Brackets',
      level: 'Level 4-5',
      notes: [
        'Multiply every term in the first bracket by every term in the second \u2014 four products.',
        'Collect the two middle terms to simplify.',
        'Look out for a negative sign on the second bracket: it flips every term.',
      ],
      mcqs: [
        {
          q: 'Expand and simplify (x + 3)(x + 5).',
          options: ['x\u00b2 + 8x + 15', 'x\u00b2 + 15x + 8', 'x\u00b2 + 8x + 8', 'x\u00b2 + 15'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'x\u00b2 + 5x + 3x + 15 = x\u00b2 + 8x + 15.',
        },
        {
          q: 'Expand and simplify (2x \u2212 1)(x + 4).',
          options: ['2x\u00b2 + 7x \u2212 4', '2x\u00b2 \u2212 7x \u2212 4', '2x\u00b2 + 7x + 4', '2x\u00b2 + 9x \u2212 4'],
          answer: 0,
          difficulty: 'hard',
          explanation: '2x\u00b2 + 8x \u2212 x \u2212 4 = 2x\u00b2 + 7x \u2212 4.',
        },
      ],
    },
    {
      title: 'Expanding Triple Brackets',
      level: 'Level 6-7',
      notes: [
        'Expand two brackets first, then multiply the result by the third bracket.',
        'Keep the expanded result in a bracket to avoid sign errors.',
        'Check the final number of terms before collecting: four terms multiplied by two gives eight products.',
      ],
      mcqs: [
        {
          q: 'Expand and simplify (x + 1)(x + 2)(x + 3).',
          options: ['x\u00b3 + 6x\u00b2 + 11x + 6', 'x\u00b3 + 6x\u00b2 + 6x + 6', 'x\u00b3 + 5x\u00b2 + 11x + 6', 'x\u00b3 + 6x\u00b2 + 11x + 5'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(x + 1)(x + 2) = x\u00b2 + 3x + 2, then (x\u00b2 + 3x + 2)(x + 3) = x\u00b3 + 6x\u00b2 + 11x + 6.',
        },
        {
          q: 'Expand and simplify (x + 2)(x \u2212 1)(x + 1).',
          options: ['x\u00b3 + 2x\u00b2 \u2212 x \u2212 2', 'x\u00b3 + 2x\u00b2 + x \u2212 2', 'x\u00b3 \u2212 2x\u00b2 \u2212 x + 2', 'x\u00b3 + 2x\u00b2 \u2212 x + 2'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(x \u2212 1)(x + 1) = x\u00b2 \u2212 1, then (x + 2)(x\u00b2 \u2212 1) = x\u00b3 + 2x\u00b2 \u2212 x \u2212 2.',
        },
      ],
    },
    {
      title: 'Factorising into Single Brackets',
      level: 'Level 4-5',
      notes: [
        'Find the highest common factor of the coefficients and of the letters.',
        'Write the HCF outside and the remaining terms inside the bracket.',
        'Expand mentally to check the factorisation is correct.',
      ],
      mcqs: [
        {
          q: 'Factorise fully 6x\u00b2 + 9x.',
          options: ['3x(2x + 3)', '3(2x\u00b2 + 3x)', '6x(x + 9)', 'x(6x + 9)'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The highest common factor is 3x: 6x\u00b2 \u00f7 3x = 2x and 9x \u00f7 3x = 3.',
        },
        {
          q: 'Factorise fully 4y\u00b3 \u2212 8y\u00b2.',
          options: ['4y\u00b2(y \u2212 2)', '4y(y\u00b2 \u2212 2y)', '2y\u00b2(2y \u2212 4)', 'y\u00b2(4y \u2212 8)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The HCF is 4y\u00b2, leaving 4y\u00b2(y \u2212 2).',
        },
      ],
    },
    {
      title: 'Surds: The Basics',
      level: 'Level 6-7',
      notes: [
        'Simplify a surd by finding the largest square factor: \u221a12 = \u221a4 \u00d7 \u221a3 = 2\u221a3.',
        'Multiplication and division of surds follow \u221aa \u00d7 \u221ab = \u221a(ab).',
        'Only add or subtract surds that are the same, e.g. 3\u221a5 + 2\u221a5 = 5\u221a5.',
      ],
      mcqs: [
        {
          q: 'Simplify \u221a12.',
          options: ['2\u221a3', '3\u221a2', '6\u221a2', '4\u221a3'],
          answer: 0,
          difficulty: 'medium',
          explanation: '\u221a12 = \u221a(4 \u00d7 3) = 2\u221a3.',
        },
        {
          q: 'Work out \u221a8 \u00d7 \u221a2.',
          options: ['4', '16', '2\u221a2', '\u221a10'],
          answer: 0,
          difficulty: 'medium',
          explanation: '\u221a8 \u00d7 \u221a2 = \u221a16 = 4.',
        },
      ],
    },
    {
      title: 'Surds: Rationalising and Harder Surds',
      level: 'Level 8-9',
      notes: [
        'To rationalise 1/\u221an, multiply top and bottom by \u221an.',
        'For a denominator a + \u221ab, multiply by the conjugate a \u2212 \u221ab.',
        'The denominator becomes a difference of two squares, which removes the surd.',
      ],
      mcqs: [
        {
          q: 'Rationalise 1/\u221a3.',
          options: ['\u221a3/3', '3/\u221a3', '\u221a3', '1/(3\u221a3)'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Multiply top and bottom by \u221a3: \u221a3/3.',
        },
        {
          q: 'Rationalise 3/(2 + \u221a5).',
          options: ['3\u221a5 \u2212 6', '6 \u2212 3\u221a5', '3 + \u221a5', '(2 \u2212 \u221a5)/3'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Multiply top and bottom by (2 \u2212 \u221a5): the denominator becomes 4 \u2212 5 = \u22121, so 3(2 \u2212 \u221a5)/(\u22121) = 3\u221a5 \u2212 6.',
        },
      ],
    },
    {
      title: 'Forming Expressions, Equations and Formulae',
      level: 'Level 1-3',
      notes: [
        'An expression has no equals sign; an equation does; a formula links two or more variables.',
        'Translate words in order: "5 less than twice n" means 2n \u2212 5.',
        'Use the context to define your letter clearly, e.g. let x be the smaller number.',
      ],
      mcqs: [
        {
          q: 'Which expression means "5 less than twice n"?',
          options: ['2n \u2212 5', '5 \u2212 2n', '2(n \u2212 5)', '5n \u2212 2'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Twice n is 2n, and 5 less means subtract 5 from it.',
        },
        {
          q: 'A rectangle has width w and length w + 3. Which expression gives its perimeter?',
          options: ['4w + 6', '2w + 3', 'w\u00b2 + 3w', '4w + 3'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Perimeter = 2(w) + 2(w + 3) = 4w + 6.',
        },
      ],
    },
    {
      title: 'Solving Equations',
      level: 'Level 4-5',
      notes: [
        'Undo operations in reverse order, doing the same thing to both sides.',
        'Expand brackets first if the equation contains them.',
        'Check your answer by substituting it back into the original equation.',
      ],
      mcqs: [
        {
          q: 'Solve 4x + 7 = 31.',
          options: ['x = 6', 'x = 5', 'x = 9.5', 'x = 24'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Subtract 7 to get 4x = 24, then divide by 4: x = 6.',
        },
        {
          q: 'Solve 2(x \u2212 3) = 14.',
          options: ['x = 10', 'x = 4', 'x = 8', 'x = 11'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Divide by 2: x \u2212 3 = 7, so x = 10.',
        },
      ],
    },
    {
      title: 'Substitution',
      level: 'Level 4-5',
      notes: [
        'Replace each letter with its value and use brackets around negative values.',
        'Follow BIDMAS after substituting.',
        'Write the substitution line out, then the simplified line.',
      ],
      mcqs: [
        {
          q: 'Work out 3x\u00b2 \u2212 2y when x = 2 and y = 5.',
          options: ['2', '22', '\u22122', '14'],
          answer: 0,
          difficulty: 'medium',
          explanation: '3(2)\u00b2 \u2212 2(5) = 3 \u00d7 4 \u2212 10 = 12 \u2212 10 = 2.',
        },
        {
          q: 'Work out (a + b)\u00b2 when a = \u22123 and b = 5.',
          options: ['4', '\u22124', '16', '64'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(\u22123 + 5)\u00b2 = 2\u00b2 = 4.',
        },
      ],
    },
    {
      title: 'Rearranging Formulas',
      level: 'Level 4-5',
      notes: [
        'Do the same operation to both sides until the required variable stands alone.',
        'Undo the operations in reverse order, as with solving an equation.',
        'Keep the rearranged formula on one line and make the new subject the left-hand side.',
      ],
      mcqs: [
        {
          q: 'Make x the subject of y = 3x \u2212 4.',
          options: ['x = (y + 4)/3', 'x = (y \u2212 4)/3', 'x = 3y + 4', 'x = y/3 + 4'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Add 4 first, then divide by 3: x = (y + 4)/3.',
        },
        {
          q: 'Make r the subject of C = 2\u03c0r.',
          options: ['r = C/(2\u03c0)', 'r = 2\u03c0C', 'r = C \u2212 2\u03c0', 'r = C/\u03c0'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Divide both sides by 2\u03c0.',
        },
      ],
    },
    {
      title: 'Rearranging Formulae: Subject Appears Twice',
      level: 'Level 6-7',
      notes: [
        'Collect all terms containing the new subject on one side.',
        'Factorise the subject out of those terms so it appears only once.',
        'Divide by the bracket to finish.',
      ],
      mcqs: [
        {
          q: 'Make x the subject of y = (2x + 1)/(x \u2212 3).',
          options: ['x = (1 + 3y)/(y \u2212 2)', 'x = (1 \u2212 3y)/(y \u2212 2)', 'x = (y + 3)/(2 \u2212 y)', 'x = (2y + 1)/(y \u2212 3)'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'y(x \u2212 3) = 2x + 1 gives yx \u2212 3y = 2x + 1, so x(y \u2212 2) = 1 + 3y and x = (1 + 3y)/(y \u2212 2).',
        },
        {
          q: 'Make s the subject of v = u + as.',
          options: ['s = (v \u2212 u)/a', 's = (v + u)/a', 's = v \u2212 u + a', 's = a(v \u2212 u)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Subtract u, then divide by a: s = (v \u2212 u)/a.',
        },
      ],
    },
    {
      title: 'Factorising Quadratics (a = 1)',
      level: 'Level 4-5',
      notes: [
        'For x\u00b2 + bx + c, find two numbers that multiply to c and add to b.',
        'If c is positive and b is negative, both numbers are negative.',
        'Expand mentally to check the middle term.',
      ],
      mcqs: [
        {
          q: 'Factorise x\u00b2 + 7x + 10.',
          options: ['(x + 2)(x + 5)', '(x + 1)(x + 10)', '(x \u2212 2)(x \u2212 5)', '(x + 2)(x + 7)'],
          answer: 0,
          difficulty: 'medium',
          explanation: '2 and 5 multiply to 10 and add to 7.',
        },
        {
          q: 'Factorise x\u00b2 \u2212 9x + 18.',
          options: ['(x \u2212 3)(x \u2212 6)', '(x + 3)(x + 6)', '(x \u2212 2)(x \u2212 9)', '(x \u2212 1)(x \u2212 18)'],
          answer: 0,
          difficulty: 'medium',
          explanation: '\u22123 and \u22126 multiply to 18 and add to \u22129.',
        },
      ],
    },
    {
      title: 'Factorising Quadratics (a > 1)',
      level: 'Level 6-7',
      notes: [
        'Find two numbers that multiply to ac and add to b, then split the middle term.',
        'Factorise the four terms in pairs and take out the common bracket.',
        'Check by expanding \u2014 the middle term must return to b.',
      ],
      mcqs: [
        {
          q: 'Factorise 2x\u00b2 + 7x + 3.',
          options: ['(2x + 1)(x + 3)', '(2x + 3)(x + 1)', '(2x + 1)(x + 2)', '(x + 3)(x + 1)'],
          answer: 0,
          difficulty: 'hard',
          explanation: '6 and 1 multiply to 6 and add to 7: 2x\u00b2 + 6x + x + 3 = 2x(x + 3) + (x + 3) = (2x + 1)(x + 3).',
        },
        {
          q: 'Factorise 6x\u00b2 \u2212 x \u2212 2.',
          options: ['(3x \u2212 2)(2x + 1)', '(3x + 2)(2x \u2212 1)', '(6x \u2212 1)(x + 2)', '(2x \u2212 1)(3x + 2)'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Split \u2212x into \u22124x + 3x: 6x\u00b2 \u2212 4x + 3x \u2212 2 = 2x(3x \u2212 2) + (3x \u2212 2) = (3x \u2212 2)(2x + 1).',
        },
      ],
    },
    {
      title: 'Solving Quadratics by Factorising',
      level: 'Level 4-5',
      notes: [
        'Rearrange so the equation equals zero before factorising.',
        'Set each bracket equal to zero using the zero product rule.',
        'Give both roots; an equation of degree two normally has two solutions.',
      ],
      mcqs: [
        {
          q: 'Solve x\u00b2 \u2212 5x + 6 = 0.',
          options: ['x = 2 or x = 3', 'x = \u22122 or x = \u22123', 'x = 1 or x = 6', 'x = 2 only'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(x \u2212 2)(x \u2212 3) = 0, so x = 2 or x = 3.',
        },
        {
          q: 'Solve x\u00b2 = 16.',
          options: ['x = 4 or x = \u22124', 'x = 4', 'x = 8', 'x = 2 or x = \u22122'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Take the square root of both sides, remembering both signs.',
        },
      ],
    },
    {
      title: 'Solving Quadratics by Factorising (a > 1)',
      level: 'Level 6-7',
      notes: [
        'Factorise the quadratic with a > 1 first, using the split-middle-term method.',
        'Set each bracket to zero and solve the resulting linear equations.',
        'Roots are often fractions \u2014 leave them as fractions rather than rounded decimals.',
      ],
      mcqs: [
        {
          q: 'Solve 2x\u00b2 + 7x + 3 = 0.',
          options: ['x = \u22121/2 or x = \u22123', 'x = 1/2 or x = 3', 'x = \u22121 or x = \u22123', 'x = \u22122 or x = \u22123'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(2x + 1)(x + 3) = 0 gives x = \u22121/2 or x = \u22123.',
        },
        {
          q: 'Solve 6x\u00b2 \u2212 x \u2212 2 = 0.',
          options: ['x = 2/3 or x = \u22121/2', 'x = \u22122/3 or x = 1/2', 'x = 3 or x = \u22122', 'x = 1/3 or x = 2'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(3x \u2212 2)(2x + 1) = 0 gives x = 2/3 or x = \u22121/2.',
        },
      ],
    },
    {
      title: 'The Quadratic Formula',
      level: 'Level 6-7',
      notes: [
        'For ax\u00b2 + bx + c = 0, x = (\u2212b \u00b1 \u221a(b\u00b2 \u2212 4ac)) / 2a.',
        'Identify a, b and c with their signs before substituting.',
        'Give both roots, rounded only at the final step.',
      ],
      mcqs: [
        {
          q: 'Solve x\u00b2 + 2x \u2212 1 = 0, giving answers in surd form.',
          options: ['x = \u22121 \u00b1 \u221a2', 'x = 1 \u00b1 \u221a2', 'x = \u22122 \u00b1 \u221a2', 'x = \u22121 \u00b1 2'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'a = 1, b = 2, c = \u22121: x = (\u22122 \u00b1 \u221a(4 + 4))/2 = (\u22122 \u00b1 2\u221a2)/2 = \u22121 \u00b1 \u221a2.',
        },
        {
          q: 'In the quadratic formula, which expression sits inside the square root?',
          options: ['b\u00b2 \u2212 4ac', 'b\u00b2 + 4ac', '4ac \u2212 b\u00b2', '2a \u2212 b'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The discriminant b\u00b2 \u2212 4ac is under the root.',
        },
      ],
    },
    {
      title: 'The Difference of Two Squares',
      level: 'Level 6-7',
      notes: [
        'a\u00b2 \u2212 b\u00b2 factorises as (a + b)(a \u2212 b).',
        'Look for a square number subtracted from a square term, including x\u00b2 \u2212 49.',
        'Squares involving surds work too: (\u221a5)\u00b2 = 5.',
      ],
      mcqs: [
        {
          q: 'Factorise x\u00b2 \u2212 49.',
          options: ['(x + 7)(x \u2212 7)', '(x \u2212 7)\u00b2', '(x + 7)\u00b2', '(x + 49)(x \u2212 1)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'x\u00b2 \u2212 49 = x\u00b2 \u2212 7\u00b2 = (x + 7)(x \u2212 7).',
        },
        {
          q: 'Factorise 9y\u00b2 \u2212 25.',
          options: ['(3y + 5)(3y \u2212 5)', '(3y \u2212 5)\u00b2', '(9y + 5)(y \u2212 5)', '(3y + 25)(3y \u2212 1)'],
          answer: 0,
          difficulty: 'medium',
          explanation: '9y\u00b2 = (3y)\u00b2 and 25 = 5\u00b2, so (3y + 5)(3y \u2212 5).',
        },
      ],
    },
    {
      title: 'Completing the Square (a = 1)',
      level: 'Level 6-7',
      notes: [
        'x\u00b2 + bx + c = (x + b/2)\u00b2 + c \u2212 (b/2)\u00b2.',
        'Subtract the square you added so the value is unchanged.',
        'The turning point of y = (x + p)\u00b2 + q is at (\u2212p, q).',
      ],
      mcqs: [
        {
          q: 'Write x\u00b2 + 6x + 1 in the form (x + p)\u00b2 + q.',
          options: ['(x + 3)\u00b2 \u2212 8', '(x + 3)\u00b2 + 1', '(x + 6)\u00b2 \u2212 35', '(x + 3)\u00b2 + 10'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(x + 3)\u00b2 = x\u00b2 + 6x + 9, so subtract 8: (x + 3)\u00b2 \u2212 8.',
        },
        {
          q: 'Write x\u00b2 \u2212 4x + 7 in the form (x + p)\u00b2 + q.',
          options: ['(x \u2212 2)\u00b2 + 3', '(x \u2212 2)\u00b2 + 7', '(x \u2212 4)\u00b2 + 3', '(x + 2)\u00b2 + 3'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(x \u2212 2)\u00b2 = x\u00b2 \u2212 4x + 4, so add 3 to reach the constant 7.',
        },
      ],
    },
    {
      title: 'Completing the Square (a > 1)',
      level: 'Level 8-9',
      notes: [
        'Take out the coefficient of x\u00b2 from the first two terms first.',
        'Complete the square inside the bracket, then multiply back out.',
        'Adjust the constant at the end so the expression keeps its original value.',
      ],
      mcqs: [
        {
          q: 'Write 2x\u00b2 + 8x + 6 in the form a(x + b)\u00b2 + c.',
          options: ['2(x + 2)\u00b2 \u2212 2', '2(x + 2)\u00b2 + 6', '2(x + 4)\u00b2 \u2212 2', '(x + 2)\u00b2 \u2212 2'],
          answer: 0,
          difficulty: 'hard',
          explanation: '2(x\u00b2 + 4x) + 6 = 2((x + 2)\u00b2 \u2212 4) + 6 = 2(x + 2)\u00b2 \u2212 2.',
        },
        {
          q: 'Write 3x\u00b2 \u2212 12x + 5 in the form a(x + b)\u00b2 + c.',
          options: ['3(x \u2212 2)\u00b2 \u2212 7', '3(x \u2212 2)\u00b2 + 5', '3(x \u2212 4)\u00b2 \u2212 7', '3(x + 2)\u00b2 \u2212 7'],
          answer: 0,
          difficulty: 'hard',
          explanation: '3(x\u00b2 \u2212 4x) + 5 = 3((x \u2212 2)\u00b2 \u2212 4) + 5 = 3(x \u2212 2)\u00b2 \u2212 7.',
        },
      ],
    },
    {
      title: 'Algebraic Fractions',
      level: 'Level 6-7',
      notes: [
        'Factorise before cancelling \u2014 only factors can be cancelled, never added terms.',
        'Use a common denominator before adding or subtracting.',
        'To multiply, cancel diagonally first to keep the numbers small.',
      ],
      mcqs: [
        {
          q: 'Simplify (x\u00b2 \u2212 9)/(x + 3).',
          options: ['x \u2212 3', 'x + 3', 'x\u00b2 \u2212 3', '3 \u2212 x'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(x\u00b2 \u2212 9) = (x + 3)(x \u2212 3), so the bracket cancels to give x \u2212 3.',
        },
        {
          q: 'Write 1/x + 1/(x + 1) as a single fraction.',
          options: ['(2x + 1)/(x(x + 1))', '2/(2x + 1)', '(x + 1)/(x(x + 1))', '1/(x(x + 1))'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Common denominator x(x + 1): (x + 1) + x = 2x + 1 over x(x + 1).',
        },
      ],
    },
    {
      title: 'Sequences and the nth Term',
      level: 'Level 4-5',
      notes: [
        'Find the common difference d between consecutive terms.',
        'The nth term of an arithmetic sequence is a + (n \u2212 1)d, which simplifies to dn + c.',
        'Check by substituting n = 1: the formula must return the first term.',
      ],
      mcqs: [
        {
          q: 'Find the nth term of 3, 7, 11, 15, \u2026',
          options: ['4n \u2212 1', '4n + 1', '3n + 1', 'n + 4'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The difference is 4, so the term is 4n + c. n = 1 gives 4 + c = 3, so c = \u22121.',
        },
        {
          q: 'Find the nth term of 5, 3, 1, \u22121, \u2026',
          options: ['7 \u2212 2n', '2n + 3', '5 \u2212 n', '3 \u2212 2n'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The difference is \u22122, so 5 \u2212 2(n \u2212 1) = 7 \u2212 2n.',
        },
      ],
    },
    {
      title: 'Geometric Sequences Involving Surds',
      level: 'Level 6-7',
      notes: [
        'Multiply by a constant ratio each time to move between terms.',
        'Divide one term by the previous to find the ratio, then simplify any surds.',
        'The nth term is a \u00d7 r^(n\u22121).',
      ],
      mcqs: [
        {
          q: 'Find the common ratio of 2, 2\u221a2, 4, 4\u221a2, \u2026',
          options: ['\u221a2', '2', '\u221a2/2', '2\u221a2'],
          answer: 0,
          difficulty: 'hard',
          explanation: '2\u221a2 \u00f7 2 = \u221a2, and 4 \u00f7 2\u221a2 = \u221a2 as well.',
        },
        {
          q: 'What is the next term of 1, \u221a3, 3, 3\u221a3, \u2026?',
          options: ['9', '6\u221a3', '9\u221a3', '12'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'The ratio is \u221a3, so the next term is 3\u221a3 \u00d7 \u221a3 = 9.',
        },
      ],
    },
    {
      title: 'Quadratic Sequences',
      level: 'Level 6-7',
      notes: [
        'The first differences change; the second differences are constant.',
        'A constant second difference of 2 means the nth term starts with n\u00b2.',
        'Subtract n\u00b2 from each term to find the remaining linear part.',
      ],
      mcqs: [
        {
          q: 'Find the nth term of 3, 6, 11, 18, \u2026',
          options: ['n\u00b2 + 2', 'n\u00b2 + 1', '2n\u00b2 + 1', 'n\u00b2 + 2n'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Differences are 3, 5, 7 with second difference 2, so the term starts with n\u00b2. Subtracting n\u00b2 leaves 2 each time, giving n\u00b2 + 2.',
        },
        {
          q: 'Which sequence has a constant second difference?',
          options: ['1, 4, 9, 16', '1, 3, 5, 7', '2, 4, 8, 16', '5, 4, 3, 2'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Squares have first differences 3, 5, 7 and second difference 2 throughout.',
        },
      ],
    },
    {
      title: 'Inequalities on a Number Line',
      level: 'Level 4-5',
      notes: [
        'A closed circle includes the value (\u2264 or \u2265); an open circle does not (< or >).',
        'An arrow shows the direction of all possible values.',
        'For a double inequality, mark and connect the interval between the two ends.',
      ],
      mcqs: [
        {
          q: 'How is x \u2265 2 shown on a number line?',
          options: ['Closed circle at 2 with an arrow to the right', 'Open circle at 2 with an arrow to the right', 'Closed circle at 2 with an arrow to the left', 'Open circle at 0 with an arrow to the right'],
          answer: 0,
          difficulty: 'easy',
          explanation: '\u2265 includes 2, so the circle is closed, and the arrow points to larger values (right).',
        },
        {
          q: 'Which inequality is shown by an open circle at 5 with an arrow to the left?',
          options: ['x < 5', 'x \u2264 5', 'x > 5', 'x \u2265 5'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Open circle excludes 5; the arrow left means smaller values, so x < 5.',
        },
      ],
    },
    {
      title: 'Solving Inequalities',
      level: 'Level 4-5',
      notes: [
        'Solve exactly like an equation, keeping the inequality sign.',
        'Reverse the sign when you multiply or divide by a negative number.',
        'Test a value from your solution in the original inequality to confirm its direction.',
      ],
      mcqs: [
        {
          q: 'Solve 3x \u2212 4 < 11.',
          options: ['x < 5', 'x > 5', 'x < 3', 'x < 7'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Add 4 to get 3x < 15, then divide by 3: x < 5.',
        },
        {
          q: 'Solve \u22122x > 6.',
          options: ['x < \u22123', 'x > \u22123', 'x < 3', 'x > 3'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Dividing by \u22122 reverses the sign: x < \u22123.',
        },
      ],
    },
    {
      title: 'Quadratic Inequalities',
      level: 'Level 8-9',
      notes: [
        'Find the roots first, then sketch the parabola.',
        'For \u2264 0 with a positive x\u00b2, the solution is the region between the roots.',
        'For \u2265 0 the solution is the two outer regions, written with "or".',
      ],
      mcqs: [
        {
          q: 'Solve x\u00b2 \u2212 5x + 6 \u2264 0.',
          options: ['2 \u2264 x \u2264 3', 'x \u2264 2 or x \u2265 3', '\u22123 \u2264 x \u2264 \u22122', 'x \u2264 \u22123 or x \u2265 \u22122'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(x \u2212 2)(x \u2212 3) \u2264 0, and the parabola is below the axis between the roots, so 2 \u2264 x \u2264 3.',
        },
        {
          q: 'Solve x\u00b2 \u2212 4 > 0.',
          options: ['x < \u22122 or x > 2', '\u22122 < x < 2', 'x > 2', 'x < \u22122'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(x \u2212 2)(x + 2) > 0, so the curve is above the axis outside the roots.',
        },
      ],
    },
    {
      title: 'Graphical Inequalities',
      level: 'Level 6-7',
      notes: [
        'Draw the boundary line first, using a dashed line for < or > and a solid line for \u2264 or \u2265.',
        'Test a point not on the line to decide which side to shade.',
        'For several inequalities, the solution is the region satisfying all of them at once.',
      ],
      mcqs: [
        {
          q: 'Which point satisfies y \u2265 2x \u2212 1?',
          options: ['(1, 3)', '(1, 0)', '(0, \u22122)', '(2, 1)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'At (1, 3): 2(1) \u2212 1 = 1 and 3 \u2265 1, so it satisfies the inequality.',
        },
        {
          q: 'A boundary line should be dashed when the inequality uses:',
          options: ['< or >', '\u2264 or \u2265', 'either pair', 'only equals'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A dashed line shows the boundary is not included, so use it for < and >.',
        },
      ],
    },
    {
      title: 'Iterative Methods',
      level: 'Level 6-7',
      notes: [
        'An iteration formula gives the next value from the current one: x\u2099\u208a\u2081 = f(x\u2099).',
        'Substitute carefully and keep several decimal places during the working.',
        'Starting values are given \u2014 do not invent your own.',
      ],
      mcqs: [
        {
          q: 'Using x\u2099\u208a\u2081 = (x\u2099 + 2)/3 with x\u2081 = 1, find x\u2082.',
          options: ['1', '0.5', '1.5', '3'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'x\u2082 = (1 + 2)/3 = 1.',
        },
        {
          q: 'Using x\u2099\u208a\u2081 = \u221a(x\u2099 + 6) with x\u2081 = 2, find x\u2082 to 2 decimal places.',
          options: ['2.83', '2.00', '3.46', '8.00'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'x\u2082 = \u221a(2 + 6) = \u221a8 \u2248 2.83.',
        },
      ],
    },
    {
      title: 'Simultaneous Equations (Linear)',
      level: 'Level 4-5',
      notes: [
        'Use elimination when coefficients line up, or substitution when a variable is already isolated.',
        'Once one value is found, substitute it back into either original equation.',
        'State both values together as the solution pair.',
      ],
      mcqs: [
        {
          q: 'Solve 2x + y = 11 and x \u2212 y = 1.',
          options: ['x = 4, y = 3', 'x = 3, y = 4', 'x = 5, y = 1', 'x = 4, y = 7'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Adding gives 3x = 12 so x = 4; then y = 11 \u2212 8 = 3.',
        },
        {
          q: 'Solve 5x + 2y = 16 and 3x \u2212 2y = 0.',
          options: ['x = 2, y = 3', 'x = 3, y = 2', 'x = 2, y = 6', 'x = 1, y = 5.5'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Adding eliminates y: 8x = 16 so x = 2; then 6 \u2212 2y = 0 gives y = 3.',
        },
      ],
    },
    {
      title: 'Simultaneous Equations (Non-Linear)',
      level: 'Level 6-7',
      notes: [
        'Substitute the linear equation into the quadratic or circle equation.',
        'Solve the resulting quadratic for one variable.',
        'Back-substitute to find the matching values \u2014 there are usually two pairs.',
      ],
      mcqs: [
        {
          q: 'Solve y = x\u00b2 and y = x + 6.',
          options: ['(\u22122, 4) and (3, 9)', '(2, 4) and (3, 9)', '(1, 1) and (6, 36)', '(\u22123, 9) and (2, 4)'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'x\u00b2 = x + 6 gives x\u00b2 \u2212 x \u2212 6 = 0, so x = \u22122 or 3, then y = 4 or 9.',
        },
        {
          q: 'How many solution pairs are expected when a line crosses a parabola twice?',
          options: ['Two', 'One', 'None', 'Infinite'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Each intersection point gives one solution pair, so two crossings give two pairs.',
        },
      ],
    },
    {
      title: 'Proof (Foundation)',
      level: 'Level 4-5',
      notes: [
        'An even number is written 2a and an odd number 2a + 1 for integers a.',
        'Prove by manipulating the algebra to reach the required form.',
        'Finish with a concluding sentence stating what has been shown.',
      ],
      mcqs: [
        {
          q: 'Which expression represents an even number?',
          options: ['2a', '2a + 1', 'a + 2', '2a \u2212 1'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Any multiple of 2 is even, so 2a with an integer a represents an even number.',
        },
        {
          q: 'To prove the sum of two even numbers is even, write 2a + 2b = ?',
          options: ['2(a + b), which is even', '2ab, which is even', 'a + b, which is even', '4ab, which is even'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Factorising out the 2 shows the result is a multiple of 2, hence even.',
        },
      ],
    },
    {
      title: 'Proof (Higher)',
      level: 'Level 6-7',
      notes: [
        'Prove a statement holds for all values, not just examples.',
        'Expand and simplify to reveal the required factor, such as 12n.',
        'State at the end that since the expression has that factor, the claim is proven.',
      ],
      mcqs: [
        {
          q: 'Prove (3n + 1)\u00b2 \u2212 (3n \u2212 1)\u00b2 is a multiple of 12. Which simplification is correct?',
          options: ['12n', '6n', '18n\u00b2', '9n\u00b2 + 1'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(9n\u00b2 + 6n + 1) \u2212 (9n\u00b2 \u2212 6n + 1) = 12n, which is a multiple of 12.',
        },
        {
          q: 'Which statement proves a claim for all integers?',
          options: ['Algebraic proof using a general letter', 'Testing three examples', 'Testing one large number', 'Drawing a graph'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A general algebraic argument covers every case; examples can never do that.',
        },
      ],
    },
    {
      title: 'Function Machines',
      level: 'Level 4-5',
      notes: [
        'Work through a function machine step by step in the order shown.',
        'To reverse a machine, undo each operation in reverse order.',
        'Write the expression built up at each stage to avoid losing a step.',
      ],
      mcqs: [
        {
          q: 'A machine multiplies by 2 then adds 3. What is the output for an input of 5?',
          options: ['13', '16', '10', '7'],
          answer: 0,
          difficulty: 'easy',
          explanation: '5 \u00d7 2 = 10, then 10 + 3 = 13.',
        },
        {
          q: 'A machine multiplies by 3 then subtracts 4. What input gives an output of 11?',
          options: ['5', '4', '29', '7'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Reverse the steps: 11 + 4 = 15, and 15 \u00f7 3 = 5.',
        },
      ],
    },
    {
      title: 'Functions',
      level: 'Level 6-7',
      notes: [
        'f(x) = \u2026 defines a rule; f(3) means substitute 3 into the rule.',
        'The domain is the set of allowed inputs and the range is the set of outputs.',
        'Work from the inside out when a function is nested.',
      ],
      mcqs: [
        {
          q: 'If f(x) = 2x + 1, work out f(3).',
          options: ['7', '6', '9', '5'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'f(3) = 2(3) + 1 = 7.',
        },
        {
          q: 'If f(x) = x\u00b2 \u2212 1, work out f(\u22122).',
          options: ['3', '\u22125', '5', '\u22123'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(\u22122)\u00b2 \u2212 1 = 4 \u2212 1 = 3.',
        },
      ],
    },
    {
      title: 'Functions (Composite and Inverse)',
      level: 'Level 8-9',
      notes: [
        'fg(x) means apply g first, then f.',
        'To find an inverse, write y = f(x), swap x and y, then rearrange for y.',
        'f\u207b\u00b9 undoes f: f\u207b\u00b9(f(x)) = x.',
      ],
      mcqs: [
        {
          q: 'If f(x) = 2x + 1 and g(x) = x\u00b2, work out fg(2).',
          options: ['9', '25', '5', '4'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'g(2) = 4 first, then f(4) = 2(4) + 1 = 9.',
        },
        {
          q: 'If f(x) = 2x + 1, what is f\u207b\u00b9(x)?',
          options: ['(x \u2212 1)/2', '(x + 1)/2', '2x \u2212 1', '1/(2x + 1)'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Swap x and y: x = 2y + 1, so y = (x \u2212 1)/2.',
        },
      ],
    },
    {
      title: 'GCSE Maths Equations to Learn',
      level: 'Level 1-3',
      notes: [
        'Quadratic formula: x = (\u2212b \u00b1 \u221a(b\u00b2 \u2212 4ac)) / 2a.',
        'Straight line: y = mx + c, with gradient (y\u2082 \u2212 y\u2081)/(x\u2082 \u2212 x\u2081).',
        'Circle area \u03c0r\u00b2, circumference 2\u03c0r, speed = distance \u00f7 time.',
      ],
      mcqs: [
        {
          q: 'Which formula gives the gradient of a line through two points?',
          options: ['(y\u2082 \u2212 y\u2081)/(x\u2082 \u2212 x\u2081)', '(x\u2082 \u2212 x\u2081)/(y\u2082 \u2212 y\u2081)', 'y\u2082 + y\u2081', '(x\u2082 + x\u2081)/2'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Gradient is change in y divided by change in x.',
        },
        {
          q: 'Which formula gives the area of a circle?',
          options: ['\u03c0r\u00b2', '2\u03c0r', '\u03c0d', '\u00bdr\u00b2'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Area is \u03c0r\u00b2; 2\u03c0r is the circumference.',
        },
      ],
    },
  ],
};