import type { MathMcq } from '../types';

// Deterministic, on-topic practice questions for the Numbers strand.
// Every question is generated from the topic itself, so a Numbers subtopic quiz
// never pulls in algebra or geometry — and the same seed always produces the
// same rows, which keeps the Backend copy stable.

type Draft = { q: string; correct: string; wrong: string[]; ex: string };
type Rng = () => number;

function rng(seed: number): Rng {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const ri = (r: Rng, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const pick = <T,>(r: Rng, xs: T[]): T => xs[Math.floor(r() * xs.length)];
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const num = (n: number, dp = 0) => (dp ? n.toFixed(dp) : String(Math.round(n)));

function opts(correct: string, cands: string[]): { list: string[]; answer: number } {
  const list: string[] = [correct];
  cands.forEach((c) => {
    if (list.length < 4 && c && !list.includes(c)) list.push(c);
  });
  return { list, answer: 0 };
}

function numeric(correct: number, cands: number[], dp = 0) {
  const toS = (n: number) => num(n, dp);
  const list: number[] = [correct];
  cands.forEach((c) => {
    if (list.length < 4 && toS(c) !== toS(correct) && !list.some((x) => toS(x) === toS(c))) list.push(c);
  });
  let step = 1;
  while (list.length < 4) {
    const cand = correct + (step % 2 === 1 ? step : -step) * (dp ? 0.1 : 1);
    if (!list.some((x) => toS(x) === toS(cand))) list.push(cand);
    step += 1;
  }
  return { correct: toS(correct), wrong: list.slice(1).map(toS) };
}

const isPrime = (n: number): boolean => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i += 1) if (n % i === 0) return false;
  return true;
};

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
const COMPOSITES = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58, 60];

function threeUnique(r: Rng, pool: number[]): number[] {
  const out: number[] = [];
  while (out.length < 3) {
    const v = pick(r, pool);
    if (!out.includes(v)) out.push(v);
  }
  return out;
}

// ── Number & place value facts ──────────────────────────────────────────────
function numberFacts(r: Rng, mode: string): Draft {
  if (mode === 'types') {
    const kind = pick(r, ['prime', 'square', 'cube']);
    if (kind === 'prime') {
      const p = pick(r, PRIMES);
      const wrong = threeUnique(r, COMPOSITES).map(String);
      return {
        q: 'Which of these is a prime number?',
        correct: String(p),
        wrong,
        ex: `${p} has exactly two factors, 1 and ${p}. Each of the other numbers has more than two factors.`,
      };
    }
    if (kind === 'square') {
      const n = ri(r, 4, 13);
      const sq = n * n;
      const wrong = [sq + 2, sq - 3, sq + 6].map(String);
      return {
        q: 'Which of these is a square number?',
        correct: String(sq),
        wrong,
        ex: `${n} \u00d7 ${n} = ${sq}, so ${sq} is a square number.`,
      };
    }
    const n = ri(r, 3, 7);
    const cube = n ** 3;
    return {
      q: 'Which of these is a cube number?',
      correct: String(cube),
      wrong: [cube + 4, cube - 5, cube + 9].map(String),
      ex: `${n} \u00d7 ${n} \u00d7 ${n} = ${cube}, so ${cube} is a cube number.`,
    };
  }

  if (mode === 'place') {
    let digits: string[] = [];
    while (new Set(digits).size !== 5) {
      digits = Array.from({ length: 5 }, () => String(ri(r, 1, 9)));
    }
    const index = ri(r, 0, 4);
    const digit = digits[index];
    const value = Number(digit) * 10 ** (4 - index);
    const words = ['ten-thousands', 'thousands', 'hundreds', 'tens', 'units'];
    return {
      q: `In ${Number(digits.join('')).toLocaleString('en-GB')}, what is the value of the digit ${digit}?`,
      correct: value.toLocaleString('en-GB'),
      wrong: [
        Number(digit).toLocaleString('en-GB'),
        (value * 10).toLocaleString('en-GB'),
        (value / 10).toLocaleString('en-GB'),
      ],
      ex: `The ${digit} sits in the ${words[index]} column, so it is worth ${Number(digit)} \u00d7 ${(10 ** (4 - index)).toLocaleString('en-GB')} = ${value.toLocaleString('en-GB')}.`,
    };
  }

  // ordering
  const pool = [0.09, 0.19, 0.4, 0.55, 0.62, 0.7, 0.08, 0.35, 0.5, 0.25, 0.66, 0.44];
  const four: number[] = [];
  while (four.length < 4) {
    const v = pick(r, pool);
    if (!four.includes(v)) four.push(v);
  }
  const smallest = Math.min(...four);
  return {
    q: `Which is the smallest of these numbers: ${four.map((v) => v.toFixed(2)).join(', ')}?`,
    correct: smallest.toFixed(2),
    wrong: four.filter((v) => v !== smallest).map((v) => v.toFixed(2)),
    ex: `${four.map((v) => v.toFixed(2)).join(', ')} written in order starts at ${smallest.toFixed(2)}. Compare the tenths column first, then the hundredths.`,
  };
}

