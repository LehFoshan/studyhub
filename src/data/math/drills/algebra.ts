import { gcd, mk, num, pick, ri, sgn, type Draft, type Rng } from './helpers';

export function algebraGeneric(r: Rng, mode: string): Draft {
  if (mode === 'simplify') {
    const a = ri(r, 2, 9);
    const b = ri(r, 2, 9);
    const c = ri(r, 1, Math.min(a, b));
    return mk(
      `Simplify ${a}x + ${b}x \u2212 ${c}x.`,
      `${a + b - c}x`,
      [`${a + b + c}x`, `${a + b - c}x\u00b2`, `${a - b + c}x`],
      `Combine the coefficients: ${a} + ${b} \u2212 ${c} = ${a + b - c}, so the answer is ${a + b - c}x.`
    );
  }
  if (mode === 'likeTerms2') {
    const a = ri(r, 3, 8);
    const b = ri(r, 2, 7);
    const c = ri(r, 1, a - 1);
    const d = ri(r, 1, 6);
    return mk(
      `Simplify ${a}x\u00b2 + ${b}x \u2212 ${c}x\u00b2 + ${d}x.`,
      `${a - c}x\u00b2 + ${b + d}x`,
      [`${a - c}x\u00b2 + ${b + d}`, `${a + c}x\u00b2 + ${b + d}x`, `${a - c}x\u2074 + ${b + d}x`],
      `x\u00b2 terms: ${a} \u2212 ${c} = ${a - c}. x terms: ${b} + ${d} = ${b + d}.`
    );
  }
  if (mode === 'expand1') {
    const a = ri(r, 2, 7);
    const b = ri(r, 2, 9);
    return mk(
      `Expand ${a}(x + ${b}).`,
      `${a}x + ${a * b}`,
      [`${a}x + ${b}`, `x + ${a * b}`, `${a}x + ${a + b}`],
      `Multiply both terms by ${a}: ${a}x and ${a} \u00d7 ${b} = ${a * b}.`
    );
  }
  if (mode === 'solve') {
    const a = ri(r, 2, 9);
    const x = ri(r, 2, 9);
    const b = ri(r, 1, 12);
    const c = a * x + b;
    return num(
      `Solve ${a}x + ${b} = ${c}.`,
      x,
      [x + 1, x - 1, c - b],
      `Subtract ${b} to get ${a}x = ${c - b}, then divide by ${a}: x = ${x}.`
    );
  }
  if (mode === 'substitute') {
    const x = ri(r, 2, 5);
    const y = ri(r, 2, 6);
    const a = ri(r, 2, 4);
    const b = ri(r, 2, 4);
    const val = a * x * x - b * y;
    return num(
      `Work out ${a}x\u00b2 \u2212 ${b}y when x = ${x} and y = ${y}.`,
      val,
      [a * x * 2 - b * y, val + b, a * x * x + b * y],
      `${a}(${x})\u00b2 \u2212 ${b}(${y}) = ${a} \u00d7 ${x * x} \u2212 ${b * y} = ${val}.`
    );
  }
  const a = ri(r, 3, 9);
  const b = ri(r, 2, 8);
  const g = gcd(a, b);
  return mk(
    `Factorise fully ${a}x\u00b2 + ${b}x.`,
    `${g}x(${a / g}x + ${b / g})`,
    [`${g}(${a}x\u00b2 + ${b}x)`, `${a}x(x + ${b})`, `x(${a}x + ${b})`],
    `The highest common factor is ${g}x, leaving ${a / g}x + ${b / g}.`
  );
}

