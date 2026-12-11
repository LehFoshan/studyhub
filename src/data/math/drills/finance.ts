import { gcd, mk, num, pick, ri, type Draft, type Rng } from './helpers';

export function ratioShare(r: Rng, mode: string): Draft {
  if (mode === 'simplify') {
    const g = ri(r, 2, 9);
    const a = g * ri(r, 2, 6);
    const b = g * ri(r, 2, 6);
    const d = gcd(a, b);
    return mk(
      `Simplify the ratio ${a} : ${b}.`,
      `${a / d} : ${b / d}`,
      [`${a} : ${b}`, `${b / d} : ${a / d}`, `${a / d + 1} : ${b / d}`],
      `Divide both parts by ${d}: ${a / d} : ${b / d}.`
    );
  }
  if (mode === 'share') {
    const a = ri(r, 2, 5);
    const b = ri(r, 3, 6);
    const c = ri(r, 2, 5);
    const unit = ri(r, 4, 15);
    const total = (a + b + c) * unit;
    return num(
      `Share \u00a3${total} in the ratio ${a} : ${b} : ${c}. What is the middle share?`,
      b * unit,
      [a * unit, c * unit, total / 3],
      `There are ${a + b + c} parts, so one part is \u00a3${unit} and the middle share is ${b * unit}.`
    );
  }
  if (mode === 'fromShare') {
    const a = ri(r, 2, 4);
    const b = ri(r, 3, 6);
    const unit = ri(r, 3, 9);
    return num(
      `The ratio of boys to girls is ${a} : ${b}. There are ${a * unit} boys. How many girls are there?`,
      b * unit,
      [a * unit, (a + b) * unit, b * unit + a],
      `One part is ${unit}, so girls = ${b} \u00d7 ${unit} = ${b * unit}.`
    );
  }
  if (mode === 'combine') {
    return mk(
      'If a : b = 2 : 3 and b : c = 4 : 5, what is a : c?',
      '8 : 15',
      ['2 : 5', '6 : 20', '4 : 5'],
      'Make b match: a : b = 8 : 12 and b : c = 12 : 15, so a : c = 8 : 15.'
    );
  }
  return mk(
    'To share an amount in a ratio, you first:',
    'Add the parts to find the total number of parts',
    ['Subtract the parts', 'Multiply the parts', 'Divide by 100'],
    'The total number of parts lets you find the value of one part.'
  );
}

export function proportion(r: Rng, mode: string): Draft {
  if (mode === 'unitary') {
    const n1 = pick(r, [3, 4, 5, 6]);
    const n2 = pick(r, [8, 10, 12]);
    const q1 = n1 * ri(r, 20, 60);
    return num(
      `A recipe for ${n1} people uses ${q1} g. How much is needed for ${n2} people?`,
      (q1 / n1) * n2,
      [q1 * 2, (q1 * n1) / n2, q1 + n2 * 10],
      `Each person needs ${q1 / n1} g, so ${n2} people need ${(q1 / n1) * n2} g.`
    );
  }
  if (mode === 'inverse') {
    const w1 = pick(r, [4, 6, 8]);
    const d1 = pick(r, [6, 9, 12]);
    const w2 = w1 + pick(r, [2, 3, 4]);
    return num(
      `It takes ${w1} workers ${d1} days to build a wall. How long would ${w2} workers take?`,
      (w1 * d1) / w2,
      [w1 * d1, d1 * 2, d1 - w2],
      `Total work is ${w1} \u00d7 ${d1} = ${w1 * d1} worker-days, so ${w2} workers take ${(w1 * d1) / w2} days.`
    );
  }
  if (mode === 'directK') {
    const k = ri(r, 2, 6);
    const x1 = ri(r, 2, 5);
    const x2 = x1 + ri(r, 2, 4);
    return num(
      `y is directly proportional to x\u00b2. y = ${k * x1 * x1} when x = ${x1}. Find y when x = ${x2}.`,
      k * x2 * x2,
      [k * x2, k * x2 * x2 + k, k * x1 * x2],
      `k = ${k * x1 * x1} \u00f7 ${x1 * x1} = ${k}, so y = ${k} \u00d7 ${x2}\u00b2 = ${k * x2 * x2}.`
    );
  }
  if (mode === 'inverseK') {
    const k = ri(r, 2, 6);
    const x1 = ri(r, 2, 5);
    const x2 = x1 * 2;
    return num(
      `y is inversely proportional to x. y = ${k} when x = ${x1}. Find y when x = ${x2}.`,
      k / 2,
      [k * 2, k, k / 4],
      `k = xy = ${k * x1}. When x = ${x2}, y = ${k * x1} \u00f7 ${x2} = ${k / 2}.`,
      1
    );
  }
  return mk(
    'In inverse proportion, as one quantity increases the other:',
    'decreases so their product stays constant',
    ['increases at the same rate', 'stays the same', 'increases by a square factor'],
    'Inverse proportion means xy = k, a constant.'
  );
}

