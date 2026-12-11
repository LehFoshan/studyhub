import { mk, num, pick, ri, type Draft, type Rng } from './helpers';

export function trig(r: Rng, mode: string): Draft {
  if (mode === 'pythagoras') {
    const a = pick(r, [3, 6, 5, 8, 9]);
    const b = pick(r, [4, 8, 12, 15]);
    return num(
      `A right-angled triangle has legs ${a} cm and ${b} cm. Find the hypotenuse to 2 decimal places.`,
      Math.round(Math.hypot(a, b) * 100) / 100,
      [a + b, a * a + b * b, Math.round((a * b) / 2 * 100) / 100],
      `\u221a(${a}\u00b2 + ${b}\u00b2) = \u221a${a * a + b * b} \u2248 ${Math.hypot(a, b).toFixed(2)} cm.`,
      2
    );
  }
  if (mode === 'pythagorasShort') {
    const c = pick(r, [10, 13, 15, 17]);
    const a = pick(r, [5, 6, 8, 9]);
    if (c * c - a * a <= 0) return trig(r, 'pythagoras');
    return num(
      `A right-angled triangle has hypotenuse ${c} cm and one side ${a} cm. Find the third side to 2 decimal places.`,
      Math.round(Math.sqrt(c * c - a * a) * 100) / 100,
      [c - a, Math.round(Math.sqrt(c * c + a * a) * 100) / 100, Math.sqrt(c * c - a * a)],
      `\u221a(${c}\u00b2 \u2212 ${a}\u00b2) = \u221a${c * c - a * a} \u2248 ${Math.sqrt(c * c - a * a).toFixed(2)} cm.`,
      2
    );
  }
  if (mode === 'ratio') {
    const ang = pick(r, [30, 40, 50, 60]);
    const hyp = pick(r, [10, 12, 20]);
    const side = hyp * Math.sin((ang * Math.PI) / 180);
    return num(
      `A right-angled triangle has an angle of ${ang}\u00b0 and hypotenuse ${hyp} cm. Find the opposite side to 2 decimal places.`,
      Math.round(side * 100) / 100,
      [Math.round(hyp * Math.cos((ang * Math.PI) / 180) * 100) / 100, hyp, Math.round((hyp / 2) * 100) / 100],
      `opposite = ${hyp} \u00d7 sin ${ang}\u00b0 \u2248 ${side.toFixed(2)} cm.`,
      2
    );
  }
  if (mode === 'exact') {
    return pick(r, [
      mk('What is sin 30\u00b0?', '0.5', ['\u221a3/2', '1', '0'], 'sin 30\u00b0 = 0.5.'),
      mk('What is cos 60\u00b0?', '0.5', ['\u221a3/2', '1', '0'], 'cos 60\u00b0 = 0.5.'),
      mk('What is tan 45\u00b0?', '1', ['0', '0.5', 'Undefined'], 'At 45\u00b0 opposite = adjacent, so tan 45\u00b0 = 1.'),
      mk('What is sin 90\u00b0?', '1', ['0', '0.5', 'Undefined'], 'sin 90\u00b0 = 1, the maximum of the sine curve.'),
      mk('Which ratio is opposite \u00f7 adjacent?', 'tan', ['sin', 'cos', 'sec'], 'TOA: tan = opposite \u00f7 adjacent.'),
    ]);
  }
  if (mode === 'sineRule') {
    const a = ri(r, 6, 12);
    const A = pick(r, [30, 40, 50]);
    const B = pick(r, [50, 60, 70]);
    const b = (a * Math.sin((B * Math.PI) / 180)) / Math.sin((A * Math.PI) / 180);
    return num(
      `In a triangle a = ${a} cm, angle A = ${A}\u00b0 and angle B = ${B}\u00b0. Find b to 2 decimal places.`,
      Math.round(b * 100) / 100,
      [a, Math.round(a * Math.sin((A * Math.PI) / 180) * 100) / 100, Math.round((a + B / 10) * 100) / 100],
      `b = a sin B \u00f7 sin A \u2248 ${b.toFixed(2)} cm.`,
      2
    );
  }
  if (mode === 'cosineRule') {
    const a = ri(r, 5, 9);
    const b = ri(r, 6, 12);
    const C = pick(r, [40, 60, 100]);
    const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((C * Math.PI) / 180));
    return num(
      `In a triangle a = ${a} cm, b = ${b} cm and angle C = ${C}\u00b0. Find c to 2 decimal places.`,
      Math.round(c * 100) / 100,
      [a + b, Math.round(Math.sqrt(a * a + b * b) * 100) / 100, Math.round((a * b) / 2 * 100) / 100],
      `c\u00b2 = ${a}\u00b2 + ${b}\u00b2 \u2212 2(${a})(${b})cos${C}\u00b0, so c \u2248 ${c.toFixed(2)} cm.`,
      2
    );
  }
  if (mode === 'threeD') {
    const a = pick(r, [3, 4, 2]);
    const b = pick(r, [4, 3, 6]);
    const c = pick(r, [12, 12, 9]);
    return num(
      `Find the space diagonal of a cuboid measuring ${a} cm by ${b} cm by ${c} cm.`,
      Math.round(Math.sqrt(a * a + b * b + c * c) * 100) / 100,
      [a + b + c, Math.round(Math.sqrt(a * a + b * b) * 100) / 100, a * b * c],
      `\u221a(${a * a} + ${b * b} + ${c * c}) \u2248 ${Math.sqrt(a * a + b * b + c * c).toFixed(2)} cm.`,
      2
    );
  }
  return mk(
    'Which rule finds a side when you know two sides and the contained angle?',
    'The cosine rule',
    ['The sine rule', 'Pythagoras', 'SOHCAHTOA'],
    'Without a matching side-and-angle pair, the cosine rule is needed.'
  );
}