export function algebraRules(r: Rng, mode: string): Draft {
  if (mode === 'power') {
    const n = ri(r, 2, 5);
    const k = ri(r, 3, 5);
    return num(
      `Work out ${n}^${k}.`,
      n ** k,
      [n * k, n ** (k - 1), n + k],
      `${n}^${k} means ${Array.from({ length: k }, () => n).join(' \u00d7 ')} = ${n ** k}.`
    );
  }
  if (mode === 'root') {
    const n = ri(r, 3, 12);
    const cube = ri(r, 0, 1) === 1;
    const val = cube ? n ** 3 : n * n;
    return num(
      `Work out the ${cube ? 'cube root' : 'square root'} of ${val}.`,
      n,
      [n + 1, Math.round(val / 2), cube ? val / 3 : val * 2],
      `${n}${cube ? ` \u00d7 ${n} \u00d7 ${n}` : ` \u00d7 ${n}`} = ${val}, so the root is ${n}.`
    );
  }
  if (mode === 'negative') {
    const n = ri(r, 2, 5);
    const k = ri(r, 1, 3);
    return mk(
      `Write ${n}^\u2212${k} as a fraction.`,
      `1/${n ** k}`,
      [`${n ** k}`, `\u2212${n ** k}`, `1/${n * k}`],
      `A negative index means reciprocal: ${n}^\u2212${k} = 1/${n}^${k} = 1/${n ** k}.`
    );
  }
  if (mode === 'multiply') {
    const n = ri(r, 2, 4);
    const a = ri(r, 2, 4);
    const b = ri(r, 2, 4);
    return num(
      `Work out ${n}^${a} \u00d7 ${n}^${b}.`,
      n ** (a + b),
      [n ** (a * b), n ** (b - a), n ** (a + b + 1)],
      `Multiplication adds the indices: ${n}^(${a} + ${b}) = ${n}^${a + b} = ${n ** (a + b)}.`
    );
  }
  const n = ri(r, 2, 5);
  return num(`Work out ${n}^0.`, 1, [0, n, n * n], 'Any non-zero number to the power 0 equals 1.');
}

function simplifySurd(n: number): string {
  let outside = 1;
  let inside = n;
  for (let k = 2; k * k <= inside; k += 1) {
    while (inside % (k * k) === 0) {
      inside /= k * k;
      outside *= k;
    }
  }
  if (inside === 1) return String(outside);
  return outside === 1 ? `\u221a${inside}` : `${outside}\u221a${inside}`;
}

export function surds(r: Rng, mode: string): Draft {
  if (mode === 'simplify') {
    const k = ri(r, 2, 6);
    const m = pick(r, [2, 3, 5, 6, 7, 10]);
    const n = k * k * m;
    return mk(
      `Simplify \u221a${n}.`,
      simplifySurd(n),
      [`${k}\u221a${m * 2}`, `${m}\u221a${k}`, `${k * k}\u221a${m}`],
      `\u221a${n} = \u221a(${k * k} \u00d7 ${m}) = ${simplifySurd(n)}.`
    );
  }
  if (mode === 'multiply') {
    const a = pick(r, [2, 3, 5, 6]);
    const b = pick(r, [2, 3, 5, 6]);
    const product = a * b;
    const root = Math.sqrt(product);
    const correct = Number.isInteger(root) ? String(root) : simplifySurd(product);
    return mk(
      `Work out \u221a${a} \u00d7 \u221a${b}.`,
      correct,
      [simplifySurd(a * b * 2), `${a}\u221a${b}`, `\u221a${a + b}`],
      `\u221a${a} \u00d7 \u221a${b} = \u221a${product} = ${correct}.`
    );
  }
  if (mode === 'add') {
    const m = pick(r, [2, 3, 5, 7]);
    const a = ri(r, 2, 6);
    const b = ri(r, 2, 6);
    return mk(
      `Simplify ${a}\u221a${m} + ${b}\u221a${m}.`,
      `${a + b}\u221a${m}`,
      [`${a + b}\u221a${m * 2}`, `${a * b}\u221a${m}`, `${a + b}\u221a${2 * m}`],
      `Like surds add like terms: ${a} + ${b} = ${a + b}, giving ${a + b}\u221a${m}.`
    );
  }
  if (mode === 'rationalise') {
    const n = pick(r, [2, 3, 5, 7, 10]);
    return mk(
      `Rationalise 1/\u221a${n}.`,
      `\u221a${n}/${n}`,
      [`\u221a${n}/${n * n}`, `${n}/\u221a${n}`, `1/${n}`],
      `Multiply top and bottom by \u221a${n}: \u221a${n}/${n}.`
    );
  }
  const a = pick(r, [2, 3, 5]);
  return num(`Work out (\u221a${a})\u00b2.`, a, [a * a, a * 2, 1], `(\u221a${a})\u00b2 = ${a}.`);
}

