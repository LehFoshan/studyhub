import { mk, num, pick, ri, sgn, type Draft, type Rng } from './helpers';

export function graphLine(r: Rng, mode: string): Draft {
  if (mode === 'gradient') {
    const x1 = ri(r, -3, 4);
    const y1 = ri(r, -4, 4);
    const x2 = x1 + ri(r, 2, 6);
    const y2 = y1 + ri(r, 2, 6);
    const m = (y2 - y1) / (x2 - x1);
    return mk(
      `Find the gradient of the line through (${x1}, ${y1}) and (${x2}, ${y2}).`,
      `${m}`,
      [`${(x2 - x1) / (y2 - y1)}`, `${-m}`, `${y2 - y1}`],
      `Gradient = (${y2} \u2212 ${y1}) \u00f7 (${x2} \u2212 ${x1}) = ${m}.`
    );
  }
  if (mode === 'intercept') {
    const m = ri(r, 2, 6);
    const c = ri(r, -7, 7) || 3;
    return mk(
      `What is the gradient of y = ${m}x ${c >= 0 ? '+' : '\u2212'} ${Math.abs(c)}?`,
      String(m),
      [String(c), String(-m), String(m + c)],
      `In y = mx + c the coefficient of x is the gradient, so m = ${m}.`
    );
  }
  if (mode === 'point') {
    const m = ri(r, 2, 4);
    const c = ri(r, -5, 5) || 2;
    const x = ri(r, 1, 4);
    return mk(
      `Which point lies on y = ${m}x ${c >= 0 ? '+' : '\u2212'} ${Math.abs(c)}?`,
      `(${x}, ${m * x + c})`,
      [`(${x}, ${m * x})`, `(${x + 1}, ${m * x + c})`, `(${x}, ${m * x - c})`],
      `Substituting x = ${x} gives y = ${m * x + c}.`
    );
  }
  if (mode === 'midpoint') {
    const x1 = ri(r, 0, 6);
    const y1 = ri(r, 0, 6);
    const x2 = x1 + 2 * ri(r, 2, 5);
    const y2 = y1 + 2 * ri(r, 2, 5);
    return mk(
      `Find the midpoint of (${x1}, ${y1}) and (${x2}, ${y2}).`,
      `(${(x1 + x2) / 2}, ${(y1 + y2) / 2})`,
      [`(${x2 - x1}, ${y2 - y1})`, `(${x1 + x2}, ${y1 + y2})`, `(${(x1 + x2) / 2}, ${(y1 + y2) / 2 + 1})`],
      `Midpoint = ((${x1} + ${x2})/2, (${y1} + ${y2})/2) = (${(x1 + x2) / 2}, ${(y1 + y2) / 2}).`
    );
  }
  if (mode === 'parallel') {
    const m = ri(r, 2, 6);
    const c = ri(r, -5, 5) || 3;
    return mk(
      `Which line is parallel to y = ${m}x ${c >= 0 ? '+' : '\u2212'} ${Math.abs(c)}?`,
      `y = ${m}x + ${c + 3}`,
      [`y = \u2212${m}x + ${c}`, `y = ${c}x + ${m}`, `y = ${m - 1}x + ${c}`],
      `Parallel lines share the same gradient ${m}, so only the intercept changes.`
    );
  }
  if (mode === 'perpendicular') {
    const m = pick(r, [2, 3, 4, 5]);
    return mk(
      `What is the gradient of a line perpendicular to gradient ${m}?`,
      `\u22121/${m}`,
      [`1/${m}`, `\u2212${m}`, `${m}`],
      `Perpendicular gradients multiply to \u22121, so the gradient is \u22121/${m}.`
    );
  }
  return mk(
    'What are the coordinates of the origin?',
    '(0, 0)',
    ['(1, 0)', '(0, 1)', '(1, 1)'],
    'The origin is where the axes meet, at (0, 0).'
  );
}