export function vectors(r: Rng, mode: string): Draft {
  if (mode === 'add') {
    const x1 = ri(r, -4, 6);
    const y1 = ri(r, -4, 6);
    const x2 = ri(r, -4, 6);
    const y2 = ri(r, -4, 6);
    return mk(
      `Work out (${x1}, ${y1}) + (${x2}, ${y2}).`,
      `(${x1 + x2}, ${y1 + y2})`,
      [`(${x1 * x2}, ${y1 * y2})`, `(${x1 - x2}, ${y1 - y2})`, `(${x1 + y2}, ${y1 + x2})`],
      `Add matching components: ${x1 + x2} and ${y1 + y2}.`
    );
  }
  if (mode === 'scalar') {
    const k = pick(r, [2, 3, -1, -2]);
    const x = ri(r, -4, 6);
    const y = ri(r, -4, 6);
    return mk(
      `Work out ${k} \u00d7 (${x}, ${y}).`,
      `(${k * x}, ${k * y})`,
      [`(${x + k}, ${y + k})`, `(${k * y}, ${k * x})`, `(${x}, ${k * y})`],
      `Multiply each component by ${k}: (${k * x}, ${k * y}).`
    );
  }
  if (mode === 'magnitude') {
    const triple = pick(r, [[3, 4], [6, 8], [5, 12], [9, 12]]);
    return num(
      `Find the magnitude of the vector (${triple[0]}, ${triple[1]}).`,
      Math.hypot(triple[0], triple[1]),
      [triple[0] + triple[1], triple[0] * triple[1], Math.hypot(triple[0], triple[1]) + 1],
      `|v| = \u221a(${triple[0]}\u00b2 + ${triple[1]}\u00b2) = ${Math.hypot(triple[0], triple[1])}.`
    );
  }
  if (mode === 'parallel') {
    const x = ri(r, 2, 6);
    const y = ri(r, 2, 6);
    const k = pick(r, [2, 3]);
    return mk(
      `Which vector is parallel to (${x}, ${y})?`,
      `(${k * x}, ${k * y})`,
      [`(${y}, ${x})`, `(\u2212${x}, ${y})`, `(${x}, \u2212${y})`],
      `(${k * x}, ${k * y}) = ${k} \u00d7 (${x}, ${y}), so it is parallel.`
    );
  }
  return mk(
    'A vector has both:',
    'magnitude and direction',
    ['magnitude only', 'direction only', 'neither'],
    'A vector carries size and direction, unlike a scalar.'
  );
}