export function algebraicFractions(r: Rng, mode: string): Draft {
  if (mode === 'simplifyDiff') {
    const a = ri(r, 2, 7);
    return mk(
      `Simplify (x\u00b2 \u2212 ${a * a})/(x + ${a}).`,
      `x \u2212 ${a}`,
      [`x + ${a}`, `x\u00b2 \u2212 ${a}`, `${a} \u2212 x`],
      `x\u00b2 \u2212 ${a * a} = (x + ${a})(x \u2212 ${a}), so the bracket cancels to give x \u2212 ${a}.`
    );
  }
  if (mode === 'simplifyFactor') {
    const a = ri(r, 2, 5);
    const b = ri(r, 3, 8);
    return mk(
      `Simplify (x\u00b2 + ${a + b}x + ${a * b})/(x + ${a}).`,
      `x + ${b}`,
      [`x + ${a}`, `x \u2212 ${b}`, `${a} + ${b}`],
      `The numerator factorises to (x + ${a})(x + ${b}), so the bracket cancels to give x + ${b}.`
    );
  }
  if (mode === 'add') {
    const a = ri(r, 1, 5);
    return mk(
      `Write 1/x + 1/(x + ${a}) as a single fraction.`,
      `(2x + ${a})/(x(x + ${a}))`,
      [`${a}/(x(x + ${a}))`, `2/(2x + ${a})`, `(2x + ${a})/(x + ${a})`],
      `Common denominator x(x + ${a}): (x + ${a}) + x = 2x + ${a} over x(x + ${a}).`
    );
  }
  if (mode === 'multiply') {
    const a = ri(r, 2, 6);
    const b = ri(r, 2, 5);
    return mk(
      `Simplify (x/${a}) \u00d7 (${a * b}/x).`,
      `${b}`,
      [`${a * b}/x`, `x/${b}`, `${a * b}`],
      `Multiply numerators and denominators, then cancel x and ${a}: the answer is ${b}.`
    );
  }
  const a = ri(r, 2, 6);
  return mk(
    `Simplify (${a}x\u00b2)/(${a}x).`,
    'x',
    [`x\u00b2`, `${a}x`, `1/x`],
    `Cancel the common factor ${a}x, leaving x.`
  );
}

export function expand(r: Rng, mode: string): Draft {
  if (mode === 'single') {
    const a = ri(r, 2, 6);
    const b = ri(r, 2, 9);
    const c = ri(r, 2, 8);
    if (ri(r, 0, 3) === 0) {
      return mk(
        `Expand \u2212${a}(${b}x \u2212 ${c}).`,
        `\u2212${a * b}x + ${a * c}`,
        [`\u2212${a * b}x \u2212 ${a * c}`, `${a * b}x + ${a * c}`, `\u2212${a * b}x + ${c}`],
        `A negative times a negative gives a positive: \u2212${a} \u00d7 \u2212${c} = +${a * c}.`
      );
    }
    return mk(
      `Expand ${a}(${b}x + ${c}).`,
      `${a * b}x + ${a * c}`,
      [`${a * b}x + ${c}`, `${a + b}x + ${a * c}`, `${a * b}x + ${a + c}`],
      `Multiply both terms by ${a}: ${a} \u00d7 ${b}x = ${a * b}x and ${a} \u00d7 ${c} = ${a * c}.`
    );
  }
  if (mode === 'double') {
    const a = ri(r, 2, 4);
    const b = ri(r, 1, 6);
    const c = ri(r, 1, 5);
    const d = ri(r, 1, 6);
    const mid = a * d + b * c;
    return mk(
      `Expand and simplify (${a}x + ${b})(x + ${d}).`,
      `${a}x\u00b2 + ${mid}x + ${b * c}`,
      [`${a}x\u00b2 + ${b + d}x + ${b * c}`, `${a}x\u00b2 + ${mid}x + ${b + d}`, `${a}x\u00b2 + ${a * d - b * c}x + ${b * c}`],
      `${a}x\u00b2 + ${a * d}x + ${b}x + ${b * c} = ${a}x\u00b2 + ${mid}x + ${b * c}.`
    );
  }
  const a = ri(r, 1, 3);
  const b = ri(r, 1, 3);
  const c = ri(r, 1, 3);
  const s1 = a + b + c;
  const s2 = a * b + a * c + b * c;
  const s3 = a * b * c;
  return mk(
    `Expand and simplify (x + ${a})(x + ${b})(x + ${c}).`,
    `x\u00b3 + ${s1}x\u00b2 + ${s2}x + ${s3}`,
    [`x\u00b3 + ${s1}x\u00b2 + ${s2}x + ${s1}`, `x\u00b3 + ${s1}x\u00b2 + ${s3}x + ${s2}`, `x\u00b3 + ${s2}x\u00b2 + ${s1}x + ${s3}`],
    `(x + ${a})(x + ${b}) = x\u00b2 + ${a + b}x + ${a * b}, then multiply by (x + ${c}) to get x\u00b3 + ${s1}x\u00b2 + ${s2}x + ${s3}.`
  );
}

