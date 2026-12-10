import type { MathSectionSeed } from './types';

export const mathSection7: MathSectionSeed = {
  section: 7,
  title: 'Probability',
  overview:
    'Listing outcomes, the product rule, tree diagrams, two-way tables, relative frequency, Venn diagrams and set notation.',
  objectives: [
    'List outcomes systematically and calculate simple probabilities.',
    'Use tree diagrams for independent and dependent events.',
    'Read and complete two-way tables and Venn diagrams.',
    'Use set notation and estimate probability from relative frequency.',
  ],
  examTip:
    'Probabilities must be between 0 and 1 and all outcomes must sum to 1. Add that check to every answer.',
  subtopics: [
    {
      title: 'Probability Basics and Listing Outcomes',
      level: 'Level 1-3',
      notes: [
        'Probability = favourable outcomes \u00f7 total equally likely outcomes.',
        'List a sample space systematically, e.g. a two-way grid for two dice.',
        'P(event) + P(not event) = 1.',
      ],
      mcqs: [
        {
          q: 'A fair six-sided die is rolled. What is the probability of an even number?',
          options: ['1/2', '1/3', '1/6', '2/3'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Three of six outcomes (2, 4, 6) are even, so P = 3/6 = 1/2.',
        },
        {
          q: 'The probability of rain is 0.35. What is the probability it does not rain?',
          options: ['0.65', '0.35', '0.5', '0.7'],
          answer: 0,
          difficulty: 'easy',
          explanation: '1 \u2212 0.35 = 0.65.',
        },
      ],
    },
    {
      title: 'Product Rule',
      level: 'Level 6-7',
      notes: [
        'For independent events, multiply the probabilities: P(A and B) = P(A) \u00d7 P(B).',
        'Independent means one outcome does not change the other.',
        'For "or" with mutually exclusive events, add the probabilities instead.',
      ],
      mcqs: [
        {
          q: 'A coin is flipped twice. What is the probability of two heads?',
          options: ['1/4', '1/2', '1/3', '3/4'],
          answer: 0,
          difficulty: 'medium',
          explanation: '\u00bd \u00d7 \u00bd = \u00bc.',
        },
        {
          q: 'Two independent events have probabilities 0.4 and 0.5. What is P(both)?',
          options: ['0.2', '0.9', '0.45', '0.1'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Multiply: 0.4 \u00d7 0.5 = 0.2.',
        },
      ],
    },
    {
      title: 'Frequency Trees',
      level: 'Level 4-5',
      notes: [
        'A frequency tree splits a total group into categories and counts each branch.',
        'The counts at each pair of branches must add to the total entering them.',
        'Fill in totals last so the arithmetic can be checked.',
      ],
      mcqs: [
        {
          q: 'A school has 80 students; 45 are girls. How many are boys?',
          options: ['35', '45', '125', '25'],
          answer: 0,
          difficulty: 'easy',
          explanation: '80 \u2212 45 = 35.',
        },
        {
          q: 'Frequency trees are used to:',
          options: ['Display counts of combined categories', 'Find the mean', 'Draw a curve', 'Calculate density'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'They show how a total splits into two or more categories at each stage.',
        },
      ],
    },
    {
      title: 'Probability and Tree Diagrams',
      level: 'Level 4-5',
      notes: [
        'Multiply along branches to find the probability of a combination.',
        'Add the probabilities of different branches that give the same outcome.',
        'The probabilities on each pair of branches must sum to 1.',
      ],
      mcqs: [
        {
          q: 'A bag has 5 red and 5 blue counters, replaced each time. What is P(red then blue)?',
          options: ['1/4', '1/2', '1/3', '2/3'],
          answer: 0,
          difficulty: 'medium',
          explanation: '\u00bd \u00d7 \u00bd = \u00bc.',
        },
        {
          q: 'On a tree diagram, probabilities of separate routes to the same result are:',
          options: ['Added', 'Multiplied', 'Subtracted', 'Ignored'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Each route is a separate combination, so add their probabilities.',
        },
      ],
    },
    {
      title: 'Probability and Tree Diagrams (Conditional Probability)',
      level: 'Level 8-9',
      notes: [
        'Without replacement, both the favourable count and the total decrease by one.',
        'The second-stage probabilities depend on what happened first.',
        'P(A then B) = P(A) \u00d7 P(B given A).',
      ],
      mcqs: [
        {
          q: 'A bag has 5 red, 3 blue and 2 green counters. Two are taken without replacement. Find P(both red).',
          options: ['2/9', '1/4', '1/5', '5/9'],
          answer: 0,
          difficulty: 'hard',
          explanation: '5/10 \u00d7 4/9 = 20/90 = 2/9.',
        },
        {
          q: 'A bag has 4 red and 6 blue counters. One red is removed. What is P(red on the second draw)?',
          options: ['1/3', '4/10', '2/5', '4/9'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Three red remain out of nine, so 3/9 = 1/3.',
        },
      ],
    },
    {
      title: 'Two-Way Tables',
      level: 'Level 4-5',
      notes: [
        'Rows and columns show two categories at once; the final row and column hold totals.',
        'Every row and column must add up to its total.',
        'Read the question carefully to see whether a total or a cell is needed.',
      ],
      mcqs: [
        {
          q: 'A two-way table shows 30 boys and 20 girls, with 12 boys walking to school. How many boys do not walk?',
          options: ['18', '30', '8', '12'],
          answer: 0,
          difficulty: 'easy',
          explanation: '30 \u2212 12 = 18.',
        },
        {
          q: 'What makes a two-way table reliable?',
          options: ['Row and column totals agree', 'It has many cells', 'It uses percentages', 'It is drawn by hand'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Consistent totals show the data has been entered correctly.',
        },
      ],
    },
    {
      title: 'Two-Way Tables (Conditional Probability)',
      level: 'Level 8-9',
      notes: [
        'A conditional probability restricts the total to one row or column.',
        'P(A given B) uses the total for B as the denominator.',
        'Make the restricted total explicit in your working.',
      ],
      mcqs: [
        {
          q: 'In a year group, 40 students study French, of whom 10 also study German. What is P(German given French)?',
          options: ['1/4', '10/30', '1/3', '10/50'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Restrict the total to the 40 French students: 10/40 = 1/4.',
        },
        {
          q: 'P(A given B) is calculated using which denominator?',
          options: ['The total number in B', 'The overall total', 'The number in A only', 'The number in both A and B'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Restricting to B means B\u2019s total is the denominator.',
        },
      ],
    },
    {
      title: 'Relative Frequency',
      level: 'Level 4-5',
      notes: [
        'Relative frequency = number of times an event occurred \u00f7 number of trials.',
        'More trials give a better estimate of the true probability.',
        'Relative frequency is experimental, not theoretical.',
      ],
      mcqs: [
        {
          q: 'A spinner lands on red 18 times in 60 spins. What is the relative frequency of red?',
          options: ['0.3', '0.18', '0.6', '3'],
          answer: 0,
          difficulty: 'easy',
          explanation: '18 \u00f7 60 = 0.3.',
        },
        {
          q: 'If relative frequency is 0.25 after 200 trials, how many times did the event occur?',
          options: ['50', '25', '75', '500'],
          answer: 0,
          difficulty: 'medium',
          explanation: '0.25 \u00d7 200 = 50.',
        },
      ],
    },
    {
      title: 'Venn Diagrams (Foundation)',
      level: 'Level 4-5',
      notes: [
        'Each region holds the number in exactly that combination of sets.',
        'The number outside the circles but inside the box is the "neither" group.',
        'Check that all the regions add to the total.',
      ],
      mcqs: [
        {
          q: 'In a Venn diagram, the overlapping region represents:',
          options: ['Items in both sets', 'Items in neither set', 'Items in only one set', 'The total'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The intersection shows members of both sets.',
        },
        {
          q: 'A class has 30 students: 18 like tea, 15 like coffee and 8 like both. How many like neither?',
          options: ['5', '8', '3', '10'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Tea or coffee = 18 + 15 \u2212 8 = 25, so 30 \u2212 25 = 5 like neither.',
        },
      ],
    },
    {
      title: 'Venn Diagrams (Higher)',
      level: 'Level 6-7',
      notes: [
        'Use the addition rule: n(A \u222a B) = n(A) + n(B) \u2212 n(A \u2229 B).',
        'Set up an equation when a region is unknown.',
        'Conditional probability from a Venn diagram uses one circle\u2019s total as the denominator.',
      ],
      mcqs: [
        {
          q: 'n(A) = 12, n(B) = 9 and n(A \u2229 B) = 4. Find n(A \u222a B).',
          options: ['17', '21', '25', '13'],
          answer: 0,
          difficulty: 'medium',
          explanation: '12 + 9 \u2212 4 = 17.',
        },
        {
          q: 'In a Venn diagram, 6 of the 20 students in A are also in B. What is P(B given A)?',
          options: ['0.3', '0.6', '0.2', '0.5'],
          answer: 0,
          difficulty: 'hard',
          explanation: 'Restricting to A, 6/20 = 0.3.',
        },
      ],
    },
    {
      title: 'Set Notation',
      level: 'Level 4-5',
      notes: [
        '\u222a means union (in either set) and \u2229 means intersection (in both).',
        'A\u2032 is the complement, everything not in A.',
        'The empty set is written \u2205 and the universal set \u03b5 (or \u03be).',
      ],
      mcqs: [
        {
          q: 'What does A \u2229 B mean?',
          options: ['Elements in both A and B', 'Elements in A or B', 'Elements not in A', 'All elements'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The intersection symbol \u2229 means "and", so both sets.',
        },
        {
          q: 'What does A\u2032 represent?',
          options: ['Everything not in A', 'Everything in A', 'Everything in both', 'Nothing'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The complement of A is everything outside A within the universal set.',
        },
      ],
    },
    {
      title: 'Set Notation for Inequalities',
      level: 'Level 6-7',
      notes: [
        'An inequality describes a set of values, e.g. {x : 1 < x \u2264 4}.',
        'The colon means "such that"; the curly brackets define the set.',
        'A strict inequality excludes the endpoint; \u2264 includes it.',
      ],
      mcqs: [
        {
          q: 'Which values are in the set {x : 1 < x \u2264 4} for integer x?',
          options: ['2, 3, 4', '1, 2, 3, 4', '2, 3', '1, 2, 3'],
          answer: 0,
          difficulty: 'medium',
          explanation: '1 is excluded by <, but 4 is included by \u2264.',
        },
        {
          q: 'The set {x : x > 5} means:',
          options: ['All values greater than 5', 'All values at least 5', 'All values less than 5', 'Only the value 5'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A strict "greater than" excludes 5 itself.',
        },
      ],
    },
  ],
};