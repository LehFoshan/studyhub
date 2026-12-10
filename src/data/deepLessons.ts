import { businessDeepLessons } from './business0450';

export type LessonBlock = {
  // Matches the subtopic title so the right section can be highlighted.
  subtopic: string;
  concept: string;
  steps: string[];
  example: string;
  mistake: string;
};

export type DeepLesson = {
  code: string;
  topic: string;
  objectives: string[];
  blocks: LessonBlock[];
  examTip: string;
};

type TopicLessons = Record<string, DeepLesson[]>;

const mathLessons: DeepLesson[] = [
  {
    code: 'math',
    topic: 'Number & Arithmetic',
    objectives: [
      'Add, subtract and convert between fractions, decimals and recurring decimals.',
      'Write very large and very small numbers in standard form.',
      'Calculate upper and lower bounds from a rounded measurement.',
    ],
    blocks: [
      {
        subtopic: 'Fractions & Decimals',
        concept:
          'A fraction is a division. Adding and subtracting only works once the denominators match, because you can only add like-sized pieces. Recurring decimals are repeating fractions in disguise, so they can always be converted back exactly.',
        steps: [
          'Find the lowest common multiple of the denominators and convert both fractions.',
          'Add or subtract the numerators only, keeping the denominator the same.',
          'Simplify by dividing the numerator and denominator by their highest common factor.',
          'For a recurring decimal, call it x, multiply by a power of 10 that lines up the repeating part, and subtract to eliminate the recurrence.',
        ],
        example:
          'For 2/3 + 3/4: the LCM of 3 and 4 is 12, so 8/12 + 9/12 = 17/12. For 0.7272…: 100x − x = 72.72… − 0.72… gives 99x = 72, so x = 72/99 = 8/11.',
        mistake:
          'Adding numerators and denominators separately (2/3 + 3/4 = 5/7) is never correct — the denominator must be common first.',
      },
      {
        subtopic: 'Standard Form & Indices',
        concept:
          'Standard form writes a number as a × 10ⁿ with 1 ≤ a < 10. The index laws let you keep powers and multiply or divide quickly, and they work for negative indices too.',
        steps: [
          'Move the decimal point until the number is between 1 and 10 and count the moves.',
          'Moving left makes the index positive; moving right makes it negative.',
          'When multiplying powers of the same base, add the indices; when dividing, subtract.',
          'For a power of a power, multiply the indices.',
        ],
        example:
          '520,000,000 = 5.2 × 10⁸ (eight moves left). 3⁻² × 3⁵ = 3⁻²⁺⁵ = 3³ = 27. 0.00406 = 4.06 × 10⁻³.',
        mistake:
          'Writing 52 × 10⁷ — the first number must be between 1 and 10, so it should be 5.2 × 10⁸.',
      },
      {
        subtopic: 'Rounding & Bounds',
        concept:
          'A rounded measurement is an interval, not a single number. The bounds describe everything the true value could be, which is why you combine the worst cases in calculations.',
        steps: [
          'Identify the rounding unit (nearest cm, nearest 10, 2 significant figures).',
          'The lower bound is the value minus half the unit; the upper bound is plus half the unit.',
          'For a sum, add the upper bounds; for a difference, subtract the lower bound.',
          'For division or multiplication, always combine an upper with a lower to find the extreme.',
        ],
        example:
          '9 cm to the nearest cm has bounds 8.5 cm to 9.5 cm. 120 g to 2 s.f. rounds with a unit of 10, so half is 5 g and the upper bound is 125 g.',
        mistake:
          'Halving the number itself rather than the rounding unit — for 2 s.f. the half-unit depends on which digit is significant.',
      },
    ],
    examTip:
      'Write the formula before substituting and keep units in the working. Method marks survive a slipped final digit.',
  },
  {
    code: 'math',
    topic: 'Ratio & Proportion',
    objectives: [
      'Share a quantity in a given ratio and check the shares.',
      'Solve direct proportion using the unitary method.',
      'Set up and solve inverse proportion using a constant of proportionality.',
    ],
    blocks: [
      {
        subtopic: 'Sharing in a Ratio',
        concept:
          'A ratio tells you how many equal parts each share holds. Once you know the value of one part, every share follows — that is why finding the total number of parts always comes first.',
        steps: [
          'Add the parts of the ratio to find the total number of parts.',
          'Divide the amount by the number of parts to find the value of one part.',
          'Multiply one part by each number in the ratio.',
          'Check that the shares add back to the original amount.',
        ],
        example:
          '£240 shared 3 : 4 : 5 has 12 parts, so one part = £20. The shares are £60, £80 and £100, which add to £240.',
        mistake:
          'Dividing by the largest number in the ratio instead of the total number of parts.',
      },
      {
        subtopic: 'Direct Proportion',
        concept:
          'Two quantities are directly proportional when scaling one scales the other by the same factor. Informally that means "find one, then multiply".',
        steps: [
          'Find the value for one unit by dividing.',
          'Multiply by the quantity you need.',
          'If the question gives a formula like y = kx, find k from the pair given.',
          'Substitute the new value to get the answer.',
        ],
        example:
          'A recipe for 4 people needs 300 g of flour. One person needs 75 g, so 10 people need 750 g. If y ∝ x and y = 12 when x = 3, then k = 4 and y = 4x.',
        mistake:
          'Scaling by the difference rather than the multiplier — 4 people to 10 people is ×2.5, not +6.',
      },
      {
        subtopic: 'Inverse Proportion',
        concept:
          'In inverse proportion, one quantity rises as the other falls, and their product stays constant. That constant is the tool that unlocks every question.',
        steps: [
          'Write the relationship as y = k / xⁿ, or equivalently k = y · xⁿ.',
          'Use the pair of values given to calculate k.',
          'Rearrange to make the unknown the subject.',
          'Take roots carefully, and check the answer is plausible in context.',
        ],
        example:
          'If y ∝ 1/x³ and y = 4 when x = 3, then k = 4 × 27 = 108. When y = 864, x³ = 108 ÷ 864 = 0.125, so x = 0.5. Similarly, 6 workers taking 12 days means 72 worker-days, so 9 workers take 8 days.',
        mistake:
          'Multiplying when you should divide. In inverse proportion, more workers means less time, so the answer must get smaller.',
      },
    ],
    examTip:
      'Always state the constant k explicitly. It shows your method and protects marks if the arithmetic slips.',
  },
  {
    code: 'math',
    topic: 'Percentages & Finance',
    objectives: [
      'Use multipliers for percentage increase and decrease.',
      'Calculate compound interest and depreciation.',
      'Find reverse percentages and percentage profit or loss.',
    ],
    blocks: [
      {
        subtopic: 'Percentage Change',
        concept:
          'A percentage change is a scale factor. An increase of 12% means multiply by 1.12; a decrease of 28% means multiply by 0.72. Using one multiplier keeps multi-step problems tidy.',
        steps: [
          'Convert the percentage change to a multiplier (increase → 1 + r, decrease → 1 − r).',
          'Multiply the original amount by the multiplier.',
          'For reverse percentages, divide by the multiplier instead.',
          'For percentage change, divide the change by the original and multiply by 100.',
        ],
        example:
          'A watch at €198 after a 28% reduction satisfies original × 0.72 = 198, so the original price was €275. A £250 increase of 12% gives 250 × 1.12 = £280.',
        mistake:
          'Adding the percentage of the new price rather than the original — always apply the multiplier to the starting amount.',
      },
      {
        subtopic: 'Compound Interest',
        concept:
          'Compound growth applies interest to the new balance each year, so each year multiplies the whole amount again. That is a repeated multiplication, which is why powers appear.',
        steps: [
          'Write the yearly multiplier, for example 1.07 for 7% growth.',
          'Raise it to the power of the number of years.',
          'Multiply by the starting amount.',
          'Round only at the very end, to the accuracy requested.',
        ],
        example:
          '4000 francs at 7% for 3 years is 4000 × 1.07³ = 4000 × 1.225043 = 4900 francs to the nearest franc.',
        mistake:
          'Using simple interest (4000 × 1.21) — that ignores interest earned on interest in years 2 and 3.',
      },
      {
        subtopic: 'Profit & Loss',
        concept:
          'Profit is what is left after costs are paid. Percentage profit compares that profit with the cost, not the selling price, so the denominator matters.',
        steps: [
          'Work out total cost (cost per item × quantity).',
          'Work out total revenue (selling price × quantity).',
          'Profit = revenue − cost.',
          'Percentage profit = profit ÷ cost × 100.',
        ],
        example:
          'Cups cost 6 francs to make, and 80 boxes of 4 sell for 2160 francs. Cost = 6 × 4 × 80 = 1920 and profit = 240, so percentage profit = 240 ÷ 1920 × 100 = 12.5%.',
        mistake:
          'Dividing by revenue instead of cost. That gives the profit margin, which is a different measure.',
      },
    ],
    examTip:
      'Show the multiplier you used. It is worth a mark and makes compound and reverse questions almost automatic.',
  },
  {
    code: 'math',
    topic: 'Algebraic Expressions & Factorisation',
    objectives: [
      'Expand single and double brackets accurately.',
      'Factorise by common factors and by inspection of quadratics.',
      'Simplify algebraic fractions using index laws.',
    ],
    blocks: [
      {
        subtopic: 'Expanding Brackets',
        concept:
          'Expanding is repeated distribution: every term in the first bracket multiplies every term in the second. Signs matter because a negative times a negative gives a positive.',
        steps: [
          'Multiply each term in the first bracket by each term in the second.',
          'Write every product out before simplifying.',
          'Collect like terms.',
          'If there is a factor outside, multiply each resulting term by it last.',
        ],
        example:
          '3x(2x + 5)(7x − 4): first (2x + 5)(7x − 4) = 14x² − 8x + 35x − 20 = 14x² + 27x − 20, then ×3x gives 42x³ + 81x² − 60x.',
        mistake:
          'Forgetting the two middle products. There should be four products from two double brackets before simplifying.',
      },
      {
        subtopic: 'Factorising',
        concept:
          'Factorising reverses expanding. Always take out the highest common factor first; then for a quadratic, look for two numbers that multiply to the constant and add to the coefficient of x.',
        steps: [
          'Find the highest common factor of all terms and take it outside.',
          'For x² + bx + c, list factor pairs of c.',
          'Choose the pair that adds to b.',
          'Write as (x + p)(x + q) and expand mentally to check.',
        ],
        example:
          '6x² + 9x = 3x(2x + 3). For y² − 11y + 30, the pair −5 and −6 multiplies to 30 and adds to −11, so it factorises to (y − 5)(y − 6).',
        mistake:
          'Picking the pair with the wrong signs. If c is positive and b is negative, both numbers must be negative.',
      },
      {
        subtopic: 'Algebraic Fractions & Indices',
        concept:
          'Algebraic fractions follow exactly the same rules as number fractions — a common denominator is still the first step. Index laws let you tidy the result into its simplest form.',
        steps: [
          'Factorise any numerator or denominator that will cancel.',
          'Use a common denominator before adding or subtracting.',
          'Combine the numerators over the single denominator.',
          'Apply index laws: xᵃ ÷ xᵇ = xᵃ⁻ᵇ and (xᵃ)ᵇ = xᵃᵇ.',
        ],
        example:
          '5/4 + (x − 3)/(6x): the common denominator is 12x, giving 15x/12x + 2(x − 3)/12x = (17x − 6)/12x. And (2a³ ÷ 10a⁷c²)⁻¹ = (a⁻⁴c⁻² ÷ 5)⁻¹ = 5a⁴c².',
        mistake:
          'Cancelling terms across a plus sign. You can only cancel factors, never terms that are added.',
      },
    ],
    examTip:
      'Expand mentally to check every factorisation. Ten seconds of checking saves whole-marks losses.',
  },
  {
    code: 'math',
    topic: 'Simultaneous Equations',
    objectives: [
      'Solve a pair of linear equations by elimination.',
      'Solve a pair by substitution, including a quadratic pair.',
      'Interpret the solution as the intersection of the two lines.',
    ],
    blocks: [
      {
        subtopic: 'Elimination Method',
        concept:
          'Elimination removes one variable by making its coefficients match, then adding or subtracting. You are left with a single equation in one variable.',
        steps: [
          'Multiply one or both equations so a variable has the same coefficient.',
          'Add if the coefficients have opposite signs; subtract if they match exactly.',
          'Solve the resulting equation for the remaining variable.',
          'Substitute back into either original equation to find the other value.',
        ],
        example:
          '3x + 5y = 8 and 4x + y = −3.5. Rearranging the second gives y = −3.5 − 4x; substituting produces x = −1.5 and then y = 2.5. Check: 3(−1.5) + 5(2.5) = 8.',
        mistake:
          'Substituting into the equation you just altered instead of an original one — always use an original to check.',
      },
      {
        subtopic: 'Substitution & Graphs',
        concept:
          'Substitution is best when one equation is already solved for a variable, or when one equation is quadratic. On a graph, the solution is simply where the two lines cross.',
        steps: [
          'Rearrange one equation to make a variable the subject.',
          'Substitute that expression into the other equation.',
          'Solve for one variable, then back-substitute.',
          'For a quadratic pair, expect two solution pairs and state both.',
        ],
        example:
          'y = 2x + 1 and y = −x + 7: set 2x + 1 = −x + 7, so 3x = 6 and x = 2, giving y = 5. The lines cross at (2, 5).',
        mistake:
          'Losing the second solution when solving a quadratic pair — a line can meet a curve twice.',
      },
    ],
    examTip:
      'Always substitute your answer back into both original equations. It takes seconds and catches almost every slip.',
  },
  {
    code: 'math',
    topic: 'Quadratic Equations & Graphs',
    objectives: [
      'Solve quadratics by factorising, square roots and the formula.',
      'Complete the square to locate the turning point.',
      'Use the discriminant to count real roots.',
    ],
    blocks: [
      {
        subtopic: 'Solving Quadratics',
        concept:
          'A quadratic equals zero when either factor equals zero. That single idea — the zero product rule — is the reason factorising works.',
        steps: [
          'Rearrange so the equation equals zero.',
          'Factorise into two brackets, or take square roots if it is a perfect square.',
          'Set each bracket equal to zero and solve.',
          'State both roots, remembering that a square root has a positive and a negative value.',
        ],
        example:
          'y² − 11y + 30 = 0 factorises to (y − 5)(y − 6) = 0, so y = 5 or y = 6. And x² = 16 gives x = ±4.',
        mistake:
          'Writing only x = 4 for x² = 16. Both roots must be given unless the context rules one out.',
      },
      {
        subtopic: 'Completing the Square',
        concept:
          'Completing the square rewrites a quadratic as a(x + b)² + c. Because a square is never negative, the bracket reveals the minimum (or maximum) value and where it occurs.',
        steps: [
          'Factor out the coefficient of x² from the first two terms.',
          'Halve the coefficient of x, and use it inside the bracket.',
          'Subtract the square of that half, then add the constant.',
          'Read the turning point straight off as (−b, c).',
        ],
        example:
          '2x² + 8x + 6 = 2(x² + 4x) + 6 = 2((x + 2)² − 4) + 6 = 2(x + 2)² − 2, so the minimum is at (−2, −2). For x² + 2x + 3 the form is (x + 1)² + 2, a minimum at (−1, 2).',
        mistake:
          'Forgetting to subtract the square you added — the value of the expression must not change.',
      },
      {
        subtopic: 'The Discriminant',
        concept:
          'The discriminant b² − 4ac sits inside the quadratic formula square root, so it decides how many real roots exist before you solve anything.',
        steps: [
          'Identify a, b and c with signs included.',
          'Calculate b² − 4ac.',
          'Positive → two distinct roots; zero → one repeated root; negative → no real roots.',
          'Link the result to the graph: two crossings, a tangent touch, or no crossing.',
        ],
        example:
          'x² + 4x + 4 has discriminant 16 − 16 = 0, so it has a repeated root at x = −2 and the curve just touches the x-axis.',
        mistake:
          'Dropping a negative sign when squaring b, such as using −3 instead of (−3)² = 9.',
      },
      {
        subtopic: 'Differentiation Basics',
        concept:
          'Differentiation gives the gradient function. For a polynomial, bring the power down and reduce the power by one, term by term.',
        steps: [
          'Differentiate each term separately.',
          'For xⁿ use nxⁿ⁻¹.',
          'Constants differentiate to zero.',
          'Substitute the x-value to find the gradient at that point.',
        ],
        example:
          'y = 4x³ + 5x² + 2x gives dy/dx = 12x² + 10x + 2. y = x³ + 2x + 3 gives dy/dx = 3x² + 2.',
        mistake:
          'Multiplying by the original power without reducing it — x³ must become 3x², never 3x³.',
      },
    ],
    examTip:
      'Sketch the curve. Intercepts, turning point and shape answer half of the standard quadratic questions on sight.',
  },
  {
    code: 'math',
    topic: 'Inequalities & Calculus',
    objectives: [
      'Solve linear inequalities, reversing the sign when necessary.',
      'Solve quadratic inequalities using a sketch.',
      'Use dy/dx to find gradients and stationary points.',
    ],
    blocks: [
      {
        subtopic: 'Linear Inequalities',
        concept:
          'An inequality is solved exactly like an equation, with one exception: multiplying or dividing by a negative reverses the direction of the sign.',
        steps: [
          'Collect the variable terms on one side and numbers on the other.',
          'Divide by the coefficient of the variable.',
          'If you divided by a negative, flip the inequality sign.',
          'Check by substituting a value from your solution.',
        ],
        example:
          '7 − 3t < 2t + 15 gives −8 < 5t, so t > −1.6. For 2x + 1 > 7, subtracting 1 and dividing by 2 gives x > 3.',
        mistake:
          'Forgetting to flip the sign. Test t = 0 in the original to confirm the direction is right.',
      },
      {
        subtopic: 'Quadratic Inequalities',
        concept:
          'For a quadratic inequality, the roots split the number line into regions. Sketching the parabola shows immediately which region satisfies the inequality.',
        steps: [
          'Rearrange so the quadratic is on one side and zero on the other.',
          'Factorise to find the critical values (roots).',
          'Sketch the parabola: positive x² opens upwards.',
          'Read off the x-values where the curve is below (≤ 0) or above (≥ 0) the axis.',
        ],
        example:
          'x² − 5x + 6 ≤ 0 factorises to (x − 2)(x − 3) ≤ 0. The parabola dips below the axis between the roots, so 2 ≤ x ≤ 3.',
        mistake:
          'Writing x ≤ 2 or x ≥ 3 for a "less than zero" question — the inside region is the correct one here.',
      },
      {
        subtopic: 'Differentiation',
        concept:
          'At a stationary point the tangent is horizontal, so the gradient is zero. Solving dy/dx = 0 finds the x-coordinates of maxima and minima.',
        steps: [
          'Differentiate to get dy/dx.',
          'Set dy/dx = 0 and solve for x.',
          'Substitute back into the original equation to find y.',
          'Determine whether it is a maximum or minimum using the shape or the second derivative.',
        ],
        example:
          'For y = 4x³ + 5x² + 2x, dy/dx = 12x² + 10x + 2 = 0 gives 6x² + 5x + 1 = 0, so (2x + 1)(3x + 1) = 0 and x = −1/2 or x = −1/3.',
        mistake:
          'Solving dy/dx = 0 for the wrong expression — differentiate first, then set the derivative to zero.',
      },
    ],
    examTip:
      'A quick sketch of the curve settles the direction of a quadratic inequality faster than test values.',
  },
  {
    code: 'math',
    topic: 'Pythagoras, Trigonometry & Geometry',
    objectives: [
      'Apply Pythagoras in right-angled triangles.',
      'Use SOHCAHTOA and the cosine rule for missing sides and angles.',
      'Use polygon and angle facts to solve geometry problems.',
    ],
    blocks: [
      {
        subtopic: 'Pythagoras Theorem',
        concept:
          'In a right-angled triangle the square on the hypotenuse equals the sum of the squares on the other two sides. The hypotenuse is always the longest side, opposite the right angle.',
        steps: [
          'Identify the hypotenuse and label the sides.',
          'Add the squares to find the hypotenuse; subtract to find a shorter side.',
          'Square root the result.',
          'Round to the accuracy requested and include units.',
        ],
        example:
          'Sides 6 cm and 8 cm give hypotenuse √(36 + 64) = 10 cm. A hypotenuse of 13 cm with one side 5 cm gives √(169 − 25) = 12 cm.',
        mistake:
          'Using the hypotenuse as one of the legs. Always locate the right angle first.',
      },
      {
        subtopic: 'Trigonometry',
        concept:
          'SOHCAHTOA relates sides and angles in right-angled triangles. When the triangle has no right angle, use the sine rule or the cosine rule instead.',
        steps: [
          'Label the sides opposite, adjacent and hypotenuse relative to the angle.',
          'Choose the ratio that links the side and angle you know.',
          'Rearrange and solve, using the inverse trig function for an angle.',
          'For non-right triangles use c² = a² + b² − 2ab cos C.',
        ],
        example:
          'With a = 7, b = 9 and angle C = 40°, c² = 49 + 81 − 126 cos 40° ≈ 33.5, so c ≈ 5.8 cm. The area is ½ × 7 × 9 × sin 40° ≈ 20.2 cm².',
        mistake:
          'Using SOHCAHTOA in a triangle without a right angle — switch to the sine or cosine rule.',
      },
      {
        subtopic: 'Polygon & Angle Facts',
        concept:
          'Angle facts are the building blocks: angles on a straight line and in a triangle both sum to 180°, and interior angles of an n-sided polygon sum to (n − 2) × 180°.',
        steps: [
          'Write down the interior angle sum for the polygon.',
          'For a regular polygon divide by n to get one interior angle.',
          'Find the exterior angle as 360° ÷ n, or as 180° minus the interior angle.',
          'Use straight-line and triangle facts to complete the reasoning.',
        ],
        example:
          'A regular polygon with interior angle 150° has exterior angle 30°, so n = 360 ÷ 30 = 12 sides.',
        mistake:
          'Using 360° for interior angles. 360° is the exterior angle sum, not the interior sum.',
      },
    ],
    examTip:
      'Annotate the diagram before calculating. Marking the known angles and the right angle prevents most errors.',
  },
  {
    code: 'math',
    topic: 'Circles, Sectors & Volume',
    objectives: [
      'Calculate the area and circumference of circles.',
      'Find the arc length and area of a sector.',
      'Calculate the volume and surface area of cylinders and spheres.',
    ],
    blocks: [
      {
        subtopic: 'Area & Circumference',
        concept:
          'Area is measured in square units and circumference in linear units. Both formulas depend only on the radius (or diameter, if halved first).',
        steps: [
          'Check whether you have been given the radius or the diameter.',
          'Use area = πr² for the space inside the circle.',
          'Use circumference = 2πr (or πd) for the distance round.',
          'Give the answer in the units or squared units requested.',
        ],
        example:
          'A circle of radius 7 cm has area π × 49 ≈ 153.94 cm² and circumference 2π × 7 ≈ 43.98 cm.',
        mistake:
          'Using the diameter in πr². Halve it first, or the area comes out four times too large.',
      },
      {
        subtopic: 'Sectors & Arcs',
        concept:
          'A sector is a fraction of a full circle, and that fraction is simply angle ÷ 360. The same fraction applied to area and circumference gives sector area and arc length.',
        steps: [
          'Calculate angle ÷ 360.',
          'Multiply by πr² for the sector area.',
          'Multiply by 2πr for the arc length.',
          'Add the two radii if the question asks for the perimeter of the sector.',
        ],
        example:
          'A sector with radius 16 cm and angle 140° has area (140/360) × π × 256 ≈ 313 cm².',
        mistake:
          'Giving just the arc for the perimeter — the perimeter also includes the two straight radii.',
      },
      {
        subtopic: 'Volume & Surface Area',
        concept:
          'Volume of a prism is cross-section area × length. For a cylinder that gives πr²h; for a sphere it is 4/3πr³. Surface areas are found by unrolling or projecting the shape.',
        steps: [
          'Write the formula for the shape.',
          'Substitute the given values and rearrange if a length is missing.',
          'For curved surface area of a cylinder use 2πrh, adding the circles only if total surface area is asked.',
          'Keep the answer in cubic or squared units and round as requested.',
        ],
        example:
          'A cylinder of radius 8 cm and volume 3892 cm³ has height 3892 ÷ (π × 64) ≈ 19.4 cm. A sphere of radius 3 cm has volume 4/3π × 27 ≈ 113.1 cm³.',
        mistake:
          'Confusing diameter and radius in volume questions — the error is cubed, so the answer is far out.',
      },
    ],
    examTip:
      'Leave π in the working until the final line. Rounding early loses accuracy marks.',
  },
  {
    code: 'math',
    topic: 'Statistics & Probability',
    objectives: [
      'Find and interpret the mean, median, mode and range.',
      'Calculate simple probabilities and complements.',
      'Solve without-replacement probability using trees.',
    ],
    blocks: [
      {
        subtopic: 'Averages',
        concept:
          'The mean uses every value, the median ignores extremes, and the mode is simply the most common. Knowing which average suits a data set is often worth a mark on its own.',
        steps: [
          'Order the data before finding the median.',
          'Mean = total of all values ÷ number of values.',
          'For a frequency table, multiply value × frequency, add, then divide by the total frequency.',
          'Range = largest − smallest; state units where given.',
        ],
        example:
          'For 3, 7, 9, 12, 15 the median is 9. Four numbers with mean 12 total 48; if three are 10, 14 and 15, the fourth is 9.',
        mistake:
          'Taking the median of an unordered list. Sort the values first — the middle one changes completely.',
      },
      {
        subtopic: 'Probability Basics',
        concept:
          'Probability measures how likely an outcome is: favourable outcomes over total outcomes. All mutually exclusive outcomes add to 1, so the complement is found by subtracting from 1.',
        steps: [
          'Count the total number of equally likely outcomes.',
          'Count the outcomes that match the event.',
          'Divide and simplify the fraction.',
          'For "not", subtract the probability from 1.',
        ],
        example:
          'A fair die has three even outcomes out of six, so P(even) = 3/6 = 1/2. If P(win) = 0.7 then P(not win) = 0.3.',
        mistake:
          'Not simplifying, or subtracting from 100 instead of 1 when working with decimals.',
      },
      {
        subtopic: 'Without Replacement',
        concept:
          'When an item is not replaced, the set shrinks. Both the number of favourable items and the total decrease by one for the second pick.',
        steps: [
          'Write the probability of the first pick.',
          'Reduce both the favourable count and the total by one.',
          'Multiply the probabilities along the branch.',
          'For "either order", add the probabilities of each valid order.',
        ],
        example:
          'A bag has 5 red, 3 blue and 2 green. P(both red) = 5/10 × 4/9 = 20/90 = 2/9.',
        mistake:
          'Using the same denominator twice. Without replacement, the second denominator is one smaller.',
      },
    ],
    examTip:
      'State which average you are using and why. Interpretation marks are easy to earn if you explain.',
  },
  {
    code: 'math',
    topic: 'Transformations, Vectors & Sequences',
    objectives: [
      'Describe transformations fully, including centre and scale factor.',
      'Use scale factors for similar shapes.',
      'Find nth terms, sums and vector magnitudes.',
    ],
    blocks: [
      {
        subtopic: 'Transformations',
        concept:
          'A full description of a transformation needs its type plus the defining data: the centre and scale factor for an enlargement, the vector for a translation, the mirror line for a reflection, the centre, angle and direction for a rotation.',
        steps: [
          'Identify the type of transformation from the image.',
          'For an enlargement, find the scale factor by comparing corresponding lengths.',
          'Find the centre by joining image and object points and extending the lines.',
          'State every part of the description in one sentence.',
        ],
        example:
          'A shape changing size by scale factor 3 about (0, 1) is an enlargement, centre (0, 1), scale factor 3.',
        mistake:
          'Writing only "enlargement" or only the scale factor. Descriptions need the centre too.',
      },
      {
        subtopic: 'Similar Shapes',
        concept:
          'Similar shapes have the same angles and proportional sides. Length scales by k, area by k², and volume by k³ — the source of most exam marks here.',
        steps: [
          'Find the linear scale factor k from corresponding lengths.',
          'Square k for area, cube k for volume.',
          'Set up an equation using the known difference or sum.',
          'Solve and check the answer is proportional to the smaller shape.',
        ],
        example:
          'Heights 31 cm and 18.6 cm give k = 31 ÷ 18.6 = 5/3, so volumes are in ratio 125 : 27. With a volume difference of 735 cm³, the larger volume is 937.5 cm³.',
        mistake:
          'Applying k to volumes. A scale factor of 2 makes the volume 8 times larger, not 2.',
      },
      {
        subtopic: 'Sequences & Series',
        concept:
          'An arithmetic sequence adds a constant difference d each time, so the nth term is linear: a + (n − 1)d. The sum of n terms is n/2 × (first + last).',
        steps: [
          'Find the common difference d by subtracting consecutive terms.',
          'Use a + (n − 1)d for the nth term.',
          'Substitute n to find a particular term.',
          'For a sum, use n/2(2a + (n − 1)d).',
        ],
        example:
          'For 3, 7, 11, 15 the difference is 4, so the nth term is 4n − 1. With a + 19d = 123 and 2a + 29d = 192, solving gives d = 6 and a = 9.',
        mistake:
          'Using a + nd instead of a + (n − 1)d, which shifts the whole sequence by one term.',
      },
      {
        subtopic: 'Vectors',
        concept:
          'A vector has magnitude and direction. Add vectors end to end by adding components; the magnitude comes from Pythagoras.',
        steps: [
          'Add or subtract column vectors component by component.',
          'For magnitude use √(x² + y²).',
          'Multiply a vector by a scalar to scale it.',
          'Interpret the direction sign carefully (left/negative, right/positive).',
        ],
        example:
          'For a = (3, 4), |a| = √(9 + 16) = 5. Adding (2, −1) and (5, 3) gives (7, 2).',
        mistake:
          'Finding the magnitude by adding the components instead of squaring them first.',
      },
    ],
    examTip:
      'For any "describe" transformation question, name the type first, then the details. Two marks, two parts.',
  },
];