export function factorise(r: Rng, mode: string): Draft {
  if (mode === 'hcf') {
    const p = ri(r, 2, 5);
    const a = p * ri(r, 2, 4);
    const b = p * ri(r, 2, 4);
    const g = gcd(a, b);
    return mk(
      `Factorise fully ${a}x + ${b}.`,
      `${g}(${a / g}x + ${b / g})`,
      [`${g}(${a}x + ${b})`, `${a}(x + ${b})`, `x(${a} + ${b})`],
      `The highest common factor is ${g}, leaving ${a / g}x + ${b / g}.`
    );
  }
  if (mode === 'diff') {
    const a = ri(r, 2, 7);
    const b = ri(r, 2, 9);
    return mk(
      `Factorise ${a * a}x\u00b2 \u2212 ${b * b}.`,
      `(${a}x + ${b})(${a}x \u2212 ${b})`,
      [`(${a}x \u2212 ${b})\u00b2`, `(${a}x + ${b})\u00b2`, `(${a * a}x + ${b})(x \u2212 ${b})`],
      `This is a difference of two squares: (${a}x)\u00b2 \u2212 ${b}\u00b2 = (${a}x + ${b})(${a}x \u2212 ${b}).`
    );
  }
  if (mode === 'quad2') {
    const a = ri(r, 2, 3);
    const b = ri(r, 1, 5);
    const c = ri(r, 1, 6);
    const mid = a * c + b;
    return mk(
      `Factorise ${a}x\u00b2 + ${mid}x + ${b * c}.`,
      `(${a}x + ${b})(x + ${c})`,
      [`(${a}x + ${c})(x + ${b})`, `(${a}x + ${b * c})(x + 1)`, `(${a}x \u2212 ${b})(x \u2212 ${c})`],
      `Factors of ${a * b * c} that add to ${mid} are ${a * c} and ${b}, so the factorisation is (${a}x + ${b})(x + ${c}).`
    );
  }
  const p = ri(r, -7, 7) || 2;
  const q = ri(r, -7, 7) || 3;
  const b = p + q;
  const c = p * q;
  return mk(
    `Factorise x\u00b2 ${b >= 0 ? '+' : '\u2212'} ${Math.abs(b)}x ${c >= 0 ? '+' : '\u2212'} ${Math.abs(c)}.`,
    `(x ${p >= 0 ? '+' : '\u2212'} ${Math.abs(p)})(x ${q >= 0 ? '+' : '\u2212'} ${Math.abs(q)})`,
    [
      `(x \u2212 ${Math.abs(b)})(x + ${Math.abs(c)})`,
      `(x + ${b})(x + ${c})`,
      `(x + ${Math.abs(p)})(x + ${Math.abs(q)})`,
    ],
    `The numbers ${p} and ${q} multiply to ${c} and add to ${b}, so the factorisation is (x ${p >= 0 ? '+' : '\u2212'} ${Math.abs(p)})(x ${q >= 0 ? '+' : '\u2212'} ${Math.abs(q)}).`
  );
}

