import type { ScienceUnit } from './science/types';

// Additional Mathematics — follows the Cambridge IGCSE 0606 content overview:
// functions, quadratic functions, equations/inequalities/graphs, indices and
// surds, factors of polynomials, simultaneous equations, logarithms and
// exponentials, straight-line graphs, circular measure, trigonometry,
// permutations and combinations, series, vectors, differentiation and integration.
export const addMathUnits: ScienceUnit[] = [
  {
    title: 'Functions and Quadratics',
    overview:
      'The 0606 course opens with function notation and quadratic behaviour. Master domain, range, composition and inverse functions, then use completing the square and the discriminant to describe any quadratic curve.',
    objectives: [
      'Use function notation, domains, ranges and inverse functions.',
      'Complete the square and identify turning points.',
      'Solve equations and inequalities graphically and algebraically.',
    ],
    examTip:
      'Always state the domain when asked for an inverse function. f\u207b\u00b9(x) is only valid where f is one-to-one, and examiners award that mark for the restriction.',
    chapters: [
      {
        number: 1,
        title: 'Functions',
        notes: [
          'A function maps each input in its domain to exactly one output.',
          'The inverse f\u207b\u00b9 reverses the mapping and exists only for one-to-one functions.',
          'A composite function fg means apply g first, then f.',
        ],
        facts: [
          { term: 'Domain', definition: 'The set of input values a function accepts' },
          { term: 'Range', definition: 'The set of output values a function produces' },
          { term: 'Composite function', definition: 'A function formed by applying one function to the result of another' },
          { term: 'Inverse function', definition: 'The function that reverses the original mapping' },
          { term: 'One-to-one function', definition: 'A function where each output comes from exactly one input' },
          { term: 'Mapping', definition: 'A rule connecting each input to an output' },
        ],
        mcqs: [
          {
            q: 'The inverse of a function exists when the function is:',
            options: ['One-to-one', 'Quadratic', 'Increasing only', 'Undefined'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Only a one-to-one function can be reversed unambiguously to give an inverse function.',
          },
          {
            q: 'In the composite function fg(x), which is applied first?',
            options: ['g', 'f', 'Both together', 'Neither'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'fg(x) means g acts on x first, and f then acts on that result.',
          },
          {
            q: 'The domain of a function is the set of:',
            options: ['Input values', 'Output values', 'Turning points', 'Gradients'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Domain refers to permitted inputs; range refers to resulting outputs.',
          },
        ],
      },
      {
        number: 2,
        title: 'Quadratic Functions',
        notes: [
          'Completing the square writes ax\u00b2 + bx + c as a(x + p)\u00b2 + q, revealing the turning point.',
          'The discriminant b\u00b2 \u2212 4ac determines how many real roots a quadratic has.',
          'The line of symmetry passes through the turning point at x = \u2212b/2a.',
        ],
        facts: [
          { term: 'Discriminant', definition: 'b\u00b2 \u2212 4ac, which determines the number of real roots' },
          { term: 'Completing the square', definition: 'Rewriting a quadratic in the form a(x + p)\u00b2 + q' },
          { term: 'Turning point', definition: 'The maximum or minimum point of a quadratic curve' },
          { term: 'Line of symmetry', definition: 'The vertical line through the turning point of a parabola' },
          { term: 'Repeated root', definition: 'A single root occurring when the discriminant equals zero' },
          { term: 'Parabola', definition: 'The U-shaped curve of a quadratic function' },
        ],
        mcqs: [
          {
            q: 'A quadratic has no real roots when the discriminant is:',
            options: ['Negative', 'Zero', 'Positive', 'A perfect square'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A negative discriminant means the curve never crosses the x-axis, so there are no real roots.',
          },
          {
            q: 'Completing the square on x\u00b2 + 6x + 5 gives:',
            options: ['(x + 3)\u00b2 \u2212 4', '(x + 3)\u00b2 + 4', '(x + 6)\u00b2 \u2212 31', '(x \u2212 3)\u00b2 + 4'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'x\u00b2 + 6x = (x + 3)\u00b2 \u2212 9, so adding 5 gives (x + 3)\u00b2 \u2212 4.',
          },
          {
            q: 'The turning point of y = (x \u2212 2)\u00b2 + 7 is:',
            options: ['(2, 7)', '(\u22122, 7)', '(2, \u22127)', '(7, 2)'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'In the form (x \u2212 p)\u00b2 + q the turning point is (p, q) = (2, 7).',
          },
        ],
      },
      {
        number: 3,
        title: 'Equations, Inequalities and Graphs',
        notes: [
          'Simultaneous equations can be solved by elimination or substitution, and some involve one linear and one quadratic equation.',
          'A modulus inequality such as |x \u2212 a| < b gives a single interval; a greater-than gives two intervals.',
          'Sketching both sides of an equation shows how many solutions exist.',
        ],
        facts: [
          { term: 'Linear equation', definition: 'An equation in which the variable appears to the first power' },
          { term: 'Quadratic equation', definition: 'An equation containing a squared variable term' },
          { term: 'Modulus', definition: 'The absolute value of a number, ignoring its sign' },
          { term: 'Interval', definition: 'A continuous range of values between two limits' },
          { term: 'Elimination', definition: 'Solving simultaneous equations by removing one variable' },
          { term: 'Substitution', definition: 'Replacing one variable using an equation that gives it in terms of another' },
        ],
        mcqs: [
          {
            q: 'Solving |x \u2212 3| = 5 gives:',
            options: ['x = 8 or x = \u22122', 'x = 8 only', 'x = 2 or x = \u22128', 'x = 3 or x = 5'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'x \u2212 3 = 5 or x \u2212 3 = \u22125, giving x = 8 or x = \u22122.',
          },
          {
            q: 'How many solutions can a linear and a quadratic equation have together?',
            options: ['0, 1 or 2', 'Exactly 1', 'Exactly 2', 'Infinitely many'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The line may miss, touch or cut the curve, giving zero, one or two solutions.',
          },
          {
            q: 'The elimination method solves simultaneous equations by:',
            options: ['Removing one variable by adding or subtracting', 'Drawing both lines', 'Taking square roots', 'Using the discriminant'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Matching coefficients and then adding or subtracting removes one variable.',
          },
        ],
      },
    ],
  },
  {
    title: 'Algebra and Logarithms',
    overview:
      'This unit covers the manipulation skills the whole course depends on: indices and surds, polynomials, simultaneous equations and the logarithm laws that solve exponential equations.',
    objectives: [
      'Apply the laws of indices and simplify surds.',
      'Use the factor and remainder theorems.',
      'Solve exponential and logarithmic equations.',
    ],
    examTip:
      'Check whether a logarithm question needs an exact answer. \u201cGive your answer as a logarithm\u201d means leave it as log\u2083 7, not a decimal.',
    chapters: [
      {
        number: 4,
        title: 'Indices and Surds',
        notes: [
          'Index laws: a\u1d50 \u00d7 a\u207f = a\u1d50\u207a\u207f, a\u1d50 \u00f7 a\u207f = a\u1d50\u207b\u207f and (a\u1d50)\u207f = a\u1d50\u207f.',
          'A fractional power is a root: a^(1/n) is the nth root of a.',
          'Surds are simplified by removing square factors and rationalising denominators.',
        ],
        facts: [
          { term: 'Surd', definition: 'An irrational root left in exact form, such as \u221a5' },
          { term: 'Rationalising the denominator', definition: 'Rewriting a fraction so the denominator is free of surds' },
          { term: 'Index law', definition: 'A rule for combining powers of the same base' },
          { term: 'Fractional index', definition: 'A power written as a fraction, representing a root' },
          { term: 'Negative index', definition: 'A power that represents the reciprocal of the base raised to that power' },
          { term: 'Irrational number', definition: 'A number that cannot be written as a simple fraction' },
        ],
        mcqs: [
          {
            q: 'Simplify \u221a48.',
            options: ['4\u221a3', '2\u221a12', '3\u221a4', '16\u221a3'],
            answer: 0,
            difficulty: 'medium',
            explanation: '\u221a48 = \u221a(16 \u00d7 3) = 4\u221a3.',
          },
          {
            q: '8^(2/3) equals:',
            options: ['4', '16', '2', '24'],
            answer: 0,
            difficulty: 'hard',
            explanation: '8^(2/3) = (\u00b3\u221a8)\u00b2 = 2\u00b2 = 4.',
          },
          {
            q: 'Rationalising the denominator of 1/\u221a2 gives:',
            options: ['\u221a2/2', '2/\u221a2', '\u221a2', '1/2'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Multiply numerator and denominator by \u221a2 to get \u221a2/2.',
          },
        ],
      },
      {
        number: 5,
        title: 'Factors of Polynomials and Simultaneous Equations',
        notes: [
          'The factor theorem: if f(p) = 0 then (x \u2212 p) is a factor.',
          'The remainder theorem: dividing f(x) by (x \u2212 p) leaves remainder f(p).',
          'Cubic expressions are factorised by finding one factor, then dividing to leave a quadratic.',
        ],
        facts: [
          { term: 'Factor theorem', definition: 'If f(p) = 0 then (x \u2212 p) is a factor of f(x)' },
          { term: 'Remainder theorem', definition: 'The remainder on dividing by (x \u2212 p) is f(p)' },
          { term: 'Polynomial', definition: 'An expression with terms of decreasing powers of x' },
          { term: 'Cubic', definition: 'A polynomial of degree three' },
          { term: 'Long division', definition: 'A method of dividing polynomials term by term' },
          { term: 'Root', definition: 'A value of x for which the polynomial equals zero' },
        ],
        mcqs: [
          {
            q: 'If f(2) = 0, which is a factor of f(x)?',
            options: ['(x \u2212 2)', '(x + 2)', '(2x + 1)', '(x \u2212 4)'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'By the factor theorem, f(2) = 0 means (x \u2212 2) divides f(x) exactly.',
          },
          {
            q: 'The remainder when f(x) is divided by (x \u2212 3) is:',
            options: ['f(3)', 'f(\u22123)', 'f(0)', 'The leading coefficient'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The remainder theorem states the remainder equals f(3).',
          },
          {
            q: 'A cubic polynomial can have at most how many real roots?',
            options: ['3', '2', '1', '4'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The degree of the polynomial gives the maximum number of real roots.',
          },
        ],
      },
      {
        number: 6,
        title: 'Logarithmic and Exponential Functions',
        notes: [
          'log\u2090 x is the power to which a must be raised to give x.',
          'Laws: log(mn) = log m + log n, log(m/n) = log m \u2212 log n, log(m\u207f) = n log m.',
          'Exponential equations are solved by taking logarithms of both sides.',
        ],
        facts: [
          { term: 'Logarithm', definition: 'The power a base must be raised to produce a given number' },
          { term: 'Base of a logarithm', definition: 'The number being raised to a power in a log expression' },
          { term: 'Natural logarithm', definition: 'A logarithm to the base e, written ln' },
          { term: 'Exponential function', definition: 'A function in which the variable is in the power, such as a\u02e3' },
          { term: 'Logarithm law', definition: 'A rule for combining or splitting logarithms' },
          { term: 'Asymptote', definition: 'A line a curve approaches but never reaches' },
        ],
        mcqs: [
          {
            q: 'log\u2082 8 equals:',
            options: ['3', '2', '4', '8'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Since 2\u00b3 = 8, log\u2082 8 = 3.',
          },
          {
            q: 'log m + log n is equal to:',
            options: ['log(mn)', 'log(m + n)', 'log(m/n)', 'log(m\u207f)'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The sum of logarithms of the same base is the logarithm of the product.',
          },
          {
            q: 'To solve 3\u02e3 = 20 you would:',
            options: ['Take logarithms of both sides', 'Square both sides', 'Subtract 3', 'Divide by 20'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Taking logs gives x log 3 = log 20, so x = log 20 \u00f7 log 3.',
          },
        ],
      },
    ],
  },
  {
    title: 'Geometry and Trigonometry',
    overview:
      'Coordinate geometry, radians and trigonometry form the geometric core of 0606. Learn to find gradients and equations of lines, use radians for arc length and sector area, and apply identities and the sine and cosine rules.',
    objectives: [
      'Find gradients, midpoints and equations of straight lines.',
      'Use radians for arc length, sector area and rotation.',
      'Apply trigonometric identities and the sine and cosine rules.',
    ],
    examTip:
      'Set your calculator to radians for any circular measure question. Mixing degrees and radians is the single most common lost mark in this topic.',
    chapters: [
      {
        number: 7,
        title: 'Straight-Line Graphs',
        notes: [
          'Gradient = (y\u2082 \u2212 y\u2081)/(x\u2082 \u2212 x\u2081), and parallel lines share a gradient.',
          'Perpendicular gradients multiply to \u22121.',
          'y = mx + c gives gradient and intercept; y \u2212 y\u2081 = m(x \u2212 x\u2081) gives a line through a point.',
        ],
        facts: [
          { term: 'Gradient', definition: 'The steepness of a line, calculated as change in y over change in x' },
          { term: 'Perpendicular lines', definition: 'Lines whose gradients multiply to \u22121' },
          { term: 'Parallel lines', definition: 'Lines with equal gradients that never meet' },
          { term: 'Intercept', definition: 'The point where a line crosses an axis' },
          { term: 'Midpoint', definition: 'The point exactly halfway between two points' },
          { term: 'Collinear', definition: 'Points that lie on the same straight line' },
        ],
        mcqs: [
          {
            q: 'For perpendicular lines, the product of their gradients is:',
            options: ['\u22121', '0', '1', 'Undefined'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Perpendicular gradients are negative reciprocals, so their product is \u22121.',
          },
          {
            q: 'The gradient of the line through (1, 2) and (4, 11) is:',
            options: ['3', '1/3', '\u22123', '9'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Gradient = (11 \u2212 2)/(4 \u2212 1) = 9/3 = 3.',
          },
          {
            q: 'Parallel lines always have:',
            options: ['Equal gradients', 'Gradients multiplying to \u22121', 'The same intercept', 'Opposite gradients'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Parallel lines never meet, which requires identical gradients.',
          },
        ],
      },
      {
        number: 8,
        title: 'Circular Measure',
        notes: [
          'Radians measure angles by arc length divided by radius, with \u03c0 radians = 180\u00b0.',
          'Arc length = r\u03b8 and sector area = \u00bdr\u00b2\u03b8 when \u03b8 is in radians.',
          'A segment is a sector minus the triangle, and radians make these formulas simple.',
        ],
        facts: [
          { term: 'Radian', definition: 'The angle subtended by an arc equal in length to the radius' },
          { term: 'Arc length', definition: 'The distance along a section of a circle, r\u03b8 in radians' },
          { term: 'Sector area', definition: 'The area of a slice of a circle, \u00bdr\u00b2\u03b8 in radians' },
          { term: 'Segment', definition: 'The region between a chord and an arc' },
          { term: 'Angular speed', definition: 'The rate at which an angle changes, measured in radians per second' },
          { term: 'Chord', definition: 'A straight line joining two points on a circle' },
        ],
        mcqs: [
          {
            q: '\u03c0 radians is equal to:',
            options: ['180\u00b0', '90\u00b0', '360\u00b0', '270\u00b0'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A half turn is \u03c0 radians, which equals 180 degrees.',
          },
          {
            q: 'The sector area with radius r and angle \u03b8 radians is:',
            options: ['\u00bdr\u00b2\u03b8', 'r\u03b8', '\u03c0r\u00b2\u03b8', '2r\u03b8'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Sector area is half the radius squared times the angle in radians.',
          },
          {
            q: 'Arc length with radius 6 cm and angle 2 radians is:',
            options: ['12 cm', '6 cm', '3 cm', '36 cm'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Arc length = r\u03b8 = 6 \u00d7 2 = 12 cm.',
          },
        ],
      },
      {
        number: 9,
        title: 'Trigonometry',
        notes: [
          'The identities sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1 and tan\u03b8 = sin\u03b8/cos\u03b8 underpin every proof in this topic.',
          'The sine rule and cosine rule solve non-right-angled triangles.',
          'Area of a triangle = \u00bdab sin C, and exact values for 30\u00b0, 45\u00b0 and 60\u00b0 should be memorised.',
        ],
        facts: [
          { term: 'Sine rule', definition: 'a/sin A = b/sin B = c/sin C for any triangle' },
          { term: 'Cosine rule', definition: 'a\u00b2 = b\u00b2 + c\u00b2 \u2212 2bc cos A' },
          { term: 'Trigonometric identity', definition: 'An equation true for all values of the angle' },
          { term: 'Amplitude', definition: 'The maximum displacement of a trigonometric graph from its centre' },
          { term: 'Period', definition: 'The interval after which a trigonometric graph repeats' },
          { term: 'Exact value', definition: 'A trigonometric value written as a surd or fraction rather than a decimal' },
        ],
        mcqs: [
          {
            q: 'Which identity is always true?',
            options: ['sin\u00b2\u03b8 + cos\u00b2\u03b8 = 1', 'sin\u03b8 + cos\u03b8 = 1', 'tan\u03b8 = sin\u03b8 cos\u03b8', 'cos\u00b2\u03b8 \u2212 sin\u00b2\u03b8 = 1'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The Pythagorean identity holds for every angle \u03b8.',
          },
          {
            q: 'The area of a triangle with sides a and b and included angle C is:',
            options: ['\u00bdab sin C', 'ab cos C', '\u00bdab cos C', 'ab sin C'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Area = \u00bdab sin C using the two sides and the angle between them.',
          },
          {
            q: 'The cosine rule is used when you know:',
            options: ['Three sides, or two sides and the included angle', 'Two angles and one side', 'Only one side', 'Only right angles'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'The cosine rule handles the included angle, where the sine rule cannot be applied.',
          },
        ],
      },
    ],
  },
  {
    title: 'Counting, Series, Vectors and Calculus',
    overview:
      'The final unit covers counting principles, arithmetic and geometric series, vectors, and the calculus that 0606 introduces: differentiation for gradients and integration for areas.',
    objectives: [
      'Use permutations and combinations to count arrangements.',
      'Work with arithmetic and geometric series.',
      'Differentiate and integrate polynomials and apply both.',
    ],
    examTip:
      'For "arrangements" questions, decide first whether order matters. Order matters means permutations; order does not means combinations.',
    chapters: [
      {
        number: 10,
        title: 'Permutations, Combinations and Series',
        notes: [
          'nPr counts ordered arrangements; nCr counts selections where order does not matter.',
          'Arithmetic series have a constant difference d, with nth term a + (n \u2212 1)d.',
          'Geometric series have a constant ratio r, and sum to infinity only when |r| < 1.',
        ],
        facts: [
          { term: 'Permutation', definition: 'An ordered arrangement of items' },
          { term: 'Combination', definition: 'A selection of items where order does not matter' },
          { term: 'Arithmetic progression', definition: 'A sequence with a constant difference between terms' },
          { term: 'Geometric progression', definition: 'A sequence with a constant ratio between terms' },
          { term: 'Common ratio', definition: 'The constant multiplier between consecutive terms of a geometric series' },
          { term: 'Sum to infinity', definition: 'The limiting total of a convergent geometric series, a/(1 \u2212 r)' },
        ],
        mcqs: [
          {
            q: 'The number of ways to choose 2 items from 5, order not mattering, is:',
            options: ['10', '20', '25', '5'],
            answer: 0,
            difficulty: 'medium',
            explanation: '5C2 = 5!/(2!3!) = 10.',
          },
          {
            q: 'A geometric series converges to a finite sum when:',
            options: ['|r| < 1', '|r| > 1', 'r = 1', 'r is negative only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Terms shrink towards zero only when the ratio lies between \u22121 and 1.',
          },
          {
            q: 'The nth term of an arithmetic series is:',
            options: ['a + (n \u2212 1)d', 'ar\u207f\u207b\u00b9', 'a + nd', 'n(a + d)'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Starting at a and adding d n \u2212 1 times gives a + (n \u2212 1)d.',
          },
        ],
      },
      {
        number: 11,
        title: 'Vectors in Two Dimensions',
        notes: [
          'A vector has magnitude and direction and can be written as a column or in i, j notation.',
          'Magnitude = \u221a(x\u00b2 + y\u00b2), and unit vectors have magnitude 1.',
          'Vectors add tip to tail, and the position vector of a point is measured from the origin.',
        ],
        facts: [
          { term: 'Vector', definition: 'A quantity with both magnitude and direction' },
          { term: 'Magnitude', definition: 'The length of a vector' },
          { term: 'Unit vector', definition: 'A vector of length one in a given direction' },
          { term: 'Position vector', definition: 'A vector giving a point\u2019s position relative to the origin' },
          { term: 'Scalar', definition: 'A quantity with magnitude only, with no direction' },
          { term: 'Resultant', definition: 'The single vector equivalent to two or more vectors combined' },
        ],
        mcqs: [
          {
            q: 'The magnitude of the vector (3, \u22124) is:',
            options: ['5', '7', '1', '25'],
            answer: 0,
            difficulty: 'easy',
            explanation: '\u221a(3\u00b2 + (\u22124)\u00b2) = \u221a25 = 5.',
          },
          {
            q: 'A unit vector has magnitude:',
            options: ['1', '0', '2', 'It depends on direction'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'By definition a unit vector has length one.',
          },
          {
            q: 'A position vector is measured from:',
            options: ['The origin', 'The nearest axis', 'The largest vector', 'The midpoint'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Position vectors locate a point relative to the origin of the coordinate system.',
          },
        ],
      },
      {
        number: 12,
        title: 'Differentiation and Integration',
        notes: [
          'The derivative of ax\u207f is anx\u207f\u207b\u00b9, and dy/dx gives the gradient of the curve.',
          'Stationary points occur where dy/dx = 0; the second derivative distinguishes maxima from minima.',
          'Integration reverses differentiation, and a definite integral gives the area under a curve.',
        ],
        facts: [
          { term: 'Derivative', definition: 'The gradient function of a curve' },
          { term: 'Stationary point', definition: 'A point where dy/dx equals zero' },
          { term: 'Second derivative', definition: 'The derivative of the gradient, used to classify stationary points' },
          { term: 'Integration', definition: 'The reverse process of differentiation, used to find areas' },
          { term: 'Definite integral', definition: 'An integral evaluated between two limits, giving a numerical area' },
          { term: 'Rate of change', definition: 'How quickly one quantity changes with respect to another' },
        ],
        mcqs: [
          {
            q: 'Differentiating 4x\u00b3 gives:',
            options: ['12x\u00b2', '4x\u00b2', '12x\u00b3', '3x\u00b2'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Multiply by the power and reduce the power by one: 12x\u00b2.',
          },
          {
            q: 'A stationary point occurs where:',
            options: ['dy/dx = 0', 'y = 0', 'd\u00b2y/dx\u00b2 = 1', 'x = 0'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Stationary points have zero gradient, so dy/dx equals zero there.',
          },
          {
            q: 'Integrating x\u00b2 with respect to x gives:',
            options: ['x\u00b3/3 + c', '2x + c', '3x\u00b2 + c', 'x\u00b3 + c'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Raise the power by one and divide by the new power, adding the constant c.',
          },
        ],
      },
    ],
  },
];