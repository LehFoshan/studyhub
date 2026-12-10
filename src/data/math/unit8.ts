import type { MathSectionSeed } from './types';

export const mathSection8: MathSectionSeed = {
  section: 8,
  title: 'Statistics',
  overview:
    'Data types and sampling, averages, frequency tables, box plots, cumulative frequency, histograms and the standard statistical charts.',
  objectives: [
    'Choose and calculate the right average for a data set.',
    'Estimate the mean from grouped data using midpoints.',
    'Read and construct box plots, cumulative frequency curves and histograms.',
    'Interpret scatter graphs and describe correlation.',
  ],
  examTip:
    'Show the totals you used. Mean, median and IQR marks are almost always awarded for the working line, not just the final number.',
  subtopics: [
    {
      title: 'Types of Data',
      level: 'Level 1-3',
      notes: [
        'Qualitative data is descriptive; quantitative data is numerical.',
        'Discrete data can only take particular values (number of people); continuous data can take any value in a range (height).',
        'Primary data is collected first-hand; secondary data already exists.',
      ],
      mcqs: [
        {
          q: 'Which of these is continuous data?',
          options: ['Height of a plant', 'Number of pets', 'Shoe size', 'Number of goals'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Height can take any value in a range, so it is continuous.',
        },
        {
          q: 'Qualitative data is:',
          options: ['Descriptive, non-numerical', 'Always numerical', 'Always continuous', 'Always discrete'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Qualitative data describes qualities, such as favourite colour.',
        },
      ],
    },
    {
      title: 'Mean, Median, Mode and Range',
      level: 'Level 4-5',
      notes: [
        'Mean = total \u00f7 number of values; median = the middle ordered value.',
        'Mode is the most frequent value; range = largest \u2212 smallest.',
        'For an even number of values the median is the mean of the two middle values.',
      ],
      mcqs: [
        {
          q: 'Find the median of 3, 7, 9, 12, 15.',
          options: ['9', '7', '12', '10'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The list is already ordered and the middle value is 9.',
        },
        {
          q: 'Four numbers have a mean of 12. Three are 10, 14 and 15. Find the fourth.',
          options: ['9', '11', '13', '15'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Total = 4 \u00d7 12 = 48, so the fourth is 48 \u2212 39 = 9.',
        },
      ],
    },
    {
      title: 'Data Sampling',
      level: 'Level 1-3',
      notes: [
        'A sample is a subset of the population used to draw conclusions.',
        'A random sample gives every member an equal chance of selection.',
        'A biased sample over-represents one group and distorts conclusions.',
      ],
      mcqs: [
        {
          q: 'Which sample is most likely to be biased?',
          options: ['Asking gym members about exercise habits', 'Names drawn from a hat', 'Random numbers from a list', 'Every tenth name on a register'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Gym members are more likely to exercise, so the sample over-represents them.',
        },
        {
          q: 'A random sample means:',
          options: ['Everyone has an equal chance of being chosen', 'Choosing people nearby', 'Asking volunteers', 'Choosing the first ten people'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Random selection gives every member an equal chance.',
        },
      ],
    },
    {
      title: 'Pictographs',
      level: 'Level 1-3',
      notes: [
        'Each symbol represents a fixed number, given in the key.',
        'Half a symbol represents half the key value.',
        'Always check the key before counting.',
      ],
      mcqs: [
        {
          q: 'A pictogram key shows one symbol = 4 books. How many books do 3 symbols represent?',
          options: ['12', '7', '3', '16'],
          answer: 0,
          difficulty: 'easy',
          explanation: '3 \u00d7 4 = 12 books.',
        },
        {
          q: 'A pictogram key shows one symbol = 10 people. What does half a symbol mean?',
          options: ['5 people', '10 people', '1 person', '20 people'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Half of 10 is 5.',
        },
      ],
    },
    {
      title: 'Capture-Recapture',
      level: 'Level 6-7',
      notes: [
        'Capture, mark and release a sample, then capture a second sample.',
        'Estimate population = (first sample \u00d7 second sample) \u00f7 number marked in the second.',
        'The method assumes the population mixes evenly and no marks are lost.',
      ],
      mcqs: [
        {
          q: '20 fish are caught and marked. Later 30 are caught and 6 are marked. Estimate the population.',
          options: ['100', '50', '60', '120'],
          answer: 0,
          difficulty: 'hard',
          explanation: '(20 \u00d7 30) \u00f7 6 = 600 \u00f7 6 = 100.',
        },
        {
          q: 'Capture-recapture assumes:',
          options: ['Marked and unmarked animals mix evenly', 'Animals stay in one place', 'Marks fall off', 'The population changes daily'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'If mixing is uneven the second marked proportion is not representative.',
        },
      ],
    },
    {
      title: 'Stem and Leaf',
      level: 'Level 1-3',
      notes: [
        'The stem holds the leading digit and the leaves hold the final digit.',
        'Include a key, e.g. 3 | 4 means 34.',
        'Leaves are written in order so the median is easy to find.',
      ],
      mcqs: [
        {
          q: 'In a stem-and-leaf diagram with the key 2 | 5 = 25, what does the leaf 7 after stem 3 represent?',
          options: ['37', '3.7', '73', '307'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Stem 3 with leaf 7 gives the value 37.',
        },
        {
          q: 'Why should leaves be written in ascending order?',
          options: ['So the median and range are easy to read', 'To make the diagram longer', 'To hide outliers', 'It is optional'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Ordering makes the median and shape of the data visible at a glance.',
        },
      ],
    },
    {
      title: 'Frequency Tables',
      level: 'Level 4-5',
      notes: [
        'Frequency means how often a value occurs.',
        'The mean is found by multiplying each value by its frequency, adding, then dividing by the total frequency.',
        'The mode is the value with the highest frequency.',
      ],
      mcqs: [
        {
          q: 'Values 1, 2, 3 occur 4, 3 and 2 times. What is the total of value \u00d7 frequency?',
          options: ['16', '9', '6', '12'],
          answer: 0,
          difficulty: 'medium',
          explanation: '1\u00d74 + 2\u00d73 + 3\u00d72 = 4 + 6 + 6 = 16.',
        },
        {
          q: 'In a frequency table, the mode is:',
          options: ['The value with the greatest frequency', 'The middle value', 'The largest value', 'The total frequency'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The mode is the most common value, so it has the highest frequency.',
        },
      ],
    },
    {
      title: 'Grouped Frequency Tables',
      level: 'Level 4-5',
      notes: [
        'Data is grouped into class intervals, so individual values are lost.',
        'The midpoint represents each class for calculations.',
        'You can only estimate the mean, median and range from grouped data.',
      ],
      mcqs: [
        {
          q: 'What is the midpoint of the class 10 < h \u2264 20?',
          options: ['15', '10', '20', '30'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The midpoint is (10 + 20)/2 = 15.',
        },
        {
          q: 'From grouped data you can only:',
          options: ['Estimate the mean', 'Find the exact mean', 'Know every value', 'Find the exact mode'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Individual values are combined into classes, so results are estimates.',
        },
      ],
    },
    {
      title: 'Estimating the Mean',
      level: 'Level 4-5',
      notes: [
        'Multiply each midpoint by its frequency to get the class total.',
        'Add the totals and divide by the total frequency.',
        'Say "estimated" in your answer to show you know grouped data is approximate.',
      ],
      mcqs: [
        {
          q: 'A group 0 < x \u2264 10 has frequency 5. What is the midpoint contribution?',
          options: ['25', '5', '50', '10'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Midpoint is 5, so 5 \u00d7 5 = 25.',
        },
        {
          q: 'Why is the mean from grouped data called an estimate?',
          options: ['Midpoints stand in for all the values in each class', 'The frequencies are guessed', 'The total is unknown', 'Because it is rounded to 1 decimal place'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Using one midpoint per class loses the detail of individual values.',
        },
      ],
    },
    {
      title: 'Box Plots',
      level: 'Level 6-7',
      notes: [
        'A box plot shows the lower quartile, median and upper quartile with whiskers to the extremes.',
        'The interquartile range (IQR) = upper quartile \u2212 lower quartile and measures the middle 50%.',
        'Compare distributions using the median for a typical value and the IQR for consistency.',
      ],
      mcqs: [
        {
          q: 'A data set has LQ = 12 and UQ = 20. What is the interquartile range?',
          options: ['8', '32', '16', '4'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'IQR = 20 \u2212 12 = 8.',
        },
        {
          q: 'The box on a box plot represents:',
          options: ['The middle 50% of the data', 'The whole data set', 'The outlier values', 'The mean'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The box runs from the lower to the upper quartile.',
        },
      ],
    },
    {
      title: 'Cumulative Frequency',
      level: 'Level 6-7',
      notes: [
        'Cumulative frequency is a running total of the frequencies.',
        'The median is at cumulative frequency n/2; quartiles are at n/4 and 3n/4.',
        'Plot cumulative frequency against the upper class boundary.',
      ],
      mcqs: [
        {
          q: 'Frequencies 4, 6, 10 have cumulative frequencies:',
          options: ['4, 10, 20', '4, 6, 10', '10, 16, 20', '4, 8, 12'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Running totals give 4, then 4 + 6 = 10, then 20.',
        },
        {
          q: 'For 40 values, the median is read at cumulative frequency:',
          options: ['20', '10', '30', '40'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The median is at n/2 = 20.',
        },
      ],
    },
    {
      title: 'Histograms',
      level: 'Level 6-7',
      notes: [
        'Histograms show continuous data with unequal class widths.',
        'Frequency density = frequency \u00f7 class width.',
        'Area is proportional to frequency, so never compare bar heights alone.',
      ],
      mcqs: [
        {
          q: 'A class has frequency 20 and width 5. What is the frequency density?',
          options: ['4', '100', '25', '0.25'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Frequency density = 20 \u00f7 5 = 4.',
        },
        {
          q: 'In a histogram, the area of a bar represents:',
          options: ['Frequency', 'Frequency density', 'Class width', 'The mean'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Frequency density \u00d7 class width = frequency, so the area is the frequency.',
        },
      ],
    },
    {
      title: 'Frequency Polygon',
      level: 'Level 4-5',
      notes: [
        'Plot the frequency at the midpoint of each class and join the points.',
        'Close the polygon by returning to zero at both ends.',
        'Useful for comparing two distributions on the same axes.',
      ],
      mcqs: [
        {
          q: 'A frequency polygon is drawn by plotting frequencies at:',
          options: ['Class midpoints', 'Upper class boundaries', 'Lower class boundaries', 'The highest value'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Each frequency is plotted against the midpoint of its class.',
        },
        {
          q: 'Points of a frequency polygon should be joined with:',
          options: ['Straight lines', 'Curves', 'No lines', 'Bars'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Adjacent plotted points are joined with straight segments.',
        },
      ],
    },
    {
      title: 'Bar Graphs',
      level: 'Level 1-3',
      notes: [
        'Bar charts compare frequencies across categories.',
        'Bars should be the same width with equal gaps between them.',
        'The frequency axis must start at zero.',
      ],
      mcqs: [
        {
          q: 'Bar charts are best for:',
          options: ['Comparing frequencies in categories', 'Showing parts of a whole', 'Showing change over time', 'Showing correlation'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Separate bars compare totals across discrete categories.',
        },
        {
          q: 'Why must the vertical axis start at zero on a bar chart?',
          options: ['Otherwise differences look exaggerated', 'To save space', 'To fit the labels', 'It does not matter'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A false origin distorts the apparent size of the differences.',
        },
      ],
    },
    {
      title: 'Scatter Graphs',
      level: 'Level 1-3',
      notes: [
        'Each point represents one pair of values.',
        'Positive correlation rises together; negative correlation falls as the other rises.',
        'A line of best fit passes through the middle of the points and is used to estimate values.',
      ],
      mcqs: [
        {
          q: 'As temperature rises, ice cream sales rise. What type of correlation is this?',
          options: ['Positive', 'Negative', 'None', 'Zero'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Both variables increase together, which is positive correlation.',
        },
        {
          q: 'A line of best fit should:',
          options: ['Pass through the centre of the points', 'Join the first and last point', 'Be horizontal', 'Pass through every point'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'It balances the points either side, showing the trend.',
        },
      ],
    },
    {
      title: 'Pie Charts',
      level: 'Level 4-5',
      notes: [
        'Each category\u2019s angle = frequency \u00f7 total \u00d7 360\u00b0.',
        'Check the angles sum to 360\u00b0.',
        'To find a frequency from an angle, multiply the angle by total \u00f7 360.',
      ],
      mcqs: [
        {
          q: 'A category has frequency 10 out of a total of 40. What angle represents it?',
          options: ['90\u00b0', '45\u00b0', '60\u00b0', '100\u00b0'],
          answer: 0,
          difficulty: 'medium',
          explanation: '(10/40) \u00d7 360 = 90\u00b0.',
        },
        {
          q: 'An angle of 120\u00b0 in a pie chart represents what fraction of the total?',
          options: ['1/3', '1/4', '1/2', '1/6'],
          answer: 0,
          difficulty: 'medium',
          explanation: '120/360 = 1/3.',
        },
      ],
    },
  ],
};