import type { MathSectionSeed } from './types';

export const mathSection1: MathSectionSeed = {
  section: 1,
  title: 'Numbers',
  overview:
    'The arithmetic toolkit: number types, place value, the four operations, order of operations, rounding accuracy and standard form. These skills sit underneath almost every other GCSE question.',
  objectives: [
    'Work confidently with integers, decimals, fractions and surds.',
    'Apply BIDMAS and the four operations accurately without a calculator.',
    'Round, estimate and use bounds and standard form correctly.',
  ],
  examTip:
    'Write every step on its own line. One careless sign or decimal slip is the most common way to lose easy method marks.',
  subtopics: [
    {
      title: 'Types of Numbers',
      level: 'Level 1-3',
      notes: [
        'A prime has exactly two factors, 1 and itself: 2, 3, 5, 7, 11. 1 is not prime.',
        'A square number is n \u00d7 n; a cube number is n \u00d7 n \u00d7 n.',
        'Rational numbers can be written as a fraction; irrational numbers such as \u221a2 or \u03c0 cannot.',
      ],
      mcqs: [
        {
          q: 'Which of these is a prime number?',
          options: ['17', '21', '1', '27'],
          answer: 0,
          difficulty: 'easy',
          explanation: '17 has only the factors 1 and 17. 21 = 3 \u00d7 7 and 27 = 3 \u00d7 9, and 1 is not prime.',
        },
        {
          q: 'Which of these is an irrational number?',
          options: ['0.75', '\u03c0', '3/4', '\u221a9'],
          answer: 1,
          difficulty: 'medium',
          explanation: '\u03c0 cannot be written as an exact fraction. \u221a9 = 3 and 3/4 = 0.75 are both rational.',
        },
      ],
    },
    {
      title: 'Place Value',
      level: 'Level 1-3',
      notes: [
        'Each column is ten times the column to its right, so digits carry a position value.',
        'In 3.472 the 7 is worth 7 hundredths (0.07) because it sits in the second decimal place.',
        'Zero is a placeholder: 4.06 means 4 units and 6 hundredths, with no tenths.',
      ],
      mcqs: [
        {
          q: 'In 3.472, what is the value of the digit 7?',
          options: ['7', '0.7', '0.07', '0.007'],
          answer: 2,
          difficulty: 'easy',
          explanation: 'The 7 is in the hundredths column, so it is worth 7 \u00d7 1/100 = 0.07.',
        },
        {
          q: 'In 82,341, what is the value of the digit 8?',
          options: ['8', '800', '8,000', '80,000'],
          answer: 3,
          difficulty: 'easy',
          explanation: 'The 8 is in the ten-thousands column, so it is worth 80,000.',
        },
      ],
    },
    {
      title: 'Addition and Subtraction',
      level: 'Level 1-3',
      notes: [
        'Line up the digits by place value, keeping the decimal points above one another.',
        'Add or subtract column by column, carrying or borrowing as needed.',
        'For a subtraction check, add your answer back to the smaller number.',
      ],
      mcqs: [
        {
          q: 'Work out 4872 + 1659.',
          options: ['6531', '6431', '5531', '6521'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Add columns with carrying: 2 + 9 = 11, then 7 + 5 + 1 = 13, then 8 + 6 + 1 = 15, then 4 + 1 + 1 = 6, giving 6531.',
        },
        {
          q: 'Work out 8000 \u2212 3456.',
          options: ['4544', '4654', '4554', '5444'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Borrowing through the zeros gives 8000 \u2212 3456 = 4544. Check: 4544 + 3456 = 8000.',
        },
      ],
    },
    {
      title: 'BIDMAS / BODMAS',
      level: 'Level 1-3',
      notes: [
        'Order of operations: Brackets, Indices, Division and Multiplication, then Addition and Subtraction.',
        'Division and multiplication have equal priority, so work left to right.',
        'A calculator follows the same order, so enter brackets exactly as written.',
      ],
      mcqs: [
        {
          q: 'Work out 6 + 2 \u00d7 5.',
          options: ['16', '40', '13', '11'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Multiplication comes first: 2 \u00d7 5 = 10, then 6 + 10 = 16.',
        },
        {
          q: 'Work out 20 \u2212 4\u00b2 \u00f7 2.',
          options: ['12', '8', '128', '\u221216'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Indices first: 4\u00b2 = 16. Then 16 \u00f7 2 = 8, and 20 \u2212 8 = 12.',
        },
      ],
    },
    {
      title: 'Adding and Subtracting Decimals',
      level: 'Level 1-3',
      notes: [
        'Write the numbers in a column with the decimal points aligned.',
        'Fill empty decimal places with zeros so the columns match, e.g. 3.70 + 12.85.',
        'Give the answer the same number of decimal places as the most precise value.',
      ],
      mcqs: [
        {
          q: 'Work out 3.7 + 12.85.',
          options: ['16.55', '16.45', '15.55', '16.12'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Write 3.70 + 12.85 and add columns: 16.55.',
        },
        {
          q: 'Work out 10 \u2212 2.36.',
          options: ['8.64', '7.64', '8.36', '7.36'],
          answer: 1,
          difficulty: 'medium',
          explanation: 'Use 10.00 \u2212 2.36, borrowing through the decimal places: 7.64.',
        },
      ],
    },
    {
      title: 'Multiplying and Dividing Decimals',
      level: 'Level 1-3',
      notes: [
        'Multiply as if there were no decimal points, then count the total decimal places in the question.',
        'To divide by a decimal, multiply both numbers by a power of 10 to make the divisor a whole number.',
        'Estimate first: 0.4 \u00d7 0.3 is about 0.1, not 1.2.',
      ],
      mcqs: [
        {
          q: 'Work out 0.4 \u00d7 0.3.',
          options: ['0.12', '1.2', '0.012', '12'],
          answer: 0,
          difficulty: 'easy',
          explanation: '4 \u00d7 3 = 12, and there are two decimal places in total, so the answer is 0.12.',
        },
        {
          q: 'Work out 7.2 \u00f7 0.09.',
          options: ['80', '8', '0.8', '800'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Multiply both by 100: 720 \u00f7 9 = 80.',
        },
      ],
    },
    {
      title: 'Long Division',
      level: 'Level 1-3',
      notes: [
        'Set out the division with the divisor outside the bracket and the number inside.',
        'Work one digit at a time, carrying the remainder onto the next digit.',
        'If the division does not finish, continue past the decimal point or write a remainder.',
      ],
      mcqs: [
        {
          q: 'Work out 504 \u00f7 12.',
          options: ['42', '44', '36', '48'],
          answer: 0,
          difficulty: 'easy',
          explanation: '12 \u00d7 40 = 480 with 24 left, and 12 \u00d7 2 = 24, so the answer is 42.',
        },
        {
          q: 'Work out 1836 \u00f7 9.',
          options: ['204', '206', '214', '186'],
          answer: 0,
          difficulty: 'medium',
          explanation: '9 \u00d7 200 = 1800 with 36 left, and 9 \u00d7 4 = 36, so the answer is 204.',
        },
      ],
    },
    {
      title: 'Long Multiplication',
      level: 'Level 1-3',
      notes: [
        'Multiply by the units digit first, then by the tens digit shifted one place left.',
        'Add the two rows carefully, keeping the place values aligned.',
        'Estimate the answer first to catch a misplaced zero.',
      ],
      mcqs: [
        {
          q: 'Work out 47 \u00d7 36.',
          options: ['1692', '1592', '1762', '1416'],
          answer: 0,
          difficulty: 'medium',
          explanation: '47 \u00d7 6 = 282 and 47 \u00d7 30 = 1410, so 282 + 1410 = 1692.',
        },
        {
          q: 'Work out 208 \u00d7 15.',
          options: ['3120', '3020', '3210', '2080'],
          answer: 0,
          difficulty: 'medium',
          explanation: '208 \u00d7 10 = 2080 and 208 \u00d7 5 = 1040, giving 3120.',
        },
      ],
    },
    {
      title: 'Prime Factors, LCM and HCF',
      level: 'Level 4-5',
      notes: [
        'Write a number as a product of primes using a factor tree, e.g. 84 = 2\u00b2 \u00d7 3 \u00d7 7.',
        'The HCF is the product of the shared prime factors; the LCM is the product of the highest power of each prime.',
        'For two numbers, HCF \u00d7 LCM equals the product of the two numbers.',
      ],
      mcqs: [
        {
          q: 'Write 84 as a product of its prime factors.',
          options: ['2\u00b2 \u00d7 3 \u00d7 7', '2 \u00d7 3 \u00d7 7', '4 \u00d7 21', '2\u00b3 \u00d7 7'],
          answer: 0,
          difficulty: 'medium',
          explanation: '84 = 2 \u00d7 42 = 2 \u00d7 2 \u00d7 21 = 2\u00b2 \u00d7 3 \u00d7 7. 4 \u00d7 21 is not a prime factorisation.',
        },
        {
          q: 'Find the lowest common multiple of 12 and 18.',
          options: ['36', '6', '72', '216'],
          answer: 0,
          difficulty: 'medium',
          explanation: '12 = 2\u00b2 \u00d7 3 and 18 = 2 \u00d7 3\u00b2, so the LCM is 2\u00b2 \u00d7 3\u00b2 = 36.',
        },
      ],
    },
    {
      title: 'Fractions: Four Operations',
      level: 'Level 1-3',
      notes: [
        'Add and subtract only after making the denominators the same.',
        'To multiply, multiply numerators and denominators; to divide, multiply by the reciprocal.',
        'Convert mixed numbers to improper fractions before multiplying or dividing.',
      ],
      mcqs: [
        {
          q: 'Work out 2/3 + 3/4.',
          options: ['17/12', '5/7', '5/12', '6/7'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Use the common denominator 12: 8/12 + 9/12 = 17/12.',
        },
        {
          q: 'Work out 2\u00bd \u00d7 1\u2153.',
          options: ['3\u2153', '2\u2156', '3\u00bd', '4'],
          answer: 0,
          difficulty: 'medium',
          explanation: '5/2 \u00d7 4/3 = 20/6 = 10/3 = 3\u2153.',
        },
      ],
    },
    {
      title: 'Fractions, Decimals and Percentages',
      level: 'Level 1-3',
      notes: [
        'Fraction to decimal: divide the numerator by the denominator.',
        'Decimal to percentage: multiply by 100; percentage to decimal: divide by 100.',
        'Learn the common conversions: 1/8 = 0.125, 1/3 = 0.333\u2026, 2/5 = 0.4.',
      ],
      mcqs: [
        {
          q: 'Write 3/8 as a decimal.',
          options: ['0.375', '0.38', '0.83', '0.3750'],
          answer: 0,
          difficulty: 'easy',
          explanation: '3 \u00f7 8 = 0.375 exactly.',
        },
        {
          q: 'Write 0.65 as a fraction in its simplest form.',
          options: ['13/20', '65/100', '6/5', '13/25'],
          answer: 0,
          difficulty: 'medium',
          explanation: '0.65 = 65/100; dividing both by 5 gives 13/20.',
        },
      ],
    },
    {
      title: 'Rounding Numbers',
      level: 'Level 1-3',
      notes: [
        'Find the digit in the place you are rounding to, then look at the next digit.',
        'If the next digit is 5 or more, round up; otherwise keep the digit the same.',
        'For significant figures, start counting from the first non-zero digit.',
      ],
      mcqs: [
        {
          q: 'Round 3.4826 to 2 decimal places.',
          options: ['3.48', '3.49', '3.5', '3.483'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The third decimal is 2, which is less than 5, so 3.4826 rounds to 3.48.',
        },
        {
          q: 'Round 8472 to the nearest hundred.',
          options: ['8500', '8400', '8000', '8470'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The tens digit is 7, so round the hundreds digit up: 8500.',
        },
      ],
    },
    {
      title: 'Ordering Numbers',
      level: 'Level 1-3',
      notes: [
        'Convert everything to the same form (usually decimals) before comparing.',
        'Compare place value from left to right, not by the number of digits.',
        'Negative numbers get smaller as they move further from zero.',
      ],
      mcqs: [
        {
          q: 'Which is the smallest: 0.4, 0.09, 0.19, 0.5?',
          options: ['0.09', '0.19', '0.4', '0.5'],
          answer: 0,
          difficulty: 'easy',
          explanation: '0.09 has 0 tenths and fewer hundredths than 0.19, so it is the smallest.',
        },
        {
          q: 'Write 3/5, 0.55 and 62% in ascending order.',
          options: ['0.55, 3/5, 62%', '3/5, 0.55, 62%', '62%, 3/5, 0.55', '0.55, 62%, 3/5'],
          answer: 0,
          difficulty: 'medium',
          explanation: '3/5 = 0.6 and 62% = 0.62, so the order is 0.55, 0.6, 0.62.',
        },
      ],
    },
    {
      title: 'Fractions and Recurring Decimals',
      level: 'Level 6-7',
      notes: [
        'Let x equal the recurring decimal, then multiply by 10 or 100 to shift one repeating block.',
        'Subtract the two expressions so the repeating part cancels, then solve for x.',
        'One repeating digit needs \u00d710; two repeating digits need \u00d7100.',
      ],
      mcqs: [
        {
          q: 'Write 0.7272\u2026 as a fraction in its simplest form.',
          options: ['8/11', '72/100', '7/99', '36/50'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'x = 0.7272\u2026 and 100x = 72.72\u2026, so 99x = 72 and x = 72/99 = 8/11.',
        },
        {
          q: 'Write 0.444\u2026 as a fraction in its simplest form.',
          options: ['4/9', '44/100', '4/10', '2/5'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'x = 0.444\u2026 and 10x = 4.444\u2026, so 9x = 4 and x = 4/9.',
        },
      ],
    },
    {
      title: 'Time',
      level: 'Level 1-3',
      notes: [
        'Time is in base 60, so 75 minutes is 1 hour 15 minutes, not 1.75 hours.',
        'For the 24-hour clock, add 12 to pm times (except 12pm itself).',
        'To find a duration, count on to the next hour and then add the remaining minutes.',
      ],
      mcqs: [
        {
          q: 'Work out 2 hours 45 minutes + 1 hour 40 minutes.',
          options: ['4 hours 25 minutes', '3 hours 85 minutes', '4 hours 15 minutes', '5 hours 25 minutes'],
          answer: 0,
          difficulty: 'easy',
          explanation: '45 + 40 = 85 minutes = 1 hour 25 minutes, plus 2 + 1 hours, giving 4 hours 25 minutes.',
        },
        {
          q: 'Write 3:30 pm using the 24-hour clock.',
          options: ['15:30', '03:30', '13:30', '17:30'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'For pm times add 12, but not at noon: 3:30 pm is 15:30.',
        },
      ],
    },
    {
      title: 'Estimating',
      level: 'Level 4-5',
      notes: [
        'Round each number to 1 significant figure, then calculate mentally.',
        'Estimation is used to check a calculator answer is the right size.',
        'For division, round to numbers that divide easily, e.g. 19.7 \u00f7 4.9 \u2248 20 \u00f7 5 = 4.',
      ],
      mcqs: [
        {
          q: 'Estimate 19.7 \u00d7 4.2 by rounding to 1 significant figure.',
          options: ['80', '800', '60', '100'],
          answer: 0,
          difficulty: 'easy',
          explanation: '19.7 \u2248 20 and 4.2 \u2248 4, so the estimate is 20 \u00d7 4 = 80.',
        },
        {
          q: 'Estimate 38.6 \u00f7 4.8.',
          options: ['8', '6', '10', '12'],
          answer: 0,
          difficulty: 'medium',
          explanation: '38.6 \u2248 40 and 4.8 \u2248 5, so the estimate is 40 \u00f7 5 = 8.',
        },
      ],
    },
    {
      title: 'Estimating Square Roots',
      level: 'Level 6-7',
      notes: [
        'Find the two consecutive square numbers either side of the number.',
        'The root lies between the roots of those squares, closer to the larger if the number is nearer it.',
        'For a cube root, use consecutive cube numbers instead.',
      ],
      mcqs: [
        {
          q: 'Between which two whole numbers does \u221a40 lie?',
          options: ['6 and 7', '5 and 6', '7 and 8', '20 and 21'],
          answer: 0,
          difficulty: 'medium',
          explanation: '36 < 40 < 49, so 6 < \u221a40 < 7 (about 6.3).',
        },
        {
          q: 'Estimate \u221a90 to 1 decimal place.',
          options: ['9.5', '9.0', '8.9', '10.0'],
          answer: 0,
          difficulty: 'medium',
          explanation: '9.4\u00b2 = 88.36 and 9.5\u00b2 = 90.25, so \u221a90 \u2248 9.5.',
        },
      ],
    },
    {
      title: 'Error Intervals',
      level: 'Level 4-5',
      notes: [
        'Half the rounding unit gives the error on each side of the rounded value.',
        'Use the form lower bound \u2264 x < upper bound, with a strict upper limit.',
        'For 350 rounded to the nearest 10, the interval is 345 \u2264 x < 355.',
      ],
      mcqs: [
        {
          q: 'A mass is 350 g to the nearest 10 g. What is the correct error interval?',
          options: ['345 \u2264 x < 355', '349.5 \u2264 x < 350.5', '300 \u2264 x < 400', '340 \u2264 x < 360'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The rounding unit is 10 g, so half is 5 g either side: 345 \u2264 x < 355.',
        },
        {
          q: 'A length is 8.4 cm to 1 decimal place. What is the lower bound?',
          options: ['8.35', '8.3', '8.39', '8.4'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The unit is 0.1 cm and half of it is 0.05 cm, so the lower bound is 8.4 \u2212 0.05 = 8.35.',
        },
      ],
    },
    {
      title: 'Upper and Lower Bounds',
      level: 'Level 6-7',
      notes: [
        'For a sum use the upper bounds; for a difference use the upper minus the lower.',
        'For a product or quotient, always pair an upper with a lower to get the extreme value.',
        'Bounds of a calculation are wider than the bounds of each measurement.',
      ],
      mcqs: [
        {
          q: 'A length is 9 cm correct to the nearest centimetre. What is the lower bound?',
          options: ['8.5 cm', '8 cm', '8.9 cm', '9.5 cm'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Correct to the nearest cm means \u00b10.5 cm, so the lower bound is 9 \u2212 0.5 = 8.5 cm.',
        },
        {
          q: 'A rectangle is 5 cm by 8 cm, each measured to the nearest centimetre. What is the upper bound of its area?',
          options: ['46.75 cm\u00b2', '40 cm\u00b2', '45 cm\u00b2', '48 cm\u00b2'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'The upper bounds are 5.5 cm and 8.5 cm, so the maximum area is 5.5 \u00d7 8.5 = 46.75 cm\u00b2.'
        },
      ],
    },
    {
      title: 'Standard Form',
      level: 'Level 4-5',
      notes: [
        'Standard form is a \u00d7 10\u207f where 1 \u2264 a < 10 and n is an integer.',
        'A positive index means a large number; a negative index means a small number.',
        'To multiply, multiply the a-values and add the indices; to divide, divide and subtract.',
      ],
      mcqs: [
        {
          q: 'Write 520 million in standard form.',
          options: ['5.2 \u00d7 10\u2078', '52 \u00d7 10\u2077', '5.2 \u00d7 10\u2076', '520 \u00d7 10\u2076'],
          answer: 0,
          difficulty: 'easy',
          explanation: '520,000,000 = 5.2 \u00d7 10\u2078 because the decimal point moves 8 places left.',
        },
        {
          q: 'Write 0.0038 in standard form.',
          options: ['3.8 \u00d7 10\u207b\u00b3', '38 \u00d7 10\u207b\u2074', '3.8 \u00d7 10\u00b3', '3.8 \u00d7 10\u207b\u2074'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Move the point 3 places right to get 3.8, so the index is \u22123.',
        },
      ],
    },
    {
      title: 'Calculating Tips',
      level: 'Level 1-3',
      notes: [
        'A 10% tip is the bill divided by 10; halve it for 5%.',
        'Build other percentages from 10% and 5%, e.g. 15% = 10% + 5%.',
        'Add the tip to the bill, then round to the nearest penny only at the end.',
      ],
      mcqs: [
        {
          q: 'A meal costs \u00a360. Work out a 15% tip.',
          options: ['\u00a39', '\u00a36', '\u00a312', '\u00a315'],
          answer: 0,
          difficulty: 'easy',
          explanation: '10% is \u00a36 and 5% is \u00a33, so 15% is \u00a39.',
        },
        {
          q: 'A bill is \u00a348 before a 10% tip. What is the total paid?',
          options: ['\u00a352.80', '\u00a358', '\u00a350.80', '\u00a353.80'],
          answer: 0,
          difficulty: 'easy',
          explanation: '10% of \u00a348 is \u00a34.80, so the total is 48 + 4.80 = \u00a352.80.',
        },
      ],
    },
  ],
};