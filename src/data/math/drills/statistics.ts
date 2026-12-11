import { mk, num, pick, ri, type Draft, type Rng } from './helpers';

export function statistics(r: Rng, mode: string): Draft {
  if (mode === 'averages') {
    const four: number[] = [];
    while (new Set(four).size < 4) four.push(ri(r, 2, 20));
    const total = four.reduce((a, b) => a + b, 0);
    return num(
      `Find the mean of ${four.join(', ')}.`,
      Math.round((total / 4) * 100) / 100,
      [total, Math.round((total / 4 + 1) * 100) / 100, Math.max(...four) - Math.min(...four)],
      `Total = ${total}, so mean = ${total} \u00f7 4 = ${(total / 4).toFixed(2)}.`,
      2
    );
  }
  if (mode === 'median') {
    const sorted = [ri(r, 1, 5), ri(r, 6, 10), ri(r, 11, 15), ri(r, 16, 20), ri(r, 21, 25)];
    return num(
      `Find the median of ${sorted.join(', ')}.`,
      sorted[2],
      [sorted[1], sorted[3], Math.round(sorted.reduce((a, b) => a + b, 0) / 5)],
      `The middle value of the ordered list is ${sorted[2]}.`
    );
  }
  if (mode === 'meanMissing') {
    const n = pick(r, [4, 5]);
    const mean = ri(r, 8, 16);
    const known: number[] = [];
    for (let i = 0; i < n - 1; i += 1) known.push(ri(r, 4, 18));
    const sum = known.reduce((a, b) => a + b, 0);
    const total = mean * n;
    return num(
      `${n} numbers have a mean of ${mean}. ${n - 1} of them are ${known.join(', ')}. Find the remaining number.`,
      total - sum,
      [total - sum + 1, mean, total],
      `Total = ${n} \u00d7 ${mean} = ${total}, so the remaining number is ${total} \u2212 ${sum} = ${total - sum}.`
    );
  }
  if (mode === 'freqTable') {
    const values = [1, 2, 3, 4];
    const freqs = values.map(() => ri(r, 2, 7));
    const total = freqs.reduce((a, b) => a + b, 0);
    const sum = values.reduce((acc, v, i) => acc + v * freqs[i], 0);
    return num(
      `Values ${values.join(', ')} occur with frequencies ${freqs.join(', ')}. What is the mean?`,
      Math.round((sum / total) * 100) / 100,
      [sum, total, Math.round((sum / total + 1) * 100) / 100],
      `Total value \u00d7 frequency = ${sum}, total frequency = ${total}, so mean = ${(sum / total).toFixed(2)}.`,
      2
    );
  }
  if (mode === 'groupedMidpoint') {
    const lo = pick(r, [10, 20, 30]);
    const width = pick(r, [10, 20]);
    return num(
      `What is the midpoint of the class ${lo} < x \u2264 ${lo + width}?`,
      lo + width / 2,
      [lo, lo + width, width],
      `Midpoint = (${lo} + ${lo + width})/2 = ${lo + width / 2}.`
    );
  }
  if (mode === 'groupedReason') {
    return mk(
      'Why is the mean from grouped data an estimate?',
      'Midpoints stand in for all values in each class',
      ['The frequencies are guessed', 'The total is unknown', 'It is rounded to 1 decimal place'],
      'Using one midpoint per class loses individual values, so the result is approximate.'
    );
  }
  if (mode === 'quartile') {
    const lq = ri(r, 8, 16);
    const uq = lq + pick(r, [4, 6, 8, 10]);
    return num(
      `A box plot has lower quartile ${lq} and upper quartile ${uq}. What is the interquartile range?`,
      uq - lq,
      [lq + uq, uq, Math.round((uq - lq) / 2)],
      `IQR = ${uq} \u2212 ${lq} = ${uq - lq}.`
    );
  }
  if (mode === 'cumulative') {
    const n = pick(r, [20, 30, 40, 50]);
    return num(
      `For ${n} values, at what cumulative frequency is the median read?`,
      n / 2,
      [n, n / 4, (3 * n) / 4],
      `The median is at n/2 = ${n / 2}.`
    );
  }
  if (mode === 'freqDensity') {
    const freq = pick(r, [10, 15, 20, 24]);
    const width = pick(r, [2, 4, 5]);
    return num(
      `A class has frequency ${freq} and width ${width}. What is the frequency density?`,
      freq / width,
      [freq * width, freq, width / freq],
      `Frequency density = ${freq} \u00f7 ${width} = ${freq / width}.`,
      1
    );
  }
  if (mode === 'histogramArea') {
    return mk(
      'In a histogram, the area of each bar represents:',
      'Frequency',
      ['Frequency density', 'Class width', 'The mean'],
      'Frequency density \u00d7 class width = frequency, so area gives frequency.'
    );
  }
  if (mode === 'pieAngle') {
    const total = pick(r, [20, 40, 60, 80]);
    const freq = Math.round(total * pick(r, [0.1, 0.15, 0.25, 0.4]));
    return num(
      `A category has frequency ${freq} out of a total of ${total}. What angle represents it in a pie chart?`,
      Math.round((freq / total) * 360),
      [Math.round((total / freq) * 360), Math.round((freq / total) * 180), freq * 10],
      `(${freq}/${total}) \u00d7 360 = ${Math.round((freq / total) * 360)}\u00b0.`
    );
  }
  if (mode === 'frequencyPolygon') {
    return mk(
      'A frequency polygon is drawn by plotting frequencies at:',
      'Class midpoints',
      ['Upper class boundaries', 'Lower class boundaries', 'The highest value'],
      'Each frequency is plotted against the midpoint of its class.'
    );
  }
  if (mode === 'scatter') {
    return pick(r, [
      mk('As temperature rises, ice cream sales rise. This is:', 'Positive correlation', ['Negative correlation', 'No correlation', 'Zero correlation'], 'Both variables increase together.'),
      mk('A line of best fit should:', 'Pass through the centre of the points', ['Join the first and last point', 'Be horizontal', 'Pass through every point'], 'It balances the points either side, showing the trend.'),
    ]);
  }
  if (mode === 'dataTypes') {
    return pick(r, [
      mk('Which of these is continuous data?', 'Height of a plant', ['Number of pets', 'Shoe size', 'Number of goals'], 'Height can take any value in a range.'),
      mk('Qualitative data is:', 'Descriptive, non-numerical', ['Always numerical', 'Always continuous', 'Always discrete'], 'Qualitative data describes qualities, such as favourite colour.'),
    ]);
  }
  if (mode === 'sampling') {
    return pick(r, [
      mk('Which sample is most likely to be biased?', 'Asking gym members about exercise habits', ['Names drawn from a hat', 'Random numbers from a list', 'Every tenth name on a register'], 'Gym members are more likely to exercise.'),
      mk('A random sample means:', 'Everyone has an equal chance of being chosen', ['Choosing people nearby', 'Asking volunteers', 'Choosing the first ten people'], 'Random selection gives every member an equal chance.'),
    ]);
  }
  if (mode === 'capture') {
    const first = pick(r, [20, 30, 40]);
    const second = pick(r, [25, 30, 40]);
    const marked = pick(r, [5, 6, 8]);
    return num(
      `${first} animals are caught and marked. Later ${second} are caught and ${marked} are marked. Estimate the population.`,
      Math.round((first * second) / marked),
      [first + second, first * second, Math.round((first * second) / (marked + 2))],
      `(${first} \u00d7 ${second}) \u00f7 ${marked} = ${Math.round((first * second) / marked)}.`
    );
  }
  if (mode === 'stemLeaf') {
    const stem = ri(r, 2, 4);
    const leaf = ri(r, 1, 8);
    return num(
      `In a stem-and-leaf diagram with the key 2 | 5 = 25, what value does leaf ${leaf} on stem ${stem} represent?`,
      stem * 10 + leaf,
      [stem + leaf, stem * 10 + leaf * 10, stem * 100 + leaf],
      `Stem ${stem} with leaf ${leaf} gives ${stem * 10 + leaf}.`
    );
  }
  if (mode === 'pictogram') {
    const key = pick(r, [4, 5, 10]);
    const symbols = ri(r, 2, 5);
    return num(
      `A pictogram key shows one symbol = ${key} items. How many items do ${symbols} symbols represent?`,
      key * symbols,
      [key + symbols, key, key * (symbols + 1)],
      `${symbols} \u00d7 ${key} = ${key * symbols}.`
    );
  }
  const value = ri(r, 3, 9);
  const freq = ri(r, 2, 7);
  return num(
    `A bar chart bar of height ${freq} represents one category. Another category has frequency ${value}. What is its bar height?`,
    value,
    [freq, value + freq, value * freq],
    `Bar heights show the frequency, so the height is ${value}.`
  );
}