// ── Arithmetic ──────────────────────────────────────────────────────────────
function arithmetic(r: Rng, mode: string): Draft {
  if (mode === 'addsub') {
    const a = ri(r, 2400, 8900);
    const b = ri(r, 320, 1900);
    return {
      q: `Work out ${a.toLocaleString('en-GB')} + ${b.toLocaleString('en-GB')}.`,
      ...numeric(a + b, [a + b + 10, a + b - 100, a - b]),
      ex: `Line the digits up by place value and add column by column with carrying: ${a.toLocaleString('en-GB')} + ${b.toLocaleString('en-GB')} = ${(a + b).toLocaleString('en-GB')}.`,
    };
  }

  if (mode === 'bidmas') {
    const a = ri(r, 4, 15);
    const b = ri(r, 2, 7);
    const c = ri(r, 2, 6);
    switch (ri(r, 0, 2)) {
      case 0: {
        const ans = a + b * c;
        return {
          q: `Work out ${a} + ${b} \u00d7 ${c}.`,
          ...numeric(ans, [a * b + c, (a + b) * c, ans + c]),
          ex: `Multiplication comes before addition: ${b} \u00d7 ${c} = ${b * c}, then ${a} + ${b * c} = ${ans}.`,
        };
      }
      case 1: {
        const ans = (a + b) * c;
        return {
          q: `Work out (${a} + ${b}) \u00d7 ${c}.`,
          ...numeric(ans, [a + b * c, a * c + b, ans + c]),
          ex: `Brackets first: ${a} + ${b} = ${a + b}, then ${a + b} \u00d7 ${c} = ${ans}.`,
        };
      }
      default: {
        const ans = a * c - b * b;
        return {
          q: `Work out ${a} \u00d7 ${c} \u2212 ${b}\u00b2.`,
          ...numeric(ans, [a * c - b, (a - b) * c, ans + b]),
          ex: `Indices first: ${b}\u00b2 = ${b * b}. Then ${a} \u00d7 ${c} = ${a * c}, and ${a * c} \u2212 ${b * b} = ${ans}.`,
        };
      }
    }
  }

  if (mode === 'dec') {
    const a = ri(r, 12, 89) / 10;
    const b = ri(r, 12, 89) / 10;
    const op = pick(r, ['+', '\u2212']);
    const big = Math.max(a, b);
    const small = Math.min(a, b);
    const ans = op === '+' ? a + b : big - small;
    return {
      q: `Work out ${num(a, 1)} ${op} ${num(b, 1)}.`,
      ...numeric(ans, [ans + 0.1, ans - 0.2, op === '+' ? big - small : a + b], 1),
      ex: `Keep the decimal points in line, then add or subtract the digits in each column: ${num(a, 1)} ${op} ${num(b, 1)} = ${num(ans, 1)}.`,
    };
  }

  if (mode === 'muldiv') {
    const a = ri(r, 2, 9) / 10;
    const b = ri(r, 2, 9) / 10;
    const ans = Math.round(a * b * 100) / 100;
    return {
      q: `Work out ${num(a, 1)} \u00d7 ${num(b, 1)}.`,
      ...numeric(ans, [ans * 10, ans / 10, ans + 0.01], 2),
      ex: `Multiply without the points: ${num(a * 10)} \u00d7 ${num(b * 10)} = ${num(Math.round(a * b * 100))}. There are two decimal places in total, so the answer is ${num(ans, 2)}.`,
    };
  }

  if (mode === 'div') {
    const divisor = ri(r, 3, 12);
    const quotient = ri(r, 20, 96);
    const dividend = divisor * quotient;
    return {
      q: `Work out ${dividend} \u00f7 ${divisor}.`,
      ...numeric(quotient, [quotient + 1, quotient - 2, quotient * 2]),
      ex: `${divisor} \u00d7 ${quotient} = ${dividend}, so ${dividend} \u00f7 ${divisor} = ${quotient}.`,
    };
  }

  if (mode === 'mult') {
    const a = ri(r, 21, 98);
    const b = ri(r, 11, 49);
    return {
      q: `Work out ${a} \u00d7 ${b}.`,
      ...numeric(a * b, [a * b + 10, a * b - 100, a * (b + 1)]),
      ex: `Split the second number: ${a} \u00d7 ${b} = ${a} \u00d7 ${b - (b % 10)} + ${a} \u00d7 ${b % 10} = ${a * (b - (b % 10))} + ${a * (b % 10)} = ${a * b}.`,
    };
  }

  if (mode === 'time') {
    const h1 = ri(r, 1, 4);
    const m1 = pick(r, [15, 20, 25, 45, 50]);
    const h2 = ri(r, 1, 2);
    const m2 = pick(r, [25, 35, 40, 45]);
    const total = h1 * 60 + m1 + h2 * 60 + m2;
    const th = Math.floor(total / 60);
    const tm = total % 60;
    const toText = (h: number, m: number) => `${h} hour${h === 1 ? '' : 's'} ${m} minutes`;
    return {
      q: `Work out ${toText(h1, m1)} + ${toText(h2, m2)}.`,
      correct: toText(th, tm),
      wrong: [`${h1 + h2} hours ${m1 + m2} minutes`, toText(th + 1, tm), toText(th, (tm + 15) % 60)],
      ex: `Add the minutes first: ${m1} + ${m2} = ${m1 + m2} minutes = ${Math.floor((m1 + m2) / 60)} hour ${(m1 + m2) % 60} minutes. Then add the hours: ${th} hours ${tm} minutes.`,
    };
  }

  // tips
  const bill = ri(r, 4, 24) * 5;
  const pct = pick(r, [10, 15, 20]);
  const tip = (bill * pct) / 100;
  return {
    q: `A meal costs \u00a3${bill}. Work out a ${pct}% tip.`,
    correct: `\u00a3${num(tip, 2).replace(/\.00$/, '')}`,
    wrong: [`\u00a3${num((bill * (pct + 5)) / 100, 2).replace(/\.00$/, '')}`, `\u00a3${num(bill / 10, 2).replace(/\.00$/, '')}`, `\u00a3${num((bill * 25) / 100, 2).replace(/\.00$/, '')}`],
    ex: `10% of \u00a3${bill} is \u00a3${num(bill / 10, 2).replace(/\.00$/, '')}. Build ${pct}% from that: ${pct === 10 ? 'it is exactly 10%.' : pct === 15 ? '10% + half of it = 5%, so the tip is \u00a3' + num(tip, 2).replace(/\.00$/, '') + '.' : 'double the 10% value, so the tip is \u00a3' + num(tip, 2).replace(/\.00$/, '') + '.'}`,
  };
}