export function linearSolve(r: Rng, mode: string): Draft {
  if (mode === 'brackets') {
    const a = ri(r, 2, 6);
    const b = ri(r, 2, 7);
    const x = ri(r, 2, 9);
    const c = a * (x + b);
    return num(
      `Solve ${a}(x + ${b}) = ${c}.`,
      x,
      [x + 1, x - 2, c / a],
      `Divide by ${a}: x + ${b} = ${c / a}, so x = ${x}.`
    );
  }
  if (mode === 'bothSides') {
    const a = ri(r, 3, 8);
    const x = ri(r, 2, 8);
    const d = ri(r, 1, 4);
    const b = ri(r, 1, 9);
    const c = (a - d) * x + b;
    return num(
      `Solve ${a}x + ${b} = ${d}x + ${c}.`,
      x,
      [x + 1, x - 1, c - b],
      `Subtract ${d}x: ${a - d}x + ${b} = ${c}, so ${a - d}x = ${c - b} and x = ${x}.`
    );
  }
  if (mode === 'rearrange') {
    const a = ri(r, 2, 6);
    const b = ri(r, 2, 9);
    return mk(
      `Make x the subject of y = ${a}x ${b >= 0 ? '+' : '\u2212'} ${Math.abs(b)}.`,
      `x = (y ${b >= 0 ? '\u2212' : '+'} ${Math.abs(b)})/${a}`,
      [`x = (y ${b >= 0 ? '+' : '\u2212'} ${Math.abs(b)})/${a}`, `x = ${a}y ${b >= 0 ? '\u2212' : '+'} ${Math.abs(b)}`, `x = y/${a} ${b >= 0 ? '\u2212' : '+'} ${Math.abs(b)}`],
      `${b >= 0 ? 'Subtract' : 'Add'} ${Math.abs(b)} first, then divide by ${a}.`
    );
  }
  if (mode === 'twice') {
    return pick(r, [
      mk(
        'Make x the subject of y = (2x + 1)/(x \u2212 3).',
        'x = (1 + 3y)/(y \u2212 2)',
        ['x = (3y \u2212 1)/(y \u2212 2)', 'x = (y + 3)/(2 \u2212 y)', 'x = (2y + 1)/(y \u2212 3)'],
        'y(x \u2212 3) = 2x + 1 gives yx \u2212 2x = 1 + 3y, so x = (1 + 3y)/(y \u2212 2).'
      ),
      mk(
        'Make s the subject of v = u + as.',
        's = (v \u2212 u)/a',
        ['s = (v + u)/a', 's = a(v \u2212 u)', 's = v \u2212 u + a'],
        'Subtract u, then divide by a: s = (v \u2212 u)/a.'
      ),
      mk(
        'Make x the subject of a(x + b) = c.',
        'x = c/a \u2212 b',
        ['x = c/a + b', 'x = (c \u2212 b)/a', 'x = ac \u2212 b'],
        'Divide by a: x + b = c/a, so x = c/a \u2212 b.'
      ),
    ]);
  }
  const a = ri(r, 2, 9);
  const x = ri(r, 2, 11);
  const b = ri(r, 2, 15);
  const c = a * x + b;
  return num(
    `Solve ${a}x + ${b} = ${c}.`,
    x,
    [x + 1, x - 1, c - b],
    `Subtract ${b}: ${a}x = ${c - b}. Divide by ${a}: x = ${x}.`
  );
}