export function graphCurve(r: Rng, mode: string): Draft {
  if (mode === 'shape') {
    return pick(r, [
      mk('What shape is the graph of y = x\u00b2?', 'A U-shaped parabola', ['A straight line', 'An S-shape', 'Two branches'], 'A positive x\u00b2 term gives a parabola opening upwards.'),
      mk('Which graph has asymptotes at x = 0 and y = 0?', 'y = 1/x', ['y = x\u00b2', 'y = x\u00b3', 'y = 2x + 1'], 'The reciprocal graph never touches either axis.'),
      mk('What shape is the graph of y = x\u00b3?', 'An S-shaped cubic curve', ['A parabola', 'A straight line', 'Two separate branches'], 'A cubic has an S-shape and can cross the x-axis up to three times.'),
      mk('A negative x\u00b2 coefficient makes the parabola:', 'n-shaped', ['U-shaped', 'A straight line', 'Circular'], 'A negative squared term opens downwards.'),
    ]);
  }
  if (mode === 'exponential') {
    const k = pick(r, [2, 3, 4]);
    const n = ri(r, 2, 4);
    return num(
      `For y = ${k}^x, what is y when x = ${n}?`,
      k ** n,
      [k * n, k ** (n - 1), k + n],
      `y = ${k}^${n} = ${k ** n}.`
    );
  }
  if (mode === 'turning') {
    const p = ri(r, 1, 5);
    const q = ri(r, -6, 6) || 3;
    return mk(
      `What is the minimum point of y = (x \u2212 ${p})\u00b2 ${q >= 0 ? '+' : '\u2212'} ${Math.abs(q)}?`,
      `(${p}, ${sgn(q)})`,
      [`(\u2212${p}, ${sgn(q)})`, `(${p}, ${sgn(-q)})`, `(${sgn(q)}, ${p})`],
      `The bracket is zero at x = ${p}, where y = ${sgn(q)}.`
    );
  }
  if (mode === 'circle') {
    const rad = ri(r, 2, 9);
    return num(
      `What is the radius of the circle x\u00b2 + y\u00b2 = ${rad * rad}?`,
      rad,
      [rad * rad, rad * 2, Math.round(rad / 2)],
      `r\u00b2 = ${rad * rad}, so r = ${rad}.`
    );
  }
  if (mode === 'trig') {
    return pick(r, [
      mk('What is the maximum value of y = sin x?', '1', ['90', '360', '\u221e'], 'The sine curve oscillates between \u22121 and 1.'),
      mk('What is the period of y = tan x?', '180\u00b0', ['90\u00b0', '360\u00b0', '720\u00b0'], 'The tangent graph repeats every 180\u00b0.'),
      mk('Where does y = cos x start when x = 0?', '1', ['0', '\u22121', '360'], 'cos 0\u00b0 = 1.'),
      mk('What is the period of y = sin x?', '360\u00b0', ['180\u00b0', '90\u00b0', '720\u00b0'], 'The sine curve completes one wave in 360\u00b0.'),
    ]);
  }
  if (mode === 'transform') {
    const k = ri(r, 2, 5);
    const up = ri(r, 0, 1) === 1;
    return mk(
      `How does y = f(x) ${up ? '+' : '\u2212'} ${k} transform the graph of y = f(x)?`,
      `Translates it ${k} units ${up ? 'up' : 'down'}`,
      [`Translates it ${k} units ${up ? 'down' : 'up'}`, `Translates it ${k} units right`, `Stretches it by ${k}`],
      'Adding or subtracting outside the function moves the graph vertically.'
    );
  }
  return mk(
    'The graph of y = \u2212f(x) is a reflection of y = f(x) in:',
    'the x-axis',
    ['the y-axis', 'the line y = x', 'the origin'],
    'The minus sign outside the function reflects the graph in the x-axis.'
  );
}

export function graphReal(r: Rng, mode: string): Draft {
  if (mode === 'distance') {
    const dist = ri(r, 4, 30) * 10;
    const time = pick(r, [4, 5, 6, 10]);
    return num(
      `A journey of ${dist} m takes ${time} s. What does the gradient of its distance-time graph equal?`,
      dist / time,
      [dist * time, dist / (time + 1), time / dist],
      `The gradient of a distance-time graph is speed: ${dist} \u00f7 ${time} = ${dist / time} m/s.`,
      1
    );
  }
  if (mode === 'velocityArea') {
    const v = pick(r, [6, 8, 10, 12]);
    const t = pick(r, [2, 4, 5]);
    return num(
      `A velocity-time graph rises from 0 to ${v} m/s over ${t} s. What distance is travelled?`,
      (v * t) / 2,
      [v * t, v + t, (v * t) / 4],
      `The area is a triangle: \u00bd \u00d7 ${t} \u00d7 ${v} = ${(v * t) / 2} m.`
    );
  }
  if (mode === 'acceleration') {
    const u = ri(r, 1, 4);
    const v = u + pick(r, [4, 6, 8]);
    const t = pick(r, [2, 4, 5]);
    return num(
      `A velocity-time graph rises from ${u} m/s to ${v} m/s in ${t} s. What is the acceleration?`,
      (v - u) / t,
      [v - u, (v + u) / t, v / t],
      `Acceleration is the gradient: (${v} \u2212 ${u}) \u00f7 ${t} = ${(v - u) / t} m/s\u00b2.`
    );
  }
  if (mode === 'areaTrapezium') {
    const a = ri(r, 2, 6);
    const b = a + ri(r, 2, 6);
    const h = pick(r, [2, 4, 5]);
    return num(
      `A velocity-time graph is a trapezium with parallel sides ${a} m/s and ${b} m/s and width ${h} s. What distance is covered?`,
      ((a + b) / 2) * h,
      [(a + b) * h, (a * b) / 2, (a + b) / 2],
      `Area = \u00bd(${a} + ${b}) \u00d7 ${h} = ${((a + b) / 2) * h} m.`
    );
  }
  if (mode === 'real') {
    return pick(r, [
      mk('On a distance-time graph, a horizontal section means:', 'The object is stationary', ['The object accelerates', 'The object is fastest', 'The object returns home'], 'Distance is not changing, so speed is zero.'),
      mk('A conversion graph between pounds and dollars should be:', 'A straight line through the origin', ['A curve', 'A horizontal line', 'A vertical line'], 'A constant exchange rate gives direct proportion.'),
      mk('On a cost against quantity graph, the gradient represents:', 'Cost per item', ['Total cost', 'Fixed cost', 'Profit'], 'Change in cost \u00f7 change in quantity is the cost of one item.'),
      mk('A curve that gets steeper over time shows:', 'An increasing rate of change', ['A constant rate', 'A decreasing rate', 'No change'], 'A growing gradient means the rate is increasing.'),
    ]);
  }
  return mk(
    'The area under a velocity-time graph represents:',
    'Distance travelled',
    ['Acceleration', 'Speed', 'Force'],
    'Velocity \u00d7 time gives distance, which is the area under the graph.'
  );
}