// ── Fractions ───────────────────────────────────────────────────────────────
const RECURRING: [string, string, string][] = [
  ['0.333\u2026', '1/3', 'One digit repeats, so 9x = 3 and x = 3/9 = 1/3.'],
  ['0.666\u2026', '2/3', 'One digit repeats, so 9x = 6 and x = 6/9 = 2/3.'],
  ['0.111\u2026', '1/9', 'One digit repeats, so 9x = 1 and x = 1/9.'],
  ['0.444\u2026', '4/9', 'One digit repeats, so 9x = 4 and x = 4/9.'],
  ['0.777\u2026', '7/9', 'One digit repeats, so 9x = 7 and x = 7/9.'],
  ['0.7272\u2026', '8/11', '100x \u2212 x = 99x = 72, so x = 72/99 = 8/11.'],
  ['0.4545\u2026', '5/11', '100x \u2212 x = 99x = 45, so x = 45/99 = 5/11.'],
  ['0.3636\u2026', '4/11', '100x \u2212 x = 99x = 36, so x = 36/99 = 4/11.'],
  ['0.1666\u2026', '1/6', '10x = 1.666\u2026 and 100x = 16.666\u2026, so 90x = 15 and x = 1/6.'],
  ['0.8333\u2026', '5/6', '10x = 8.333\u2026 and 100x = 83.333\u2026, so 90x = 75 and x = 5/6.'],
  ['0.8333\u2026', '5/6', 'The repeating part gives 90x = 75, so x = 75/90 = 5/6.'],
  ['0.2727\u2026', '3/11', '100x \u2212 x = 99x = 27, so x = 27/99 = 3/11.'],
  ['0.8181\u2026', '9/11', '100x \u2212 x = 99x = 81, so x = 81/99 = 9/11.'],
];

