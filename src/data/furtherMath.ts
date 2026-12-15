import type { ScienceUnit } from './science/types';

// Further Mathematics — follows the Cambridge A Level 9231 structure:
// Paper 1 Further Pure 1, Paper 2 Further Pure 2, Paper 3 Further Mechanics,
// Paper 4 Further Probability and Statistics. Four units, twelve chapters.
export const furtherMathUnits: ScienceUnit[] = [
  {
    title: 'Further Pure Mathematics 1',
    overview:
      'Paper 1 builds the algebraic framework for the whole course: relationships between roots and coefficients, rational functions, the method of differences, matrices, polar coordinates, three-dimensional vectors and proof by induction.',
    objectives: [
      'Use relationships between roots and coefficients of polynomials.',
      'Sum series using standard results and the method of differences.',
      'Work with matrices, polar coordinates and 3D vectors.',
    ],
    examTip:
      'For method of differences, always write out the first and last surviving terms. The cancellation pattern is the proof, so show it rather than stating the answer.',
    chapters: [
      {
        number: 1,
        title: 'Roots of Polynomials and Rational Functions',
        notes: [
          'For ax\u00b2 + bx + c = 0, the sum of roots is \u2212b/a and the product is c/a.',
          'For cubics, the sum of roots is \u2212b/a, the sum of pairwise products is c/a and the product is \u2212d/a.',
          'Rational functions have vertical asymptotes where the denominator is zero and horizontal or oblique asymptotes from the degrees of the numerator and denominator.',
        ],
        facts: [
          { term: 'Sum of roots', definition: 'For a quadratic, \u2212b/a' },
          { term: 'Product of roots', definition: 'For a quadratic, c/a' },
          { term: 'Rational function', definition: 'A function that is one polynomial divided by another' },
          { term: 'Vertical asymptote', definition: 'A line the curve approaches where the denominator is zero' },
          { term: 'Oblique asymptote', definition: 'A slanted line the curve approaches at infinity' },
          { term: 'Polynomial transformation', definition: 'Replacing x to obtain a polynomial with related roots' },
        ],
        mcqs: [
          {
            q: 'For 2x\u00b2 + 5x \u2212 3 = 0, the sum of the roots is:',
            options: ['\u22125/2', '5/2', '\u22123/2', '3/2'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The sum of roots is \u2212b/a = \u22125/2.',
          },
          {
            q: 'A vertical asymptote of a rational function occurs where:',
            options: ['The denominator equals zero', 'The numerator equals zero', 'x equals infinity', 'The gradient is zero'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The function is undefined where the denominator is zero, creating a vertical asymptote.',
          },
          {
            q: 'For a cubic ax\u00b3 + bx\u00b2 + cx + d = 0, the product of the roots is:',
            options: ['\u2212d/a', 'd/a', 'c/a', '\u2212b/a'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'The product of the three roots of a cubic equals \u2212d/a.',
          },
        ],
      },
      {
        number: 2,
        title: 'Summation of Series and Matrices',
        notes: [
          'Standard results include \u03a3r = n(n + 1)/2 and \u03a3r\u00b2 = n(n + 1)(2n + 1)/6.',
          'The method of differences sums a series whose terms cancel in pairs.',
          'Matrices represent transformations, and determinants identify whether an inverse exists.',
        ],
        facts: [
          { term: 'Method of differences', definition: 'Summing a series whose consecutive terms cancel' },
          { term: 'Determinant', definition: 'A value calculated from a square matrix that shows whether it is invertible' },
          { term: 'Singular matrix', definition: 'A matrix with zero determinant and therefore no inverse' },
          { term: 'Identity matrix', definition: 'The matrix that leaves any matrix unchanged when multiplied' },
          { term: 'Transpose', definition: 'A matrix with rows and columns interchanged' },
          { term: 'Telescoping sum', definition: 'A sum in which most terms cancel, leaving only a few' },
        ],
        mcqs: [
          {
            q: 'A matrix has no inverse when its determinant is:',
            options: ['0', '1', '\u22121', 'Positive'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Zero determinant means the matrix is singular and cannot be inverted.',
          },
          {
            q: '\u03a3r from r = 1 to n equals:',
            options: ['n(n + 1)/2', 'n(n \u2212 1)/2', 'n\u00b2', 'n(n + 1)(2n + 1)/6'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The sum of the first n natural numbers is n(n + 1)/2.',
          },
          {
            q: 'The method of differences is useful when:',
            options: ['Consecutive terms cancel in pairs', 'All terms are equal', 'The series is geometric', 'The ratio is negative'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Cancellation leaves only the first and last terms, giving an exact sum.',
          },
        ],
      },
      {
        number: 3,
        title: 'Polar Coordinates, Vectors and Proof by Induction',
        notes: [
          'Polar coordinates (r, \u03b8) relate to Cartesian by x = r cos \u03b8 and y = r sin \u03b8.',
          'The area enclosed by a polar curve is \u00bd\u222br\u00b2 d\u03b8 between the limits.',
          'Induction proves a base case, assumes the result for n = k, then shows it for n = k + 1.',
        ],
        facts: [
          { term: 'Polar coordinates', definition: 'A position given by distance from the origin and angle' },
          { term: 'Scalar product', definition: 'A\u00b7B = |A||B|cos \u03b8, giving a scalar' },
          { term: 'Vector product', definition: 'A \u00d7 B, a vector perpendicular to both' },
          { term: 'Proof by induction', definition: 'Proving a base case and then an inductive step' },
          { term: 'Base case', definition: 'The first value for which an inductive statement is checked' },
          { term: 'Inductive step', definition: 'Showing that if a statement holds for k it holds for k + 1' },
        ],
        mcqs: [
          {
            q: 'The scalar product of two perpendicular vectors is:',
            options: ['0', '1', 'Their product of magnitudes', 'Undefined'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'cos 90\u00b0 = 0, so the scalar product of perpendicular vectors is zero.',
          },
          {
            q: 'In polar coordinates, x equals:',
            options: ['r cos \u03b8', 'r sin \u03b8', 'r tan \u03b8', 'r/\u03b8'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The horizontal component is r cos \u03b8.',
          },
          {
            q: 'The inductive step requires you to show the statement holds for:',
            options: ['n = k + 1 assuming n = k', 'n = 1 only', 'All n at once', 'n = 0'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'You assume the result for k and use it to establish the result for k + 1.',
          },
        ],
      },
    ],
  },
  {
    title: 'Further Pure Mathematics 2',
    overview:
      'Paper 2 extends pure mathematics into hyperbolic functions, more demanding calculus, complex numbers and differential equations. Expect longer, multi-step questions that combine techniques.',
    objectives: [
      'Use hyperbolic identities and their inverses.',
      'Apply Maclaurin series, reduction formulae and improper integrals.',
      'Solve differential equations and work with complex numbers.',
    ],
    examTip:
      'Differential equation questions usually carry a mark for stating the type and order. Write "second order, linear, constant coefficients" before you solve.',
    chapters: [
      {
        number: 4,
        title: 'Hyperbolic Functions',
        notes: [
          'cosh x = (e\u02e3 + e\u207b\u02e3)/2 and sinh x = (e\u02e3 \u2212 e\u207b\u02e3)/2.',
          'The identity cosh\u00b2x \u2212 sinh\u00b2x = 1 mirrors the circular identity.',
          'Inverse hyperbolic functions can be written using natural logarithms.',
        ],
        facts: [
          { term: 'Cosh x', definition: 'The hyperbolic cosine, (e\u02e3 + e\u207b\u02e3)/2' },
          { term: 'Sinh x', definition: 'The hyperbolic sine, (e\u02e3 \u2212 e\u207b\u02e3)/2' },
          { term: 'Tanh x', definition: 'The hyperbolic tangent, sinh x divided by cosh x' },
          { term: 'Hyperbolic identity', definition: 'A relationship such as cosh\u00b2x \u2212 sinh\u00b2x = 1' },
          { term: 'Inverse hyperbolic function', definition: 'A function reversing a hyperbolic function, often written with logarithms' },
          { term: 'Catenary', definition: 'The curve formed by a hanging chain, modelled by cosh' },
        ],
        mcqs: [
          {
            q: 'cosh\u00b2x \u2212 sinh\u00b2x equals:',
            options: ['1', '0', 'cosh 2x', '\u22121'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The fundamental hyperbolic identity gives 1, mirroring sin\u00b2 + cos\u00b2 = 1.',
          },
          {
            q: 'sinh x is defined as:',
            options: ['(e\u02e3 \u2212 e\u207b\u02e3)/2', '(e\u02e3 + e\u207b\u02e3)/2', 'e\u02e3 \u2212 e\u207b\u02e3', 'e\u02e3 + e\u207b\u02e3'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Hyperbolic sine is half the difference of e\u02e3 and e\u207b\u02e3.',
          },
          {
            q: 'A hanging chain forms a curve called a:',
            options: ['Catenary', 'Parabola', 'Cycloid', 'Cardioid'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A uniform hanging chain takes the shape of a catenary, described by cosh.',
          },
        ],
      },
      {
        number: 5,
        title: 'Further Differentiation and Integration',
        notes: [
          'Maclaurin series expand a function as a sum of powers of x near zero.',
          'Reduction formulae express an integral in terms of a lower power of the same integral.',
          'Improper integrals are evaluated using limits where the integrand becomes infinite.',
        ],
        facts: [
          { term: 'Maclaurin series', definition: 'An expansion of a function in powers of x about zero' },
          { term: 'Reduction formula', definition: 'A relation expressing an integral in terms of a simpler one' },
          { term: 'Improper integral', definition: 'An integral over an infinite interval or with an infinite integrand' },
          { term: 'Arc length', definition: 'The length of a curve, found by integration' },
          { term: 'Surface of revolution', definition: 'A surface formed by rotating a curve about an axis' },
          { term: 'Implicit differentiation', definition: 'Differentiating an equation without solving it for y' },
        ],
        mcqs: [
          {
            q: 'A Maclaurin series expands a function in powers of:',
            options: ['x about zero', 'x about infinity', 'e\u02e3 only', 'Sine only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Maclaurin series are Taylor series taken about x = 0.',
          },
          {
            q: 'An improper integral must be evaluated using:',
            options: ['A limit', 'The chain rule', 'A determinant', 'A matrix inverse'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A limit is taken because the interval or integrand is unbounded.',
          },
          {
            q: 'Implicit differentiation is used when:',
            options: ['y is not given explicitly in terms of x', 'The curve is a straight line', 'The function is constant', 'The gradient is zero'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Differentiating both sides treats y as a function of x without rearranging first.',
          },
        ],
      },
      {
        number: 6,
        title: 'Complex Numbers and Differential Equations',
        notes: [
          'De Moivre\u2019s theorem states (cos \u03b8 + i sin \u03b8)\u207f = cos n\u03b8 + i sin n\u03b8.',
          'Loci such as |z \u2212 a| = r describe circles in the Argand diagram.',
          'Second-order linear differential equations are solved with a complementary function plus a particular integral.',
        ],
        facts: [
          { term: 'De Moivre\u2019s theorem', definition: 'A rule raising a complex number in modulus-argument form to a power' },
          { term: 'Argand diagram', definition: 'A plane representing complex numbers with real and imaginary axes' },
          { term: 'Locus', definition: 'The set of points satisfying a given condition' },
          { term: 'Complementary function', definition: 'The solution of the homogeneous form of a differential equation' },
          { term: 'Particular integral', definition: 'Any solution that satisfies the non-homogeneous differential equation' },
          { term: 'Auxiliary equation', definition: 'The quadratic equation whose roots give the complementary function' },
        ],
        mcqs: [
          {
            q: 'In an Argand diagram, |z \u2212 2| = 3 represents:',
            options: ['A circle of radius 3 centred at 2', 'A straight line', 'A parabola', 'A single point'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Points a fixed distance from 2 form a circle of radius 3 centred at 2.',
          },
          {
            q: 'The general solution of a second-order linear differential equation is:',
            options: ['Complementary function plus particular integral', 'Only the particular integral', 'Only the complementary function', 'The auxiliary equation'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The complete solution adds a particular integral to the complementary function.',
          },
          {
            q: 'De Moivre\u2019s theorem is used to:',
            options: ['Raise complex numbers to powers and find roots', 'Differentiate polynomials', 'Integrate by parts', 'Solve matrices'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'It converts powers of complex numbers into multiple angles.',
          },
        ],
      },
    ],
  },
  {
    title: 'Further Mechanics',
    overview:
      'Paper 3 applies Newtonian mechanics to harder situations: projectiles, rigid-body equilibrium, circular motion, elastic strings and springs, momentum with restitution, and motion under a variable force.',
    objectives: [
      'Analyse projectile motion and rigid-body equilibrium.',
      'Apply circular motion and Hooke\u2019s law to physical systems.',
      'Use impulse, momentum and variable-force equations.',
    ],
    examTip:
      'Resolve forces before you write any equation. A clear diagram with labelled components prevents most sign errors in mechanics.',
    chapters: [
      {
        number: 7,
        title: 'Projectiles and Equilibrium of a Rigid Body',
        notes: [
          'Projectile motion splits into constant horizontal velocity and vertical motion with acceleration g.',
          'A rigid body is in equilibrium when resultant force and resultant moment are both zero.',
          'Toppling occurs when the line of action of the weight falls outside the base.',
        ],
        facts: [
          { term: 'Projectile', definition: 'An object moving under gravity after being projected' },
          { term: 'Time of flight', definition: 'The total time a projectile spends in the air' },
          { term: 'Moment of a force', definition: 'Force multiplied by the perpendicular distance from the pivot' },
          { term: 'Centre of mass', definition: 'The point where the weight of a body may be taken to act' },
          { term: 'Limiting equilibrium', definition: 'A body on the point of moving, with friction at its maximum' },
          { term: 'Toppling', definition: 'Rotating over an edge when the weight acts outside the base' },
        ],
        mcqs: [
          {
            q: 'A projectile\u2019s horizontal acceleration is:',
            options: ['Zero', 'Equal to g', 'Constant but non-zero', 'Increasing'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Ignoring air resistance, only vertical acceleration g acts, so horizontal velocity is constant.',
          },
          {
            q: 'A rigid body is in equilibrium when:',
            options: ['Resultant force and resultant moment are both zero', 'Only forces balance', 'Only moments balance', 'It is at rest for one second'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Both translational and rotational equilibrium are required.',
          },
          {
            q: 'A body topples when the line of action of its weight:',
            options: ['Falls outside its base', 'Passes through the centre of mass', 'Acts vertically upwards', 'Equals the friction force'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'If the weight acts outside the base, there is no restoring moment, so it tips over.',
          },
        ],
      },
      {
        number: 8,
        title: 'Circular Motion and Hooke\u2019s Law',
        notes: [
          'For circular motion, the resultant force towards the centre equals mv\u00b2/r.',
          'Vertical circular motion requires the minimum speed at the top to keep the string taut.',
          'Hooke\u2019s law gives tension T = \u03bbx/l, with elastic potential energy \u03bbx\u00b2/(2l).',
        ],
        facts: [
          { term: 'Centripetal force', definition: 'The resultant force directed towards the centre of circular motion' },
          { term: 'Angular velocity', definition: 'The rate of change of angle, \u03c9 = v/r' },
          { term: 'Hooke\u2019s law', definition: 'The extension of an elastic string is proportional to the tension' },
          { term: 'Modulus of elasticity', definition: 'The constant \u03bb measuring the stiffness of an elastic string' },
          { term: 'Elastic potential energy', definition: 'Energy stored in a stretched or compressed elastic string' },
          { term: 'Conical pendulum', definition: 'A mass moving in a horizontal circle on a string' },
        ],
        mcqs: [
          {
            q: 'Centripetal force is directed:',
            options: ['Towards the centre of the circle', 'Away from the centre', 'Along the tangent', 'Vertically upwards'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The resultant force must point to the centre to maintain circular motion.',
          },
          {
            q: 'Hooke\u2019s law states that tension is proportional to:',
            options: ['Extension', 'Length', 'Mass', 'Velocity squared'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Tension equals the modulus times extension divided by natural length.',
          },
          {
            q: 'Angular velocity \u03c9 equals:',
            options: ['v/r', 'vr', 'r/v', 'v\u00b2/r'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Linear speed divided by radius gives angular velocity in radians per second.',
          },
        ],
      },
      {
        number: 9,
        title: 'Momentum and Variable Force',
        notes: [
          'Impulse equals change in momentum, and momentum is conserved in every collision.',
          'Newton\u2019s law of restitution relates relative speeds before and after impact by e.',
          'Motion under a variable force is modelled with a differential equation such as m dv/dt = F(v).',
        ],
        facts: [
          { term: 'Impulse', definition: 'The product of force and time, equal to change in momentum' },
          { term: 'Coefficient of restitution', definition: 'The ratio of relative speed after impact to that before' },
          { term: 'Perfectly elastic collision', definition: 'A collision in which kinetic energy is conserved, e = 1' },
          { term: 'Inelastic collision', definition: 'A collision in which kinetic energy is lost' },
          { term: 'Variable force', definition: 'A force whose magnitude changes with time, distance or velocity' },
          { term: 'Terminal velocity', definition: 'The constant speed reached when resistance balances the driving force' },
        ],
        mcqs: [
          {
            q: 'For e = 1, the collision is:',
            options: ['Perfectly elastic', 'Perfectly inelastic', 'Impossible', 'Always a rebound at rest'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A restitution of 1 means relative speed is unchanged, so kinetic energy is conserved.',
          },
          {
            q: 'Impulse is equal to:',
            options: ['Change in momentum', 'Force divided by time', 'Mass times acceleration', 'Rate of change of force'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Impulse = Ft = \u0394(mv), the change in momentum.',
          },
          {
            q: 'Terminal velocity is reached when:',
            options: ['Resistance balances the driving force', 'The object stops', 'Acceleration is maximum', 'The mass becomes zero'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'With zero resultant force there is no further acceleration, so speed stays constant.',
          },
        ],
      },
    ],
  },
  {
    title: 'Further Probability and Statistics',
    overview:
      'Paper 4 extends statistics beyond the normal distribution: continuous random variables and their density functions, inference with normal and t distributions, chi-squared and non-parametric tests, and probability generating functions.',
    objectives: [
      'Work with probability density and cumulative distribution functions.',
      'Construct confidence intervals and hypothesis tests for means.',
      'Apply chi-squared, non-parametric tests and generating functions.',
    ],
    examTip:
      'State the null and alternative hypotheses before calculating anything, and always interpret the conclusion in the context of the question.',
    chapters: [
      {
        number: 10,
        title: 'Continuous Random Variables',
        notes: [
          'A probability density function integrates to 1 over its whole range.',
          'E(X) = \u222bx f(x) dx and Var(X) = E(X\u00b2) \u2212 [E(X)]\u00b2.',
          'The cumulative distribution function F(x) gives P(X \u2264 x) and differentiates to f(x).',
        ],
        facts: [
          { term: 'Probability density function', definition: 'A function describing the distribution of a continuous random variable' },
          { term: 'Cumulative distribution function', definition: 'The probability that a variable is at most a given value' },
          { term: 'Expectation', definition: 'The long-run mean value of a random variable' },
          { term: 'Variance', definition: 'The average squared deviation from the mean' },
          { term: 'Median of a distribution', definition: 'The value m where the cumulative probability equals 0.5' },
          { term: 'Uniform distribution', definition: 'A continuous distribution with constant density over an interval' },
        ],
        mcqs: [
          {
            q: 'The total area under a probability density function is:',
            options: ['1', '0', '0.5', 'Equal to the mean'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'All probabilities must sum to 1, so the density integrates to 1.',
          },
          {
            q: 'Differentiating the cumulative distribution function gives:',
            options: ['The probability density function', 'The expectation', 'The variance', 'The median'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'F\u2032(x) = f(x), so the density is the derivative of the cdf.',
          },
          {
            q: 'Var(X) can be calculated as:',
            options: ['E(X\u00b2) \u2212 [E(X)]\u00b2', 'E(X\u00b2) + [E(X)]\u00b2', 'E(X) \u00d7 E(X\u00b2)', '[E(X)]\u00b2 \u2212 E(X\u00b2)'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The variance equals the mean of the squares minus the square of the mean.',
          },
        ],
      },
      {
        number: 11,
        title: 'Inference Using Normal and t Distributions',
        notes: [
          'A confidence interval estimates a population mean from a sample mean and standard error.',
          'Use the t distribution when the population variance is unknown and the sample is small.',
          'A hypothesis test compares a test statistic with a critical value, or a p-value with the significance level.',
        ],
        facts: [
          { term: 'Confidence interval', definition: 'A range of values likely to contain the population parameter' },
          { term: 'Standard error', definition: 'The standard deviation of a sample statistic, \u03c3/\u221an' },
          { term: 'Null hypothesis', definition: 'The assumption being tested, usually of no change or no effect' },
          { term: 'Significance level', definition: 'The probability of rejecting the null hypothesis when it is true' },
          { term: 't distribution', definition: 'A distribution used for small samples with unknown population variance' },
          { term: 'Sampling distribution', definition: 'The distribution of a statistic across repeated samples' },
        ],
        mcqs: [
          {
            q: 'The standard error of a sample mean is:',
            options: ['\u03c3/\u221an', '\u03c3\u221an', '\u03c3/n', '\u03c3 + n'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The standard error divides the population standard deviation by the square root of the sample size.',
          },
          {
            q: 'The t distribution is used when:',
            options: ['The population variance is unknown and the sample is small', 'The sample is very large', 'The data are categorical', 'The population is infinite only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Using s instead of \u03c3 with small samples requires the t distribution.',
          },
          {
            q: 'A significance level of 5% means you reject the null hypothesis when:',
            options: ['The probability of the observed result is below 5%', 'The sample mean is positive', 'The standard error is small', 'The sample is normally distributed'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The result must be unlikely enough under the null hypothesis to justify rejecting it.',
          },
        ],
      },
      {
        number: 12,
        title: 'Chi-Squared, Non-Parametric Tests and Generating Functions',
        notes: [
          'The chi-squared test compares observed frequencies with expected frequencies.',
          'The number of degrees of freedom depends on the table size and any estimated parameters.',
          'Non-parametric tests such as the Wilcoxon signed-rank test make no assumption about distribution.',
        ],
        facts: [
          { term: 'Chi-squared test', definition: 'A test comparing observed and expected frequencies' },
          { term: 'Degrees of freedom', definition: 'The number of independent pieces of information in a test' },
          { term: 'Goodness of fit', definition: 'A test of how well observed data match a proposed distribution' },
          { term: 'Contingency table', definition: 'A table of frequencies classified by two variables' },
          { term: 'Non-parametric test', definition: 'A test that does not assume a particular distribution' },
          { term: 'Probability generating function', definition: 'A function whose coefficients give the probabilities of a discrete distribution' },
        ],
        mcqs: [
          {
            q: 'A chi-squared goodness-of-fit test compares:',
            options: ['Observed and expected frequencies', 'Two sample means', 'Two variances', 'A statistic with a t value'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The test measures how far observed frequencies deviate from those expected under a model.',
          },
          {
            q: 'A non-parametric test is chosen because it:',
            options: ['Does not assume a particular distribution', 'Requires larger samples', 'Is always more powerful', 'Needs normal data'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Rank-based tests avoid distributional assumptions, which makes them flexible but sometimes less powerful.',
          },
          {
            q: 'A probability generating function G(t) is evaluated at t = 1 to find:',
            options: ['The sum of the probabilities, which is 1', 'The mean', 'The variance', 'The median'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'G(1) always equals 1, and its derivatives at 1 give the moments.',
          },
        ],
      },
    ],
  },
];