export function quadratic(r: Rng, mode: string): Draft {
  if (mode === 'solve') {
    const p = ri(r, 2, 7);
    const q = ri(r, 1, 6) + (p === 2 ? 1 : 0);
    const b = -(p + q);
    return mk(
      `Solve x\u00b2 ${b >= 0 ? '+' : '\u2212'} ${Math.abs(b)}x + ${p * q} = 0.`,
      `x = ${Math.min(p, q)} or x = ${Math.max(p, q)}`,
      [`x = \u2212${p} or x = \u2212${q}`, `x = ${p + q} or x = ${p * q}`, `x = ${p} only`],
      `(x \u2212 ${p})(x \u2212 ${q}) = 0, so x = ${p} or x = ${q}.`
    );
  }
  if (mode === 'discriminant') {
    const a = ri(r, 1, 3);
    const b = ri(r, 2, 8);
    const c = ri(r, 1, 5);
    const d = b * b - 4 * a * c;
    return num(
      `Find the discriminant of ${a}x\u00b2 + ${b}x + ${c}.`,
      d,
      [b * b + 4 * a * c, 4 * a * c - b * b, d + 4],
      `b\u00b2 \u2212 4ac = ${b}\u00b2 \u2212 4(${a})(${c}) = ${d}.`
    );
  }
  if (mode === 'completesq') {
    const b = ri(r, 2, 8);
    const p = b / 2;
    const c = ri(r, 1, 9);
    const q = c - p * p;
    return mk(
      `Write x\u00b2 + ${b}x + ${c} in the form (x + p)\u00b2 + q.`,
      `(x + ${p})\u00b2 ${q >= 0 ? '+' : '\u2212'} ${Math.abs(q)}`,
      [`(x + ${p})\u00b2 + ${c}`, `(x + ${b})\u00b2 \u2212 ${Math.abs(q)}`, `(x + ${p})\u00b2 ${q >= 0 ? '\u2212' : '+'} ${Math.abs(q)}`],
      `Half of ${b} is ${p}, and (x + ${p})\u00b2 = x\u00b2 + ${b}x + ${p * p}, so subtract ${p * p} from ${c}.`
    );
  }
  if (mode === 'completesq2') {
    const a = ri(r, 2, 3);
    const b = ri(r, 2, 5) * 2;
    const p = b / 2;
    const c = ri(r, 1, 8);
    const q = c - p * p * a;
    return mk(
      `Write ${a}x\u00b2 + ${a * b}x + ${c} in the form a(x + p)\u00b2 + q.`,
      `${a}(x + ${p})\u00b2 ${q >= 0 ? '+' : '\u2212'} ${Math.abs(q)}`,
      [`${a}(x + ${p})\u00b2 + ${c}`, `${a}(x + ${b})\u00b2 \u2212 ${Math.abs(q)}`, `${a}(x + ${p})\u00b2 ${q >= 0 ? '\u2212' : '+'} ${Math.abs(q)}`],
      `Take out ${a}, complete the square inside, then adjust the constant to ${q >= 0 ? '+' : '\u2212'} ${Math.abs(q)}.`
    );
  }
  if (mode === 'vertex') {
    const p = ri(r, 1, 6);
    const q = ri(r, -5, 6) || 2;
    return mk(
      `What is the turning point of y = (x \u2212 ${p})\u00b2 ${q >= 0 ? '+' : '\u2212'} ${Math.abs(q)}?`,
      `(${p}, ${sgn(q)})`,
      [`(\u2212${p}, ${sgn(q)})`, `(${p}, ${sgn(-q)})`, `(${sgn(q)}, ${p})`],
      `The bracket is zero when x = ${p}, giving y = ${sgn(q)}.`
    );
  }
  return mk(
    'Which expression is the discriminant in the quadratic formula?',
    'b\u00b2 \u2212 4ac',
    ['b\u00b2 + 4ac', '4ac \u2212 b\u00b2', '\u2212b/2a'],
    'The discriminant is b\u00b2 \u2212 4ac, the part under the square root.'
  );
}

export function sequence(r: Rng, mode: string): Draft {
  if (mode === 'nth') {
    const a = ri(r, 2, 9);
    const d = ri(r, 2, 7);
    const n = ri(r, 6, 20);
    return num(
      `An arithmetic sequence starts ${a}, ${a + d}, ${a + 2 * d}, \u2026 What is the ${n}th term?`,
      a + (n - 1) * d,
      [a + n * d, a + n * d + d, a * n],
      `nth term = a + (n \u2212 1)d = ${a} + ${n - 1} \u00d7 ${d} = ${a + (n - 1) * d}.`
    );
  }
  if (mode === 'formula') {
    const a = ri(r, 3, 9);
    const d = ri(r, 2, 5);
    return mk(
      `Find the nth term of ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, \u2026`,
      `${d}n + ${a - d}`,
      [`${d}n + ${a}`, `${a}n + ${d}`, `${d}n \u2212 ${a}`],
      `The common difference is ${d}, so the term is ${d}n + c. n = 1 gives ${d} + c = ${a}, so c = ${a - d}.`
    );
  }
  if (mode === 'surds') {
    const base = ri(r, 1, 3);
    return mk(
      `Find the common ratio of ${base}, ${base}\u221a2, ${base * 2}, ${base * 2}\u221a2, \u2026`,
      '\u221a2',
      ['2', '\u221a2/2', '2\u221a2'],
      `${base}\u221a2 \u00f7 ${base} = \u221a2, and ${base * 2} \u00f7 ${base}\u221a2 = \u221a2.`
    );
  }
  if (mode === 'quadseq') {
    const k = ri(r, 1, 5);
    const b = ri(r, 1, 6);
    return mk(
      `Find the nth term of ${1 + k + b}, ${4 + 2 * k + b}, ${9 + 3 * k + b}, \u2026`,
      `n\u00b2 + ${k}n + ${b}`,
      [`n\u00b2 + ${b}`, `${k}n\u00b2 + ${b}`, `n\u00b2 + ${k}`],
      `The second difference is 2, so the term starts with n\u00b2; subtracting n\u00b2 leaves ${k}n + ${b}.`
    );
  }
  const a = ri(r, 2, 9);
  const d = ri(r, 2, 8);
  return mk(
    `What is the common difference of ${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}?`,
    String(d),
    [String(a), String(a + d), String(d + 1)],
    `Subtract consecutive terms: ${a + d} \u2212 ${a} = ${d}.`
  );
}