// The hand-written lesson blocks below were authored per old topic. Map each
// one onto its Edexcel strand so the new topic list keeps the same teaching text.
const mathStrandByOldTopic: Record<string, string> = {
  'Number & Arithmetic': 'Numbers',
  'Ratio & Proportion': 'Ratio, Proportion and Finance',
  'Percentages & Finance': 'Ratio, Proportion and Finance',
  'Algebraic Expressions & Factorisation': 'Algebra',
  'Simultaneous Equations': 'Algebra',
  'Quadratic Equations & Graphs': 'Algebra',
  'Inequalities & Calculus': 'Algebra',
  'Pythagoras, Trigonometry & Geometry': 'Trigonometry and Vectors',
  'Circles, Sectors & Volume': 'Geometry',
  'Statistics & Probability': 'Statistics',
  'Transformations, Vectors & Sequences': 'Graphs',
};

const mathStrandLessons: DeepLesson[] = (() => {
  const order: string[] = [];
  const grouped = new Map<string, { blocks: LessonBlock[]; objectives: string[]; examTip: string }>();

  mathLessons.forEach((lesson) => {
    const strand = mathStrandByOldTopic[lesson.topic];
    if (!strand) return;
    let entry = grouped.get(strand);
    if (!entry) {
      entry = { blocks: [], objectives: [], examTip: lesson.examTip };
      grouped.set(strand, entry);
      order.push(strand);
    }
    entry.blocks.push(...lesson.blocks);
    lesson.objectives.forEach((objective) => {
      if (!entry!.objectives.includes(objective)) entry!.objectives.push(objective);
    });
  });

  return order.map((strand) => {
    const entry = grouped.get(strand)!;
    return {
      code: 'math',
      topic: strand,
      objectives: entry.objectives.slice(0, 3),
      blocks: entry.blocks,
      examTip: entry.examTip,
    };
  });
})();

const deepLessons: Record<string, TopicLessons> = {
  math: mathStrandLessons.reduce<TopicLessons>((acc, lesson) => {
    acc[lesson.topic] = [...(acc[lesson.topic] ?? []), lesson];
    return acc;
  }, {}),
  business: businessDeepLessons.reduce<TopicLessons>((acc, lesson) => {
    acc[lesson.topic] = [...(acc[lesson.topic] ?? []), lesson];
    return acc;
  }, {}),
};

export function getDeepLesson(code: string, topicTitle: string): DeepLesson | undefined {
  return deepLessons[code]?.[topicTitle]?.[0];
}

export function hasDeepLesson(code: string, topicTitle: string): boolean {
  return Boolean(deepLessons[code]?.[topicTitle]?.length);
}