export function percentage(r: Rng, mode: string): Draft {
  if (mode === 'basic') {
    const pct = pick(r, [10, 15, 20, 25, 35, 40]);
    const amount = ri(r, 4, 40) * 5;
    return num(
      `Work out ${pct}% of \u00a3${amount}.`,
      (pct / 100) * amount,
      [(pct / 10) * amount, amount / pct, amount - pct],
      `10% is \u00a3${amount / 10}, so ${pct}% of \u00a3${amount} is \u00a3${(pct / 100) * amount}.`
    );
  }
  if (mode === 'express') {
    const total = pick(r, [20, 25, 40, 50]);
    const scored = Math.round(total * pick(r, [0.6, 0.72, 0.75, 0.8, 0.88]));
    return num(
      `A student scores ${scored} out of ${total}. What percentage is this?`,
      Math.round((scored / total) * 1000) / 10,
      [Math.round((total / scored) * 1000) / 10, scored / total, scored + total],
      `${scored} \u00f7 ${total} \u00d7 100 = ${((scored / total) * 100).toFixed(1)}%.`,
      1
    );
  }
  if (mode === 'reverse') {
    const original = ri(r, 4, 20) * 10;
    const pct = pick(r, [10, 20, 25, 40]);
    const final = (original * (100 - pct)) / 100;
    return num(
      `After a ${pct}% reduction an item costs \u00a3${final}. What was the original price?`,
      original,
      [final + (final * pct) / 100, final, final * 1.2],
      `Original \u00d7 ${(100 - pct) / 100} = ${final}, so original = ${final} \u00f7 ${(100 - pct) / 100} = \u00a3${original}.`
    );
  }
  if (mode === 'compound') {
    const start = ri(r, 2, 12) * 500;
    const rate = pick(r, [4, 5, 6, 7]);
    const years = pick(r, [2, 3]);
    const end = start * (1 + rate / 100) ** years;
    return num(
      `\u00a3${start} grows by ${rate}% each year. What is its value after ${years} years, to the nearest pound?`,
      Math.round(end),
      [Math.round(start + (start * rate * years) / 100), Math.round(start * (1 + rate / 100)), Math.round(start * (1 + (rate * years) / 100))],
      `${start} \u00d7 ${(1 + rate / 100).toFixed(2)}^${years} \u2248 \u00a3${Math.round(end)}.`
    );
  }
  if (mode === 'money') {
    const rate = ri(r, 7, 12);
    const hours = ri(r, 6, 15);
    return num(
      `A worker earns \u00a3${rate}.50 per hour for ${hours} hours. What is the total pay?`,
      (rate + 0.5) * hours,
      [(rate + 0.5) * (hours + 1), rate * hours, (rate + 0.5) * hours + 5],
      `${rate}.50 \u00d7 ${hours} = \u00a3${((rate + 0.5) * hours).toFixed(2)}.`,
      2
    );
  }
  if (mode === 'bestbuy') {
    return mk(
      'Which is better value: 500 g for \u00a32.00 or 750 g for \u00a32.70?',
      '750 g for \u00a32.70',
      ['500 g for \u00a32.00', 'They are equal', 'Cannot tell'],
      'Cost per gram is 0.400p for the 500 g pack and 0.360p for the 750 g pack.'
    );
  }
  const amount = ri(r, 4, 20) * 10;
  const pct = pick(r, [10, 20, 25]);
  return num(
    `Increase \u00a3${amount} by ${pct}%.`,
    amount * (1 + pct / 100),
    [amount + pct, amount * (1 - pct / 100), amount * (pct / 100)],
    `${amount} \u00d7 ${1 + pct / 100} = ${amount * (1 + pct / 100)}.`
  );
}

