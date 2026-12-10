import type { MathSectionSeed } from './types';

export const mathSection4: MathSectionSeed = {
  section: 4,
  title: 'Ratio, Proportion and Finance',
  overview:
    'Sharing in ratios, direct and inverse proportion, percentages and the compound formulas, then measurement problems using density, speed and pressure.',
  objectives: [
    'Share amounts in a ratio and combine two ratios into one.',
    'Solve direct and inverse proportion with a constant of proportionality.',
    'Use multipliers for percentages, growth, decay and reverse percentages.',
    'Rearrange the density, speed and pressure formulas confidently.',
  ],
  examTip:
    'Always state the formula before substituting, and keep the units with your answer. Most dropped marks here come from mixing units, not from the method.',
  subtopics: [
    {
      title: 'Ratio (Foundation)',
      level: 'Level 4-5',
      notes: [
        'Simplify a ratio by dividing all parts by their highest common factor.',
        'To share an amount, add the parts, find one part, then multiply.',
        'Check the shares add back to the original total.',
      ],
      mcqs: [
        {
          q: 'Simplify the ratio 24 : 36.',
          options: ['2 : 3', '3 : 2', '4 : 6', '12 : 18'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Divide both parts by 12 to get 2 : 3.',
        },
        {
          q: 'Share \u00a3240 in the ratio 3 : 4 : 5. What does the middle share receive?',
          options: ['\u00a380', '\u00a360', '\u00a3100', '\u00a3120'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'There are 12 parts, so one part is \u00a320 and the middle share is 4 \u00d7 20 = \u00a380.',
        },
      ],
    },
    {
      title: 'Ratio (Higher)',
      level: 'Level 6-7',
      notes: [
        'To combine a : b and b : c, make the shared letter the same in both ratios.',
        'Write ratios of more than two quantities by matching each pair in turn.',
        'For algebraic ratios, set up an equation with a multiplier k.',
      ],
      mcqs: [
        {
          q: 'If a : b = 2 : 3 and b : c = 4 : 5, what is a : c?',
          options: ['8 : 15', '2 : 5', '6 : 20', '4 : 5'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Make b match: a : b = 8 : 12 and b : c = 12 : 15, so a : c = 8 : 15.',
        },
        {
          q: 'The ratio of boys to girls is 3 : 5 and there are 24 boys. How many girls are there?',
          options: ['40', '32', '45', '48'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'One part is 24 \u00f7 3 = 8, so girls = 5 \u00d7 8 = 40.',
        },
      ],
    },
    {
      title: 'Direct and Inverse Proportion (Foundation)',
      level: 'Level 4-5',
      notes: [
        'Direct proportion: as one quantity doubles, so does the other.',
        'Inverse proportion: as one doubles, the other halves, so the product stays constant.',
        'Use the unitary method \u2014 find one unit first.',
      ],
      mcqs: [
        {
          q: 'A recipe for 4 people uses 300 g of flour. How much is needed for 10 people?',
          options: ['750 g', '600 g', '900 g', '1200 g'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Each person needs 75 g, so 10 people need 750 g.',
        },
        {
          q: 'It takes 6 workers 12 days to build a wall. How long would 9 workers take?',
          options: ['8 days', '9 days', '18 days', '24 days'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Total work is 72 worker-days, so 9 workers take 72 \u00f7 9 = 8 days.',
        },
      ],
    },
    {
      title: 'Direct and Inverse Proportion (Higher)',
      level: 'Level 6-7',
      notes: [
        'Write the relationship with a constant: y = kx for direct, y = k/x\u207f for inverse.',
        'Use the given pair to calculate k before answering the question.',
        'For y \u221d x\u00b2, remember to square before dividing by k.',
      ],
      mcqs: [
        {
          q: 'y is inversely proportional to x\u00b3. y = 4 when x = 3. Find x when y = 864.',
          options: ['0.5', '2', '1.5', '0.25'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'k = 4 \u00d7 27 = 108. Then x\u00b3 = 108 \u00f7 864 = 0.125, so x = 0.5.',
        },
        {
          q: 'y is directly proportional to x\u00b2. y = 18 when x = 3. Find y when x = 5.',
          options: ['50', '30', '45', '75'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'k = 18 \u00f7 9 = 2, so y = 2 \u00d7 25 = 50.',
        },
      ],
    },
    {
      title: 'Percentages',
      level: 'Level 1-3',
      notes: [
        'To find a percentage of an amount, convert it to a decimal and multiply.',
        'To express one quantity as a percentage of another, divide and multiply by 100.',
        'Build awkward percentages from 10% and 5%.',
      ],
      mcqs: [
        {
          q: 'Work out 15% of \u00a380.',
          options: ['\u00a312', '\u00a38', '\u00a315', '\u00a316'],
          answer: 0,
          difficulty: 'easy',
          explanation: '10% is \u00a38 and 5% is \u00a34, so 15% is \u00a312.',
        },
        {
          q: 'A student scores 18 out of 24. What percentage is this?',
          options: ['75%', '72%', '80%', '66%'],
          answer: 0,
          difficulty: 'easy',
          explanation: '18 \u00f7 24 \u00d7 100 = 75%.',
        },
      ],
    },
    {
      title: 'Reverse Percentages',
      level: 'Level 4-5',
      notes: [
        'Write the change as a multiplier, then divide to work backwards.',
        'A 20% increase means the final amount is 1.2 times the original.',
        'Never subtract the percentage from the final amount \u2014 that gives the wrong base.',
      ],
      mcqs: [
        {
          q: 'After a 20% increase a price is \u00a396. What was the original price?',
          options: ['\u00a380', '\u00a376.80', '\u00a376', '\u00a384'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Original \u00d7 1.2 = 96, so original = 96 \u00f7 1.2 = \u00a380.',
        },
        {
          q: 'In a sale a watch costs \u20ac198 after a 28% reduction. What was the original price?',
          options: ['\u20ac275', '\u20ac253.44', '\u20ac226', '\u20ac280'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Original \u00d7 0.72 = 198, so original = 198 \u00f7 0.72 = \u20ac275.',
        },
      ],
    },
    {
      title: 'Money',
      level: 'Level 1-3',
      notes: [
        'Keep money in the same currency before adding or comparing.',
        'Round to the nearest penny only at the final answer.',
        'For wages, multiply the hourly rate by the hours worked.',
      ],
      mcqs: [
        {
          q: 'A worker earns \u00a39.50 per hour for 12 hours. What is the total pay?',
          options: ['\u00a3114', '\u00a3108', '\u00a3120', '\u00a395'],
          answer: 0,
          difficulty: 'easy',
          explanation: '9.50 \u00d7 12 = \u00a3114.',
        },
        {
          q: 'Three pens cost \u00a32.40. What is the cost of five pens at the same rate?',
          options: ['\u00a34.00', '\u00a34.80', '\u00a33.60', '\u00a34.40'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'One pen is \u00a30.80, so five cost \u00a34.00.',
        },
      ],
    },
    {
      title: 'Compound Growth and Decay',
      level: 'Level 4-5',
      notes: [
        'Repeated percentage change uses a power: amount \u00d7 multiplier\u207f.',
        'Growth uses a multiplier above 1; decay uses one below 1.',
        'The index n is the number of periods, not the total percentage.',
      ],
      mcqs: [
        {
          q: 'A bracelet costs 4000 francs and rises by 7% each year. What is its value after 3 years to the nearest franc?',
          options: ['4900', '4280', '4560', '5200'],
          answer: 0,
          difficulty: 'hard',
          explanation: '4000 \u00d7 1.07\u00b3 = 4900 francs to the nearest franc.',
        },
        {
          q: 'A car worth \u00a312,000 loses 15% of its value each year. What is it worth after 2 years?',
          options: ['\u00a38,670', '\u00a38,400', '\u00a39,180', '\u00a37,800'],
          answer: 0,
          difficulty: 'hard',
          explanation: '12000 \u00d7 0.85\u00b2 = 12000 \u00d7 0.7225 = \u00a38,670.',
        },
      ],
    },
    {
      title: 'Units and Conversions',
      level: 'Level 4-5',
      notes: [
        'Length: 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm.',
        'Area units square the conversion factor; volume units cube it.',
        'Convert to the unit asked for before calculating.',
      ],
      mcqs: [
        {
          q: 'Convert 3.5 m into centimetres.',
          options: ['350 cm', '35 cm', '3500 cm', '0.35 cm'],
          answer: 0,
          difficulty: 'easy',
          explanation: '1 m = 100 cm, so 3.5 \u00d7 100 = 350 cm.',
        },
        {
          q: 'How many cm\u00b2 are there in 1 m\u00b2?',
          options: ['10,000', '100', '1,000', '1,000,000'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Square the length factor: 100 \u00d7 100 = 10,000 cm\u00b2.',
        },
      ],
    },
    {
      title: 'Conversion Graphs',
      level: 'Level 4-5',
      notes: [
        'Read across to the graph and down to the other axis to convert.',
        'A straight line through the origin means the conversion is proportional.',
        'Use the graph to find the rate from the gradient if needed.',
      ],
      mcqs: [
        {
          q: 'A conversion graph passes through (0, 0) and (10, 25). What is the rate?',
          options: ['2.5 per unit', '0.4 per unit', '25 per unit', '10 per unit'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The gradient is 25 \u00f7 10 = 2.5.',
        },
        {
          q: 'What does a straight conversion graph through the origin tell you?',
          options: ['The two quantities are in direct proportion', 'They are inversely proportional', 'There is a fixed charge', 'The rate changes'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A line through the origin is the graph of direct proportion.',
        },
      ],
    },
    {
      title: 'Best Buys',
      level: 'Level 4-5',
      notes: [
        'Compare the cost of one unit (per gram, per ml or per item).',
        'Divide the price by the quantity to compare like with like.',
        'Beware of multipacks where the quantity is not obvious.',
      ],
      mcqs: [
        {
          q: 'Which is better value: 500 g for \u00a32.00 or 750 g for \u00a32.70?',
          options: ['750 g for \u00a32.70', '500 g for \u00a32.00', 'They are equal', 'Cannot tell'],
          answer: 0,
          difficulty: 'medium',
          explanation: '\u00a32.00 \u00f7 500 = 0.4p per gram, but \u00a32.70 \u00f7 750 = 0.36p per gram, so the 750 g pack is better value.',
        },
        {
          q: 'To find a best buy you should compare:',
          options: ['Cost per unit quantity', 'Total pack price', 'Pack weight only', 'Brand name'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Cost per unit lets you compare different pack sizes fairly.',
        },
      ],
    },
    {
      title: 'Density, Mass and Volume',
      level: 'Level 4-5',
      notes: [
        'Density = mass \u00f7 volume; rearrange for mass or volume as needed.',
        'Typical units are g/cm\u00b3 or kg/m\u00b3, so keep mass and volume in matching units.',
        'Use the triangle D = M/V to rearrange confidently.',
      ],
      mcqs: [
        {
          q: 'A block has mass 240 g and volume 30 cm\u00b3. What is its density?',
          options: ['8 g/cm\u00b3', '0.125 g/cm\u00b3', '7200 g/cm\u00b3', '270 g/cm\u00b3'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Density = 240 \u00f7 30 = 8 g/cm\u00b3.',
        },
        {
          q: 'A metal of density 5 g/cm\u00b3 has volume 12 cm\u00b3. What is its mass?',
          options: ['60 g', '2.4 g', '17 g', '0.42 g'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Mass = density \u00d7 volume = 5 \u00d7 12 = 60 g.',
        },
      ],
    },
    {
      title: 'Speed, Distance and Time',
      level: 'Level 4-5',
      notes: [
        'Speed = distance \u00f7 time; distance = speed \u00d7 time; time = distance \u00f7 speed.',
        'Convert minutes to hours (divide by 60) before using km/h.',
        'Average speed uses total distance over total time, including stops.',
      ],
      mcqs: [
        {
          q: 'A car travels 150 km in 2.5 hours. What is its average speed?',
          options: ['60 km/h', '75 km/h', '375 km/h', '62.5 km/h'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Speed = 150 \u00f7 2.5 = 60 km/h.',
        },
        {
          q: 'A cyclist rides at 15 km/h for 45 minutes. How far does she travel?',
          options: ['11.25 km', '11 km', '20 km', '6.75 km'],
          answer: 0,
          difficulty: 'hard',
          explanation: '45 minutes = 0.75 hours, so distance = 15 \u00d7 0.75 = 11.25 km.',
        },
      ],
    },
    {
      title: 'Pressure, Force and Area',
      level: 'Level 4-5',
      notes: [
        'Pressure = force \u00f7 area, measured in N/m\u00b2 (pascals).',
        'Rearrange for force (P \u00d7 A) or area (F \u00f7 P).',
        'A smaller area for the same force gives a larger pressure \u2014 why sharp blades cut.',
      ],
      mcqs: [
        {
          q: 'A force of 200 N acts on an area of 0.5 m\u00b2. What is the pressure?',
          options: ['400 N/m\u00b2', '100 N/m\u00b2', '0.0025 N/m\u00b2', '250 N/m\u00b2'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Pressure = 200 \u00f7 0.5 = 400 N/m\u00b2.',
        },
        {
          q: 'Pressure is 50 N/m\u00b2 and the area is 4 m\u00b2. What force is applied?',
          options: ['200 N', '12.5 N', '54 N', '0.08 N'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Force = pressure \u00d7 area = 50 \u00d7 4 = 200 N.',
        },
      ],
    },
  ],
};