function fractions(r: Rng, mode: string): Draft {
  if (mode === 'ops') {
    const b = pick(r, [3, 4, 5, 8]);
    const d = pick(r, [2, 3, 4, 6]);
    const a = ri(r, 1, b - 1);
    const c = ri(r, 1, d - 1);
    const op = pick(r, ['+', '\u2212', '\u00d7']);
    const lcm = (b * d) / gcd(b, d);
    const left = (a * lcm) / b;
    const right = (c * lcm) / d;
    if (op === '\u00d7') {
      const n = a * c;
      const den = b * d;
      const g = gcd(n, den);
      return {
        q: `Work out ${a}/${b} \u00d7 ${c}/${d}. Give your answer in its simplest form.`,
        correct: `${n / g}/${den / g}`,
        wrong: [`${n}/${den}`, `${a + c}/${b + d}`, `${n + 1}/${den}`],
        ex: `Multiply numerators and denominators: ${a} \u00d7 ${c} = ${n} and ${b} \u00d7 ${d} = ${den}. Dividing both by ${g} gives ${n / g}/${den / g}.`,
      };
    }
    const top = op === '+' ? left + right : left - right;
    const abs = Math.abs(top);
    const g = gcd(abs, lcm) || 1;
    const sign = top < 0 ? '\u2212' : '';
    return {
      q: `Work out ${a}/${b} ${op} ${c}/${d}. Give your answer in its simplest form.`,
      correct: `${sign}${abs / g}/${lcm / g}`,
      wrong: [`${sign}${abs}/${lcm}`, `${a + c}/${b + d}`, `${a}/${b + d}`],
      ex: `Use the common denominator ${lcm}: ${left}/${lcm} ${op} ${right}/${lcm} = ${top}/${lcm} = ${sign}${abs / g}/${lcm / g}.`,
    };
  }

  if (mode === 'fdp') {
    const kind = ri(r, 0, 2);
    if (kind === 0) {
      const b = pick(r, [8, 5, 4, 20, 25]);
      const a = ri(r, 1, b - 1);
      const dec = a / b;
      return {
        q: `Write ${a}/${b} as a decimal.`,
        ...numeric(Math.round(dec * 1000) / 1000, [Math.round((a / b + 0.05) * 1000) / 1000, Math.round((a / b - 0.05) * 1000) / 1000, Math.round((a / b) * 100) / 1000], 3),
        ex: `Divide the numerator by the denominator: ${a} \u00f7 ${b} = ${dec.toFixed(3)}.`,
      };
    }
    if (kind === 1) {
      const pct = pick(r, [12, 15, 25, 35, 44, 60, 65, 75]);
      const dec = pct / 100;
      return {
        q: `Write ${pct}% as a decimal.`,
        ...numeric(dec, [dec * 10, dec / 10, dec + 0.01], 2),
        ex: `Percent means "out of 100", so ${pct}% = ${pct}/100 = ${dec.toFixed(2)}.`,
      };
    }
    const dec = pick(r, [0.35, 0.44, 0.6, 0.65, 0.72, 0.85]);
    const hundred = Math.round(dec * 100);
    const g = gcd(hundred, 100);
    return {
      q: `Write ${dec.toFixed(2)} as a fraction in its simplest form.`,
      correct: `${hundred / g}/${100 / g}`,
      wrong: [`${hundred}/100`, `${hundred / g}/${100 / g + 1}`, `${dec * 10}/10`],
      ex: `${dec.toFixed(2)} = ${hundred}/100. Dividing both parts by ${g} gives ${hundred / g}/${100 / g}.`,
    };
  }

  const [dec, frac, ex] = RECURRING[ri(r, 0, RECURRING.length - 1)];
  return {
    q: `Write ${dec} as a fraction in its simplest form.`,
    correct: frac,
    wrong: [frac.split('/')[0] + '/100', `${Number(frac.split('/')[0]) * 2}/9`, `${frac.split('/')[0]}/11`],
    ex,
  };
}

