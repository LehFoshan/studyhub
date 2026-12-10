import type { MathSectionSeed } from './types';

export const mathSection3: MathSectionSeed = {
  section: 3,
  title: 'Graphs',
  overview:
    'Straight lines, curves, transformations and real-life graphs. The key habit is reading gradient as a rate and intercepts as starting values.',
  objectives: [
    'Find gradients, equations of lines and points of intersection.',
    'Recognise and sketch quadratic, cubic, reciprocal, exponential and trig graphs.',
    'Interpret distance-time, velocity-time and other real-life graphs.',
  ],
  examTip:
    'Label the axes and the key points on any sketch. Examiners award marks for intercepts, turning points and asymptotes shown correctly.',
  subtopics: [
    {
      title: 'Gradients of Straight Line Graphs',
      level: 'Level 4-5',
      notes: [
        'Gradient = change in y \u00f7 change in x, often remembered as rise over run.',
        'Between two points use (y\u2082 \u2212 y\u2081)/(x\u2082 \u2212 x\u2081).',
        'A line going down left to right has a negative gradient; a horizontal line has gradient 0.',
      ],
      mcqs: [
        {
          q: 'Find the gradient of the line through (1, 2) and (4, 11).',
          options: ['3', '1/3', '\u22123', '9'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(11 \u2212 2)/(4 \u2212 1) = 9/3 = 3.',
        },
        {
          q: 'What is the gradient of a horizontal line?',
          options: ['0', '1', 'Undefined', '\u22121'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'There is no change in y, so the gradient is 0.',
        },
      ],
    },
    {
      title: 'y = mx + c',
      level: 'Level 4-5',
      notes: [
        'In y = mx + c, m is the gradient and c is the y-intercept.',
        'Rearrange a line into this form before reading off either value.',
        'The y-intercept is where the line crosses the y-axis, at x = 0.',
      ],
      mcqs: [
        {
          q: 'State the gradient of y = 3x \u2212 2.',
          options: ['3', '\u22122', '2', '\u22123'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The coefficient of x is the gradient, so m = 3.',
        },
        {
          q: 'What is the y-intercept of 2y = 4x + 6?',
          options: ['3', '6', '2', '4'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Divide by 2 to get y = 2x + 3, so the intercept is 3.',
        },
      ],
    },
    {
      title: 'Coordinates',
      level: 'Level 4-5',
      notes: [
        'Coordinates are written (x, y): the horizontal value comes first.',
        'The four quadrants are numbered anticlockwise from the top right.',
        'To plot a point, move along the x-axis first, then up or down the y-axis.',
      ],
      mcqs: [
        {
          q: 'In which quadrant does the point (3, \u22122) lie?',
          options: ['Fourth', 'First', 'Second', 'Third'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Positive x and negative y place the point in the fourth quadrant.',
        },
        {
          q: 'What are the coordinates of the origin?',
          options: ['(0, 0)', '(1, 0)', '(0, 1)', '(1, 1)'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The origin is where both axes meet, at (0, 0).',
        },
      ],
    },
    {
      title: 'Coordinates and Ratios',
      level: 'Level 6-7',
      notes: [
        'The midpoint of (x\u2081, y\u2081) and (x\u2082, y\u2082) is the average of each coordinate.',
        'To divide a segment in the ratio m : n, move m parts out of m + n along the way.',
        'Write the calculation out rather than estimating from a sketch.',
      ],
      mcqs: [
        {
          q: 'Find the midpoint of (2, 3) and (8, 11).',
          options: ['(5, 7)', '(10, 14)', '(6, 8)', '(3, 4)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Midpoint = ((2 + 8)/2, (3 + 11)/2) = (5, 7).',
        },
        {
          q: 'The point P divides AB in the ratio 1 : 3, with A = (0, 0) and B = (8, 12). Find P.',
          options: ['(2, 3)', '(4, 6)', '(6, 9)', '(2, 6)'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'One part out of four: (8/4, 12/4) = (2, 3).',
        },
      ],
    },
    {
      title: 'Drawing Straight Line Graphs',
      level: 'Level 1-3',
      notes: [
        'Substitute two or three x-values into the equation to get coordinates.',
        'Plot the points and join them with a straight edge.',
        'Use three points as a check \u2014 if they do not line up, an arithmetic slip has occurred.',
      ],
      mcqs: [
        {
          q: 'Which point lies on y = 2x + 1?',
          options: ['(2, 5)', '(2, 3)', '(1, 2)', '(0, 2)'],
          answer: 0,
          difficulty: 'easy',
          explanation: '2(2) + 1 = 5, so (2, 5) lies on the line.',
        },
        {
          q: 'How many points are enough to draw a straight line graph reliably?',
          options: ['Two, with a third as a check', 'One', 'Five', 'Ten'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Two points define a line, and a third point confirms the plotting is right.',
        },
      ],
    },
    {
      title: 'Parallel Lines',
      level: 'Level 4-5',
      notes: [
        'Parallel lines have equal gradients and never meet.',
        'Only the y-intercept changes between parallel lines.',
        'Look at the coefficient of x once the equation is in y = mx + c form.',
      ],
      mcqs: [
        {
          q: 'Which line is parallel to y = 2x + 1?',
          options: ['y = 2x \u2212 5', 'y = \u22122x + 1', 'y = x + 1', 'y = \u00bdx + 3'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Both have gradient 2, so they are parallel.',
        },
        {
          q: 'A line parallel to y = \u22123x + 4 passes through (0, 2). What is its equation?',
          options: ['y = \u22123x + 2', 'y = 3x + 2', 'y = \u22123x + 4', 'y = \u2212\u2153x + 2'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Same gradient \u22123, and the y-intercept is 2.',
        },
      ],
    },
    {
      title: 'Perpendicular Lines',
      level: 'Level 6-7',
      notes: [
        'Perpendicular gradients multiply to \u22121.',
        'The negative reciprocal of m is \u22121/m.',
        'A horizontal line is perpendicular to a vertical line.',
      ],
      mcqs: [
        {
          q: 'What is the gradient of a line perpendicular to one with gradient 3?',
          options: ['\u22121/3', '1/3', '\u22123', '3'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The negative reciprocal of 3 is \u22121/3, and 3 \u00d7 (\u22121/3) = \u22121.',
        },
        {
          q: 'Are y = 2x + 1 and y = \u2212\u00bdx + 4 perpendicular?',
          options: ['Yes, because 2 \u00d7 (\u2212\u00bd) = \u22121', 'No, the gradients are equal', 'Only if they cross at the origin', 'Cannot tell without a graph'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The product of the gradients is \u22121, which is the perpendicular condition.',
        },
      ],
    },
    {
      title: 'Quadratic, Cubic and Reciprocal Graphs',
      level: 'Level 4-5',
      notes: [
        'A quadratic y = x\u00b2 is a U-shape; a negative x\u00b2 term turns it into an n-shape.',
        'A cubic has an S-shape and can cross the x-axis up to three times.',
        'A reciprocal y = 1/x has two branches and asymptotes at both axes.',
      ],
      mcqs: [
        {
          q: 'What shape is the graph of y = x\u00b2?',
          options: ['A U-shaped parabola', 'A straight line', 'An S-shape', 'Two separate branches'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A positive quadratic gives a parabola opening upwards.',
        },
        {
          q: 'Which graph has asymptotes at x = 0 and y = 0?',
          options: ['y = 1/x', 'y = x\u00b2', 'y = x\u00b3', 'y = 2x + 1'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The reciprocal graph never touches either axis, giving two asymptotes.',
        },
      ],
    },
    {
      title: 'Exponential Graphs',
      level: 'Level 6-7',
      notes: [
        'y = k\u02e3 with k > 1 rises increasingly steeply and passes through (0, 1).',
        'If 0 < k < 1 the graph falls, showing decay.',
        'Exponential graphs never touch the x-axis, giving an asymptote at y = 0.',
      ],
      mcqs: [
        {
          q: 'Where does y = 2\u02e3 cross the y-axis?',
          options: ['(0, 1)', '(0, 2)', '(1, 0)', '(2, 0)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Any k\u2070 = 1, so the graph passes through (0, 1).',
        },
        {
          q: 'Which equation models exponential decay?',
          options: ['y = 0.8\u02e3', 'y = 2\u02e3', 'y = x\u00b2', 'y = 3x + 1'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A base between 0 and 1 produces a falling exponential curve.',
        },
      ],
    },
    {
      title: 'Turning Points of Quadratic Graphs (Foundation)',
      level: 'Level 4-5',
      notes: [
        'The turning point is the maximum or minimum of the curve.',
        'From y = (x + p)\u00b2 + q the turning point is at (\u2212p, q).',
        'The line of symmetry passes vertically through the turning point.',
      ],
      mcqs: [
        {
          q: 'What is the minimum point of y = (x \u2212 3)\u00b2 + 4?',
          options: ['(3, 4)', '(\u22123, 4)', '(3, \u22124)', '(4, 3)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The bracket is zero at x = 3, giving y = 4, so the minimum is (3, 4).',
        },
        {
          q: 'The graph of y = x\u00b2 + 2x + 3 has a minimum at (\u22121, 2). What is its line of symmetry?',
          options: ['x = \u22121', 'x = 1', 'y = 2', 'x = 2'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The line of symmetry is the vertical line through the turning point.',
        },
      ],
    },
    {
      title: 'Turning Points of Quadratic Graphs (Higher)',
      level: 'Level 8-9',
      notes: [
        'Stationary points occur where dy/dx = 0.',
        'Substitute the x-value back into the original equation for the y-coordinate.',
        'The sign of the second derivative or the shape of the curve identifies max or min.',
      ],
      mcqs: [
        {
          q: 'Find the x-coordinate of the turning point of y = x\u00b2 \u2212 6x + 5.',
          options: ['3', '\u22123', '6', '5'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'dy/dx = 2x \u2212 6 = 0, so x = 3.',
        },
        {
          q: 'At a maximum point, dy/dx equals:',
          options: ['0', '1', '\u22121', 'Undefined'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The tangent is horizontal at any turning point, so the gradient is zero.',
        },
      ],
    },
    {
      title: 'Circle Graphs and Tangents',
      level: 'Level 8-9',
      notes: [
        'A circle centred on the origin has equation x\u00b2 + y\u00b2 = r\u00b2.',
        'A tangent touches the circle at one point and is perpendicular to the radius there.',
        'The radius gradient is found by joining the centre to the point of contact.',
      ],
      mcqs: [
        {
          q: 'What is the radius of the circle x\u00b2 + y\u00b2 = 25?',
          options: ['5', '25', '12.5', '10'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'r\u00b2 = 25, so r = 5.',
        },
        {
          q: 'A tangent to a circle is:',
          options: ['Perpendicular to the radius at the point of contact', 'Parallel to the radius', 'Always horizontal', 'A chord through the centre'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The tangent meets the radius at 90\u00b0 at the point of contact.',
        },
      ],
    },
    {
      title: 'Sin, Cos and Tan Graphs',
      level: 'Level 6-7',
      notes: [
        'y = sin x and y = cos x both repeat every 360\u00b0 with values between \u22121 and 1.',
        'sin x starts at 0 and cos x starts at 1.',
        'y = tan x repeats every 180\u00b0 and has asymptotes where cos x = 0.',
      ],
      mcqs: [
        {
          q: 'What is the maximum value of y = sin x?',
          options: ['1', '90', '360', '\u221e'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The sine curve oscillates between \u22121 and 1, so the maximum is 1.',
        },
        {
          q: 'What is the period of y = tan x?',
          options: ['180\u00b0', '90\u00b0', '360\u00b0', '720\u00b0'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The tangent graph repeats every 180\u00b0.',
        },
      ],
    },
    {
      title: 'Solving Simultaneous Equations with Graphs (Linear)',
      level: 'Level 4-5',
      notes: [
        'The solution of a pair of linear equations is where the two lines cross.',
        'Plot both lines accurately, then read the coordinates of the intersection.',
        'If the lines are parallel there is no solution; identical lines have infinitely many.',
      ],
      mcqs: [
        {
          q: 'Where do y = 2x + 1 and y = \u2212x + 7 intersect?',
          options: ['(2, 5)', '(5, 2)', '(1, 3)', '(3, 7)'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Set 2x + 1 = \u2212x + 7: 3x = 6 so x = 2, then y = 5.',
        },
        {
          q: 'Two parallel lines represent simultaneous equations with:',
          options: ['No solution', 'One solution', 'Two solutions', 'Infinite solutions'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Parallel lines never meet, so no pair of values satisfies both equations.',
        },
      ],
    },
    {
      title: 'Solving Simultaneous Equations with Graphs (Non-Linear)',
      level: 'Level 6-7',
      notes: [
        'Each intersection between a line and a curve is a solution pair.',
        'A tangent line gives exactly one solution; two crossings give two.',
        'Read the coordinates carefully, including negative values.',
      ],
      mcqs: [
        {
          q: 'A line is a tangent to a quadratic curve. How many solutions does the pair have?',
          options: ['One', 'Two', 'None', 'Three'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Touching at a single point gives one repeated solution.',
        },
        {
          q: 'A line crosses a parabola twice. How many solution pairs are there?',
          options: ['Two', 'One', 'None', 'Four'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Two intersections mean two solution pairs.',
        },
      ],
    },
    {
      title: 'Graph Transformations',
      level: 'Level 6-7',
      notes: [
        'y = f(x) + a shifts the graph up by a; y = f(x + a) shifts it left by a.',
        'y = \u2212f(x) reflects in the x-axis; y = f(\u2212x) reflects in the y-axis.',
        'y = kf(x) stretches vertically by factor k.',
      ],
      mcqs: [
        {
          q: 'How does y = f(x) + 3 transform the graph of y = f(x)?',
          options: ['Translates it 3 units up', 'Translates it 3 units right', 'Stretches it by 3', 'Reflects it in the x-axis'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Adding outside the function moves every point up by 3.',
        },
        {
          q: 'How does y = f(x + 2) transform the graph?',
          options: ['Translates it 2 units left', 'Translates it 2 units right', 'Translates it 2 units up', 'Stretches it by 2'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Adding inside the function shifts the graph in the opposite direction to the sign.',
        },
      ],
    },
    {
      title: 'Distance-Time Graphs',
      level: 'Level 4-5',
      notes: [
        'The gradient of a distance-time graph is the speed.',
        'A horizontal section means the object is stationary.',
        'A steeper line means faster movement.',
      ],
      mcqs: [
        {
          q: 'What does a horizontal section on a distance-time graph show?',
          options: ['The object is stationary', 'The object is accelerating', 'The object returns home', 'The object moves at constant speed'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Distance is not changing, so the object is not moving.',
        },
        {
          q: 'A journey covers 120 m in 20 s. What does the gradient equal?',
          options: ['6 m/s', '2 m/s', '120 m/s', '20 m/s'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Gradient = speed = 120 \u00f7 20 = 6 m/s.',
        },
      ],
    },
    {
      title: 'Velocity-Time Graphs',
      level: 'Level 6-7',
      notes: [
        'The gradient is acceleration; a horizontal line means constant velocity.',
        'The area under the graph is the distance travelled.',
        'A negative gradient means deceleration.',
      ],
      mcqs: [
        {
          q: 'What does the area under a velocity-time graph represent?',
          options: ['Distance travelled', 'Acceleration', 'Speed', 'Force'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Velocity \u00d7 time gives distance, which is the area under the curve.',
        },
        {
          q: 'On a velocity-time graph, what does a horizontal line mean?',
          options: ['Constant velocity', 'Zero velocity', 'Constant acceleration', 'Stationary object'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Gradient zero means acceleration is zero, so velocity stays constant.',
        },
      ],
    },
    {
      title: 'Real-Life Graphs (Foundation)',
      level: 'Level 4-5',
      notes: [
        'Identify what each axis measures before interpreting the shape.',
        'A flat section means one quantity is not changing.',
        'Read values from the axes carefully, using the scale given.',
      ],
      mcqs: [
        {
          q: 'A water tank graph shows volume on the y-axis and time on the x-axis. A flat section means:',
          options: ['No water is entering or leaving', 'The tank is filling fast', 'The tank is empty', 'The tank is leaking'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Volume is constant over that time, so no water is flowing.',
        },
        {
          q: 'A conversion graph for pounds and dollars should be:',
          options: ['A straight line through the origin', 'A curve', 'A horizontal line', 'A vertical line'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The exchange rate is constant, giving a straight line through (0, 0).',
        },
      ],
    },
    {
      title: 'Real-Life Graphs (Higher)',
      level: 'Level 6-7',
      notes: [
        'The gradient of a real-life graph is a rate of change with units.',
        'A curved graph shows a changing rate; the tangent gives the rate at a point.',
        'Comment on the trend, not just the values you read off.',
      ],
      mcqs: [
        {
          q: 'On a cost against number of items graph, the gradient represents:',
          options: ['Cost per item', 'Total cost', 'Fixed cost', 'Profit'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Change in cost divided by change in items gives the cost of one item.',
        },
        {
          q: 'A graph curves upwards more steeply over time. This shows:',
          options: ['An increasing rate of change', 'A constant rate', 'A decreasing rate', 'No change'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'An increasing gradient means the rate of change is growing.',
        },
      ],
    },
    {
      title: 'Area Under a Graph',
      level: 'Level 8-9',
      notes: [
        'Split the area into triangles, rectangles or trapezia and add them.',
        'For a velocity-time graph the area is the distance travelled.',
        'Use the trapezium rule: average of the parallel sides \u00d7 the width.',
      ],
      mcqs: [
        {
          q: 'A velocity-time graph rises from 0 to 10 m/s over 4 s. What distance is travelled?',
          options: ['20 m', '40 m', '10 m', '14 m'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Area of the triangle is \u00bd \u00d7 4 \u00d7 10 = 20 m.',
        },
        {
          q: 'What shape is used to estimate the area under a curve between two ordinates?',
          options: ['A trapezium', 'A circle', 'A sector', 'A prism'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Joining the ordinates with straight lines makes trapezia, giving the trapezium rule.',
        },
      ],
    },
    {
      title: 'Line Graphs',
      level: 'Level 4-5',
      notes: [
        'Line graphs show how a value changes over time or across categories.',
        'Plot points accurately and join consecutive ones with straight segments.',
        'Describe the overall trend and any sharp changes or peaks.',
      ],
      mcqs: [
        {
          q: 'A line graph is most useful for showing:',
          options: ['Change over time', 'Parts of a whole', 'Exact frequencies in groups', 'Correlation between two variables'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Joining points in order highlights trends across time.',
        },
        {
          q: 'A sudden sharp fall on a line graph shows:',
          options: ['A rapid decrease', 'No change', 'A steady increase', 'A constant value'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The steep negative gradient indicates a rapid decrease.',
        },
      ],
    },
  ],
};