export function measure(r: Rng, mode: string): Draft {
  if (mode === 'units') {
    const m = ri(r, 2, 9) + ri(r, 0, 9) / 10;
    return num(
      `Convert ${m} m into centimetres.`,
      m * 100,
      [m * 10, m * 1000, m / 100],
      '1 m = 100 cm, so multiply by 100.'
    );
  }
  if (mode === 'unitsArea') {
    const m = ri(r, 2, 8);
    return num(
      `How many cm\u00b2 are there in ${m} m\u00b2?`,
      m * 10000,
      [m * 100, m * 1000, m * 100000],
      `Area units square the length factor: ${m} \u00d7 100 \u00d7 100 = ${m * 10000} cm\u00b2.`
    );
  }
  if (mode === 'density') {
    const mass = ri(r, 4, 20) * 20;
    const vol = pick(r, [4, 5, 8, 10]);
    return num(
      `A block has mass ${mass} g and volume ${vol} cm\u00b3. What is its density?`,
      mass / vol,
      [mass * vol, vol / mass, mass / (vol + 2)],
      `Density = ${mass} \u00f7 ${vol} = ${mass / vol} g/cm\u00b3.`,
      1
    );
  }
  if (mode === 'mass') {
    const d = pick(r, [3, 4, 5, 6]);
    const v = ri(r, 4, 15);
    return num(
      `A metal of density ${d} g/cm\u00b3 has volume ${v} cm\u00b3. What is its mass?`,
      d * v,
      [d + v, v / d, d * v * 2],
      `Mass = density \u00d7 volume = ${d} \u00d7 ${v} = ${d * v} g.`
    );
  }
  if (mode === 'speed') {
    const dist = ri(r, 10, 90) * 2;
    const time = pick(r, [2, 2.5, 3, 4]);
    return num(
      `A car travels ${dist} km in ${time} hours. What is its average speed?`,
      dist / time,
      [dist * time, time / dist, dist / (time + 1)],
      `Speed = ${dist} \u00f7 ${time} = ${dist / time} km/h.`,
      1
    );
  }
  if (mode === 'pressure') {
    const f = ri(r, 5, 40) * 10;
    const a = pick(r, [0.5, 2, 4, 5]);
    return num(
      `A force of ${f} N acts on an area of ${a} m\u00b2. What is the pressure?`,
      f / a,
      [f * a, a / f, f / (a + 1)],
      `Pressure = ${f} \u00f7 ${a} = ${f / a} N/m\u00b2.`,
      1
    );
  }
  if (mode === 'force') {
    const p = ri(r, 20, 90);
    const a = pick(r, [2, 4, 5]);
    return num(
      `Pressure is ${p} N/m\u00b2 and the area is ${a} m\u00b2. What force is applied?`,
      p * a,
      [p / a, p + a, p * a + 10],
      `Force = pressure \u00d7 area = ${p} \u00d7 ${a} = ${p * a} N.`
    );
  }
  return mk(
    'A conversion graph through the origin shows the two quantities are:',
    'in direct proportion',
    ['inversely proportional', 'unrelated', 'changing rate'],
    'A straight line through the origin is the graph of direct proportion.'
  );
}