// ── Prime factors, LCM and HCF ──────────────────────────────────────────────
function factorise(n: number): number[] {
  const out: number[] = [];
  let rest = n;
  let f = 2;
  while (rest > 1) {
    while (rest % f === 0) {
      out.push(f);
      rest /= f;
    }
    f += 1;
  }
  return out;
}

const primeText = (parts: number[]): string => {
  const counts = new Map<number, number>();
  parts.forEach((p) => counts.set(p, (counts.get(p) ?? 0) + 1));
  return Array.from(counts.entries())
    .map(([p, e]) => (e === 1 ? `${p}` : `${p}^${e}`))
    .join(' \u00d7 ');
};

function factors(r: Rng, mode: string): Draft {
  if (mode === 'prime') {
    const n = pick(r, [36, 40, 48, 54, 60, 72, 84, 90, 96, 100, 108, 126, 144]);
    const parts = factorise(n);
    const correct = primeText(parts);
    return {
      q: `Write ${n} as a product of its prime factors.`,
      correct,
      wrong: [`${parts[0]} \u00d7 ${n / parts[0]}`, `${parts[0]}^${parts.length}`, primeText([...parts, 2])],
      ex: `Build a factor tree: ${n} splits into primes ${parts.join(', ')}, so ${n} = ${correct.replace(/\^(\d)/g, (m, d) => '\u00b7'.repeat(0) + '^' + d)}.`,
    };
  }
  const a = pick(r, [8, 9, 10, 12, 15, 18, 20, 24]);
  const b = pick(r, [12, 14, 16, 18, 21, 22, 24, 27]);
  const hcf = gcd(a, b);
  const lcm = (a * b) / hcf;
  if (mode === 'lcm') {
    return {
      q: `Find the lowest common multiple (LCM) of ${a} and ${b}.`,
      ...numeric(lcm, [a * b, hcf, lcm + a]),
      ex: `${a} = ${primeText(factorise(a))} and ${b} = ${primeText(factorise(b))}. The LCM takes the highest power of each prime, giving ${lcm}.`,
    };
  }
  return {
    q: `Find the highest common factor (HCF) of ${a} and ${b}.`,
    ...numeric(hcf, [lcm, hcf + 2, 1]),
    ex: `${a} = ${primeText(factorise(a))} and ${b} = ${primeText(factorise(b))}. The shared primes multiply to ${hcf}.`,
  };
}