export function inequality(r: Rng, mode: string): Draft {
  if (mode === 'numberline') {
    const k = ri(r, 2, 9);
    const strict = ri(r, 0, 1) === 1;
    const right = ri(r, 0, 1) === 1;
    const sym = strict ? (right ? '<' : '>') : right ? '\u2264' : '\u2265';
    return mk(
      `Which inequality matches a ${strict ? 'open' : 'closed'} circle at ${k} with an arrow to the ${right ? 'right' : 'left'}?`,
      `x ${sym} ${k}`,
      [`x ${strict ? '\u2264' : '<'} ${k}`, `x ${strict ? '\u2265' : '>'} ${k}`, `x ${sym} ${k + 1}`],
      `The ${strict ? 'open' : 'closed'} circle ${strict ? 'excludes' : 'includes'} ${k}, and the arrow points to ${right ? 'larger' : 'smaller'} values.`
    );
  }
  if (mode === 'quadratic') {
    const p = ri(r, 2, 5);
    const q = p + ri(r, 1, 3);
    return mk(
      `Solve (x \u2212 ${p})(x \u2212 ${q}) \u2264 0.`,
      `${p} \u2264 x \u2264 ${q}`,
      [`x \u2264 ${p} or x \u2265 ${q}`, `\u2212${q} \u2264 x \u2264 \u2212${p}`, `x \u2265 ${q}`],
      `The product is negative or zero between the roots, so ${p} \u2264 x \u2264 ${q}.`
    );
  }
  if (mode === 'graphical') {
    const m = ri(r, 1, 3);
    const c = ri(r, -3, 3);
    const x = ri(r, 1, 4);
    const y = m * x + c + ri(r, 0, 4);
    return mk(
      `Does (${x}, ${y}) satisfy y \u2265 ${m}x ${c >= 0 ? '+' : '\u2212'} ${Math.abs(c)}?`,
      y >= m * x + c ? 'Yes' : 'No',
      [y >= m * x + c ? 'No' : 'Yes', 'Only if x is positive', 'Cannot tell'],
      `${m}(${x}) ${c >= 0 ? '+' : '\u2212'} ${Math.abs(c)} = ${m * x + c}, and ${y} ${y >= m * x + c ? '\u2265' : '<'} ${m * x + c}.`
    );
  }
  const a = ri(r, 2, 9);
  const b = ri(r, 2, 10);
  const x = ri(r, 2, 9);
  if (ri(r, 0, 2) === 0) {
    return mk(
      `Solve \u2212${a}x + ${b} < ${-a * (x - 1) + b}.`,
      `x > ${x - 1}`,
      [`x < ${x - 1}`, `x > ${x + 1}`, `x < ${-x}`],
      `Subtract ${b}: \u2212${a}x < ${-a * (x - 1)}. Dividing by a negative reverses the sign: x > ${x - 1}.`
    );
  }
  return mk(
    `Solve ${a}x + ${b} < ${a * x + b + a}.`,
    `x < ${x + 1}`,
    [`x > ${x + 1}`, `x < ${x}`, `x > ${x}`],
    `Subtract ${b} to get ${a}x < ${a * x + a}, then divide by ${a}: x < ${x + 1}.`
  );
}