// ── Rounding, estimating, bounds and standard form ──────────────────────────
function accuracy(r: Rng, mode: string): Draft {
  if (mode === 'round') {
    const whole = ri(r, 1, 9);
    const dec = ri(r, 0, 9999);
    const value = Number(`${whole}.${String(dec).padStart(4, '0')}`);
    const dp = pick(r, [1, 2, 3]);
    const rounded = Number(value.toFixed(dp));
    return {
      q: `Round ${value.toFixed(4)} to ${dp} decimal place${dp === 1 ? '' : 's'}.`,
      ...numeric(rounded, [Number((rounded + 0.01).toFixed(dp)), Number((rounded - 0.01).toFixed(dp)), Number(value.toFixed(4))], dp),
      ex: `Look at the digit after the ${dp === 1 ? 'first' : dp === 2 ? 'second' : 'third'} decimal place. If it is 5 or more you round up, otherwise keep the digit: ${rounded.toFixed(dp)}.`,
    };
  }

  if (mode === 'estimate') {
    const a = ri(r, 18, 49) + 0.6;
    const b = ri(r, 3, 6) + 0.2;
    const est = Math.round(a) * Math.round(b);
    return {
      q: `Estimate ${a.toFixed(1)} \u00d7 ${b.toFixed(1)} by rounding each number to 1 significant figure.`,
      ...numeric(est, [est * 10, est / 10, est + 20]),
      ex: `${a.toFixed(1)} \u2248 ${Math.round(a)} and ${b.toFixed(1)} \u2248 ${Math.round(b)}, so the estimate is ${Math.round(a)} \u00d7 ${Math.round(b)} = ${est}.`,
    };
  }

  if (mode === 'sqrt') {
    const low = ri(r, 3, 12);
    const n = low * low + ri(r, 1, 2 * low);
    return {
      q: `Between which two whole numbers does \u221a${n} lie?`,
      correct: `${low} and ${low + 1}`,
      wrong: [`${low + 1} and ${low + 2}`, `${low - 1} and ${low}`, `${low} and ${low + 2}`],
      ex: `${low}\u00b2 = ${low * low} and ${low + 1}\u00b2 = ${(low + 1) ** 2}. Since ${low * low} < ${n} < ${(low + 1) ** 2}, the root lies between ${low} and ${low + 1}.`,
    };
  }

  if (mode === 'error') {
    const unit = pick(r, [10, 5, 1]);
    const base = ri(r, 20, 90);
    const x = base - (base % unit);
    const half = unit / 2;
    return {
      q: `A value is ${x} correct to the nearest ${unit}. What is the correct error interval?`,
      correct: `${x - half} \u2264 x < ${x + half}`,
      wrong: [`${x - half} < x \u2264 ${x + half}`, `${x - unit} \u2264 x < ${x + unit}`, `${x - half} \u2264 x \u2264 ${x + half}`],
      ex: `The rounding unit is ${unit}, so half of it is ${half}. The true value is at least ${x - half} and strictly less than ${x + half}.`,
    };
  }

  if (mode === 'bounds') {
    const whole = ri(r, 3, 9);
    const unit = pick(r, [1, 2, 5]);
    const half = unit / 2;
    const askUpper = ri(r, 0, 1) === 1;
    return {
      q: `A length is ${whole} cm correct to the nearest ${unit} cm. What is the ${askUpper ? 'upper' : 'lower'} bound?`,
      correct: `${askUpper ? whole + half : whole - half} cm`,
      wrong: [`${askUpper ? whole - half : whole + half} cm`, `${whole} cm`, `${whole + unit} cm`],
      ex: `Round to the nearest ${unit} cm means \u00b1${half} cm. The ${askUpper ? 'upper' : 'lower'} bound is ${whole} ${askUpper ? '+' : '\u2212'} ${half} = ${askUpper ? whole + half : whole - half} cm.`,
    };
  }

  // standard form
  const toForm = ri(r, 0, 1) === 1;
  const power = ri(r, 3, 8);
  const mantissa = pick(r, [1.5, 2.4, 3.2, 4.5, 5.6, 7.2, 8.4]);
  if (toForm) {
    const value = mantissa * 10 ** power;
    return {
      q: `Write ${value.toLocaleString('en-GB')} in standard form.`,
      correct: `${mantissa} \u00d7 10^${power}`,
      wrong: [`${mantissa} \u00d7 10^${power - 1}`, `${mantissa * 10} \u00d7 10^${power}`, `${mantissa} \u00d7 10^${power + 1}`],
      ex: `Move the decimal point until the number is between 1 and 10: ${mantissa}, and count the ${power} places moved, giving ${mantissa} \u00d7 10^${power}.`,
    };
  }
  const small = mantissa / 10 ** power;
  return {
    q: `Write ${small} in standard form.`,
    correct: `${mantissa} \u00d7 10^\u2212${power}`,
    wrong: [`${mantissa} \u00d7 10^${power}`, `${mantissa * 10} \u00d7 10^\u2212${power}`, `${mantissa} \u00d7 10^\u2212${power + 1}`],
    ex: `Move the point ${power} places right to reach ${mantissa}, so the index is \u2212${power}: ${mantissa} \u00d7 10^\u2212${power}.`,
  };
}