export function simultaneous(r: Rng, mode: string): Draft {
  if (mode === 'nonlinear') {
    const p = ri(r, 2, 5);
    const q = ri(r, -4, 4) || 3;
    const b = -(p + q);
    return mk(
      `Solve y = x\u00b2 and y = x ${-b >= 0 ? '+' : '\u2212'} ${Math.abs(-b)} simultaneously.`,
      `(${p}, ${p * p}) and (${q}, ${q * q})`,
      [`(${p}, ${q}) and (${q}, ${p})`, `(${p}, ${p}) only`, `(\u2212${p}, ${p * p}) and (${q}, ${q * q})`],
      `x\u00b2 = x ${-b >= 0 ? '+' : '\u2212'} ${Math.abs(-b)} gives x = ${p} or ${q}, so y = ${p * p} or ${q * q}.`
    );
  }
  const x = ri(r, 1, 6);
  const y = ri(r, 1, 6);
  const a = ri(r, 1, 4);
  const b = ri(r, 1, 4);
  const c = ri(r, 1, 3);
  const d = ri(r, 1, 3);
  return mk(
    `Solve ${a}x \u2212 ${b}y = ${a * x - b * y} and ${c}x + ${d}y = ${c * x + d * y}.`,
    `x = ${x}, y = ${y}`,
    [`x = ${y}, y = ${x}`, `x = ${x + 1}, y = ${y - 1}`, `x = ${x}, y = ${y + 1}`],
    `Eliminate y by scaling and adding the equations, giving x = ${x}. Substituting back gives y = ${y}.`
  );
}

export function functions(r: Rng, mode: string): Draft {
  if (mode === 'machine') {
    const a = ri(r, 2, 5);
    const b = ri(r, 2, 9);
    const inp = ri(r, 2, 8);
    return mk(
      `A function machine multiplies by ${a} then adds ${b}. What is the output for an input of ${inp}?`,
      `${a * inp + b}`,
      [`${a * (inp + b)}`, `${a * inp}`, `${inp + b}`],
      `${inp} \u00d7 ${a} = ${a * inp}, then ${a * inp} + ${b} = ${a * inp + b}.`
    );
  }
  if (mode === 'machineReverse') {
    const a = ri(r, 2, 5);
    const b = ri(r, 2, 8);
    const inp = ri(r, 2, 8);
    const out = a * inp + b;
    return num(
      `A machine multiplies by ${a} then adds ${b}. What input gives an output of ${out}?`,
      inp,
      [out + b, out / a, out - b],
      `Reverse the steps: ${out} \u2212 ${b} = ${out - b}, then ${out - b} \u00f7 ${a} = ${inp}.`
    );
  }
  if (mode === 'evaluate') {
    const a = ri(r, 2, 4);
    const b = ri(r, 1, 5);
    const x = ri(r, 2, 5);
    return num(
      `If f(x) = ${a}x\u00b2 \u2212 ${b}, work out f(${x}).`,
      a * x * x - b,
      [a * x - b, a * x * x + b, (a * x) ** 2 - b],
      `${a}(${x})\u00b2 \u2212 ${b} = ${a * x * x - b}.`
    );
  }
  if (mode === 'composite') {
    const a = ri(r, 2, 3);
    const b = ri(r, 1, 4);
    const x = ri(r, 2, 4);
    return num(
      `If f(x) = ${a}x + ${b} and g(x) = x\u00b2, work out fg(${x}).`,
      a * x * x + b,
      [a * x + b, (a * x + b) ** 2, x * x + b],
      `g(${x}) = ${x * x}, then f(${x * x}) = ${a * x * x + b}.`
    );
  }
  if (mode === 'inverse') {
    const a = ri(r, 2, 5);
    const b = ri(r, 1, 6);
    return mk(
      `If f(x) = ${a}x + ${b}, what is f\u207b\u00b9(x)?`,
      `(x \u2212 ${b})/${a}`,
      [`(x + ${b})/${a}`, `${a}x \u2212 ${b}`, `1/(${a}x + ${b})`],
      `Swap x and y: x = ${a}y + ${b}, so y = (x \u2212 ${b})/${a}.`
    );
  }
  if (mode === 'proof') {
    return mk(
      'Which statement is true for any even number 2n?',
      'It is a multiple of 2',
      ['It is always prime', 'It is always a square', 'It is always odd'],
      'An even number is defined as a multiple of 2, so 2n is always even.'
    );
  }
  return mk(
    'Which statement proves a claim for all integers?',
    'An algebraic proof using a general letter',
    ['Testing three examples', 'Testing one large number', 'Drawing a graph'],
    'A general algebraic argument covers every case; examples never can.'
  );
}