type Spec = { fn: (r: Rng, mode: string) => Draft; mode: string };

const SPEC: Record<string, Spec> = {
  'Types of Numbers': { fn: numberFacts, mode: 'types' },
  'Place Value': { fn: numberFacts, mode: 'place' },
  'Addition and Subtraction': { fn: arithmetic, mode: 'addsub' },
  'BIDMAS / BODMAS': { fn: arithmetic, mode: 'bidmas' },
  'Adding and Subtracting Decimals': { fn: arithmetic, mode: 'dec' },
  'Multiplying and Dividing Decimals': { fn: arithmetic, mode: 'muldiv' },
  'Long Division': { fn: arithmetic, mode: 'div' },
  'Long Multiplication': { fn: arithmetic, mode: 'mult' },
  'Prime Factors, LCM and HCF': { fn: factors, mode: 'prime' },
  'Fractions: Four Operations': { fn: fractions, mode: 'ops' },
  'Fractions, Decimals and Percentages': { fn: fractions, mode: 'fdp' },
  'Rounding Numbers': { fn: accuracy, mode: 'round' },
  'Ordering Numbers': { fn: numberFacts, mode: 'ordering' },
  'Fractions and Recurring Decimals': { fn: fractions, mode: 'recurring' },
  Time: { fn: arithmetic, mode: 'time' },
  Estimating: { fn: accuracy, mode: 'estimate' },
  'Estimating Square Roots': { fn: accuracy, mode: 'sqrt' },
  'Error Intervals': { fn: accuracy, mode: 'error' },
  'Upper and Lower Bounds': { fn: accuracy, mode: 'bounds' },
  'Standard Form': { fn: accuracy, mode: 'sf' },
  'Calculating Tips': { fn: arithmetic, mode: 'tips' },
};

// Extra variants used so LCM/HCF both appear inside the factors subtopic.
const EXTRA_MODES: Record<string, string[]> = {
  'Prime Factors, LCM and HCF': ['prime', 'lcm', 'hcf'],
};

const LEVELS: Record<string, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

function difficultyFor(level: string): MathMcq['difficulty'] {
  if (level.includes('8-9') || level.includes('6-7')) return 'hard';
  if (level.includes('4-5')) return 'medium';
  return 'easy';
}

function hash(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(h) || 1;
}

export const DRILLS_PER_TOPIC = 13;

export function buildNumberDrills(title: string, level: string): MathMcq[] {
  const spec = SPEC[title];
  if (!spec) return [];
  const rand = rng(hash(title) + 17);
  const modes = EXTRA_MODES[title] ?? [spec.mode];
  const difficulty = difficultyFor(level);

  const drafts: Draft[] = [];
  const seen = new Set<string>();
  let guard = 0;
  while (drafts.length < DRILLS_PER_TOPIC && guard < 600) {
    guard += 1;
    const mode = modes[drafts.length % modes.length];
    const draft = spec.fn(rand, mode);
    if (seen.has(draft.q)) continue;
    seen.add(draft.q);
    drafts.push(draft);
  }

  return drafts.map((draft) => {
    const { list, answer } = opts(draft.correct, draft.wrong);
    const options = [...list];
    for (let i = options.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rand() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return {
      q: draft.q,
      options,
      answer: options.indexOf(draft.correct),
      difficulty,
      explanation: draft.ex,
    };
  });
}

export const NUMBER_TOPICS = Object.keys(SPEC);
export { LEVELS };