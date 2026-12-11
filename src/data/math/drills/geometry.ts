import { gcd, mk, num, pick, ri, type Draft, type Rng } from './helpers';

export function angles(r: Rng, mode: string): Draft {
  if (mode === 'line') {
    const a = ri(r, 20, 160);
    return num(
      `Two angles on a straight line are ${a}\u00b0 and x. What is x?`,
      180 - a,
      [a, 360 - a, 90 - a],
      `Angles on a straight line sum to 180\u00b0, so x = ${180 - a}\u00b0.`
    );
  }
  if (mode === 'point') {
    const a = ri(r, 40, 200);
    return num(
      `Angles around a point include ${a}\u00b0 and x. What is x?`,
      360 - a,
      [180 - a, a, 360 + a],
      `Angles around a point sum to 360\u00b0, so x = ${360 - a}\u00b0.`
    );
  }
  if (mode === 'triangle') {
    const a = ri(r, 30, 90);
    const b = ri(r, 20, 80);
    return num(
      `Two angles in a triangle are ${a}\u00b0 and ${b}\u00b0. What is the third angle?`,
      180 - a - b,
      [180 - a, 360 - a - b, a + b],
      `180 \u2212 (${a} + ${b}) = ${180 - a - b}\u00b0.`
    );
  }
  if (mode === 'ratioAngles') {
    const a = ri(r, 1, 3);
    const b = ri(r, 2, 4);
    const c = ri(r, 3, 5);
    const part = 180 / (a + b + c);
    const largest = Math.max(a, b, c);
    return num(
      `A triangle has angles in the ratio ${a} : ${b} : ${c}. What is the largest angle?`,
      largest * part,
      [Math.min(a, b, c) * part, 180 / largest, largest * 20],
      `There are ${a + b + c} parts sharing 180\u00b0, so one part is ${part}\u00b0 and the largest is ${largest * part}\u00b0.`
    );
  }
  if (mode === 'parallel') {
    const a = ri(r, 35, 145);
    return pick(r, [
      num(`Two parallel lines are cut by a transversal. One alternate angle is ${a}\u00b0. What is the other?`, a, [180 - a, a / 2, 360 - a], 'Alternate angles are equal.'),
      num(`One corresponding angle is ${a}\u00b0. What is the matching angle?`, a, [180 - a, 90 - a, 360 - a], 'Corresponding angles are equal.'),
      num(`Co-interior angles are ${a}\u00b0 and x. What is x?`, 180 - a, [a, 360 - a, 90 - a], 'Co-interior angles sum to 180\u00b0.'),
    ]);
  }
  if (mode === 'quad') {
    const a = ri(r, 60, 120);
    const b = ri(r, 40, 100);
    const c = ri(r, 50, 110);
    return num(
      `Three angles of a quadrilateral are ${a}\u00b0, ${b}\u00b0 and ${c}\u00b0. What is the fourth?`,
      360 - a - b - c,
      [180 - a - b - c, 360 - a - b, 540 - a - b - c],
      `Angles in a quadrilateral sum to 360\u00b0, so the fourth is ${360 - a - b - c}\u00b0.`
    );
  }
  if (mode === 'polygon') {
    const n = ri(r, 5, 12);
    return num(
      `What is the interior angle sum of a polygon with ${n} sides?`,
      (n - 2) * 180,
      [(n - 1) * 180, n * 180, (n - 2) * 360],
      `(n \u2212 2) \u00d7 180 = ${(n - 2) * 180}\u00b0.`
    );
  }
  if (mode === 'exterior') {
    const n = pick(r, [6, 8, 9, 10, 12]);
    return num(
      `What is each exterior angle of a regular polygon with ${n} sides?`,
      360 / n,
      [180 / n, 360 * n, ((n - 2) * 180) / n],
      `Exterior angles sum to 360\u00b0, so each is ${360 / n}\u00b0.`
    );
  }
  const shape = pick(r, ['equilateral triangle', 'square', 'regular pentagon', 'regular hexagon']);
  const lines: Record<string, string> = {
    'equilateral triangle': '3',
    square: '4',
    'regular pentagon': '5',
    'regular hexagon': '6',
  };
  return mk(
    `How many lines of symmetry does a ${shape} have?`,
    lines[shape],
    ['1', '2', '0'],
    `A regular shape has one line through each vertex, giving ${lines[shape]} lines.`
  );
}

export function area(r: Rng, mode: string): Draft {
  if (mode === 'triangle') {
    const b = ri(r, 4, 16);
    const h = ri(r, 2, 12);
    return num(
      `Find the area of a triangle with base ${b} cm and perpendicular height ${h} cm.`,
      (b * h) / 2,
      [b * h, b + h, (b * h) / 4],
      `Area = \u00bd \u00d7 ${b} \u00d7 ${h} = ${(b * h) / 2} cm\u00b2.`
    );
  }
  if (mode === 'parallelogram') {
    const b = ri(r, 4, 15);
    const h = ri(r, 2, 10);
    return num(
      `Find the area of a parallelogram with base ${b} cm and perpendicular height ${h} cm.`,
      b * h,
      [(b * h) / 2, b + h, 2 * (b + h)],
      `Area = base \u00d7 perpendicular height = ${b * h} cm\u00b2.`
    );
  }
  if (mode === 'trapezium') {
    const a = ri(r, 3, 9);
    const b = a + ri(r, 2, 7);
    const h = ri(r, 2, 8);
    return num(
      `Find the area of a trapezium with parallel sides ${a} cm and ${b} cm and height ${h} cm.`,
      ((a + b) / 2) * h,
      [(a + b) * h, (a * b) / 2, (a + b + h) * 2],
      `\u00bd \u00d7 (${a} + ${b}) \u00d7 ${h} = ${((a + b) / 2) * h} cm\u00b2.`
    );
  }
  if (mode === 'circle') {
    const rad = pick(r, [3, 5, 7, 10]);
    return num(
      `Find the area of a circle with radius ${rad} cm, to 2 decimal places.`,
      Math.round(Math.PI * rad * rad * 100) / 100,
      [Math.round(2 * Math.PI * rad * 100) / 100, Math.round(Math.PI * rad * 4 * 100) / 100, rad * rad],
      `Area = \u03c0r\u00b2 = \u03c0 \u00d7 ${rad * rad} \u2248 ${(Math.PI * rad * rad).toFixed(2)} cm\u00b2.`,
      2
    );
  }
  if (mode === 'circumference') {
    const d = pick(r, [6, 10, 14, 20]);
    return num(
      `A circle has diameter ${d} cm. What is its circumference in terms of \u03c0?`,
      d,
      [d / 2, d * 2, d * d],
      `Circumference = \u03c0d = ${d}\u03c0 cm.`
    );
  }
  if (mode === 'perimeter') {
    const l = ri(r, 6, 18);
    const w = ri(r, 3, 12);
    return num(
      `A rectangle is ${l} cm by ${w} cm. What is its perimeter?`,
      2 * (l + w),
      [l * w, l + w, 2 * l + w],
      `Perimeter = 2(${l} + ${w}) = ${2 * (l + w)} cm.`
    );
  }
  if (mode === 'compound') {
    const l = ri(r, 8, 16);
    const w = ri(r, 5, 10);
    const hl = ri(r, 2, 4);
    const hw = ri(r, 1, 3);
    return num(
      `A rectangle ${l} cm by ${w} cm has a ${hl} cm by ${hw} cm hole cut out. What is the remaining area?`,
      l * w - hl * hw,
      [l * w + hl * hw, l * w, (l - hl) * (w - hw)],
      `${l * w} \u2212 ${hl * hw} = ${l * w - hl * hw} cm\u00b2.`
    );
  }
  const rad = pick(r, [4, 6, 8, 10]);
  return num(
    `Find the area of a semicircle with radius ${rad} cm, to 2 decimal places.`,
    Math.round(((Math.PI * rad * rad) / 2) * 100) / 100,
    [Math.round(Math.PI * rad * rad * 100) / 100, Math.round(Math.PI * rad * 100) / 100, (rad * rad) / 2],
    `A semicircle is half a circle: \u00bd \u00d7 \u03c0 \u00d7 ${rad}\u00b2 \u2248 ${((Math.PI * rad * rad) / 2).toFixed(2)} cm\u00b2.`,
    2
  );
}

export function circleFacts(r: Rng, mode: string): Draft {
  if (mode === 'sector') {
    const rad = pick(r, [6, 8, 10, 12]);
    const ang = pick(r, [60, 90, 120, 140, 180]);
    return num(
      `A sector has radius ${rad} cm and angle ${ang}\u00b0. Find its area to 1 decimal place.`,
      Math.round((ang / 360) * Math.PI * rad * rad * 10) / 10,
      [Math.round(Math.PI * rad * rad * 10) / 10, Math.round((ang / 180) * Math.PI * rad * rad * 10) / 10, Math.round((ang / 360) * Math.PI * rad * 10) / 10],
      `Area = (${ang}/360) \u00d7 \u03c0 \u00d7 ${rad}\u00b2 \u2248 ${((ang / 360) * Math.PI * rad * rad).toFixed(1)} cm\u00b2.`,
      1
    );
  }
  if (mode === 'arc') {
    const rad = pick(r, [5, 8, 10]);
    const ang = pick(r, [72, 90, 120]);
    return num(
      `A sector has radius ${rad} cm and angle ${ang}\u00b0. Find its arc length to 1 decimal place.`,
      Math.round((ang / 360) * 2 * Math.PI * rad * 10) / 10,
      [Math.round(2 * Math.PI * rad * 10) / 10, Math.round((ang / 360) * Math.PI * rad * rad * 10) / 10, Math.round((ang / 180) * Math.PI * rad * 10) / 10],
      `Arc = (${ang}/360) \u00d7 2\u03c0 \u00d7 ${rad} \u2248 ${((ang / 360) * 2 * Math.PI * rad).toFixed(1)} cm.`,
      1
    );
  }
  if (mode === 'centre') {
    const a = ri(r, 40, 150);
    return num(
      `The angle at the centre is ${a}\u00b0. What is the angle at the circumference on the same arc?`,
      a / 2,
      [a * 2, 180 - a, a],
      `The angle at the centre is twice the angle at the circumference, so it is ${a / 2}\u00b0.`
    );
  }
  if (mode === 'cyclic') {
    const a = ri(r, 60, 120);
    return num(
      `A cyclic quadrilateral has one angle of ${a}\u00b0. What is the opposite angle?`,
      180 - a,
      [360 - a, a, 90 - a],
      `Opposite angles sum to 180\u00b0, so the opposite angle is ${180 - a}\u00b0.`
    );
  }
  return mk(
    'What is the angle in a semicircle?',
    '90\u00b0',
    ['180\u00b0', '45\u00b0', '60\u00b0'],
    'The angle subtended by a diameter at the circumference is always 90\u00b0.'
  );
}

export function similarTransform(r: Rng, mode: string): Draft {
  if (mode === 'scale') {
    const a = pick(r, [3, 4, 5, 6]);
    const b = a * pick(r, [2, 3]);
    return mk(
      `Two similar triangles have corresponding sides ${a} cm and ${b} cm. What is the scale factor from small to large?`,
      `${b / a}`,
      [`${a / b}`, `${b - a}`, `${a * b}`],
      `Scale factor = ${b} \u00f7 ${a} = ${b / a}.`
    );
  }
  if (mode === 'missing') {
    const k = pick(r, [2, 3]);
    const a = ri(r, 3, 8);
    return num(
      `Two similar shapes have a scale factor of ${k}. A side on the smaller shape is ${a} cm. What is the matching side on the larger?`,
      a * k,
      [a + k, a / k, a * k * k],
      `${a} \u00d7 ${k} = ${a * k} cm.`
    );
  }
  if (mode === 'area') {
    const k = pick(r, [2, 3, 4]);
    return num(
      `Two similar shapes have a length scale factor of ${k}. What is the area scale factor?`,
      k * k,
      [k, k * k * k, k * 2],
      `Area scales by k\u00b2 = ${k * k}.`
    );
  }
  if (mode === 'volume') {
    const k = pick(r, [2, 3]);
    return num(
      `Two similar solids have a length scale factor of ${k}. What is the volume scale factor?`,
      k ** 3,
      [k, k * k, k ** 3 * 2],
      `Volume scales by k\u00b3 = ${k ** 3}.`
    );
  }
  if (mode === 'congruent') {
    return pick(r, [
      mk('Which of these is NOT a condition for congruent triangles?', 'AAA', ['SSS', 'SAS', 'RHS'], 'AAA fixes the shape but not the size, so it only proves similarity.'),
      mk('Congruent shapes always have:', 'The same size and shape', ['The same shape but different size', 'Equal angles only', 'The same area only'], 'Congruence means identical in shape and size.'),
    ]);
  }
  if (mode === 'negative') {
    return mk(
      'An enlargement by scale factor \u22122 about a centre places the image:',
      'On the opposite side of the centre, twice as far',
      ['On the same side, twice as far', 'Half the distance away', 'At the centre'],
      'The negative sign reverses direction and |2| doubles the distance.'
    );
  }
  if (mode === 'combine') {
    return mk(
      'Two reflections in parallel lines are equivalent to:',
      'A translation',
      ['A rotation', 'An enlargement', 'A single reflection'],
      'Reflecting in two parallel lines slides the shape by twice the gap.'
    );
  }
  if (mode === 'invariant') {
    return mk(
      'Which point is invariant under an enlargement about (2, 5)?',
      '(2, 5)',
      ['(0, 0)', '(5, 2)', '(1, 1)'],
      'The centre of enlargement does not move.'
    );
  }
  return mk(
    'A full description of a reflection must include:',
    'the mirror line',
    ['the centre and angle', 'a column vector', 'the scale factor'],
    'A reflection is defined by its mirror line.'
  );
}

export function solid(r: Rng, mode: string): Draft {
  if (mode === 'faces') {
    const shape = pick(r, ['cube', 'cuboid', 'triangular prism', 'square-based pyramid']);
    const data: Record<string, [string, string, string]> = {
      cube: ['6', '12', '8'],
      cuboid: ['6', '12', '8'],
      'triangular prism': ['5', '9', '6'],
      'square-based pyramid': ['5', '8', '5'],
    };
    const [f, e, v] = data[shape];
    return mk(
      `How many edges does a ${shape} have?`,
      e,
      [f, v, `${Number(e) + 2}`],
      `A ${shape} has ${f} faces, ${e} edges and ${v} vertices.`
    );
  }
  if (mode === 'euler') {
    const f = ri(r, 4, 8);
    const v = ri(r, 4, 9);
    return num(
      `A solid has ${f} faces and ${v} vertices. How many edges does it have?`,
      f + v - 2,
      [f + v, f + v + 2, f * v],
      `Euler: F + V \u2212 E = 2, so E = ${f + v - 2}.`
    );
  }
  if (mode === 'cylinder') {
    const rad = pick(r, [2, 3, 4, 5]);
    const h = ri(r, 4, 10);
    return num(
      `Find the volume of a cylinder with radius ${rad} cm and height ${h} cm, in terms of \u03c0.`,
      rad * rad * h,
      [2 * rad * h, rad * h, rad * rad * h * 2],
      `V = \u03c0r\u00b2h = ${rad * rad * h}\u03c0 cm\u00b3.`
    );
  }
  if (mode === 'sphere') {
    const rad = pick(r, [3, 4, 6]);
    return num(
      `Find the volume of a sphere of radius ${rad} cm, in terms of \u03c0 (1 d.p.).`,
      Math.round((4 / 3) * rad ** 3 * 10) / 10,
      [4 * rad ** 3, Math.round((1 / 3) * rad ** 3 * 10) / 10, 3 * rad ** 2],
      `V = 4/3\u03c0r\u00b3 = 4/3 \u00d7 ${rad ** 3}\u03c0 \u2248 ${((4 / 3) * rad ** 3).toFixed(1)}\u03c0 cm\u00b3.`,
      1
    );
  }
  if (mode === 'cone') {
    const rad = pick(r, [3, 4, 6]);
    const h = ri(r, 3, 9);
    return num(
      `Find the volume of a cone with radius ${rad} cm and height ${h} cm, in terms of \u03c0 (1 d.p.).`,
      Math.round((1 / 3) * rad * rad * h * 10) / 10,
      [rad * rad * h, 3 * rad * rad * h, Math.round((1 / 3) * rad * h * 10) / 10],
      `V = \u2153\u03c0r\u00b2h = \u2153 \u00d7 ${rad * rad} \u00d7 ${h}\u03c0 \u2248 ${((1 / 3) * rad * rad * h).toFixed(1)}\u03c0 cm\u00b3.`,
      1
    );
  }
  if (mode === 'surface') {
    const side = ri(r, 2, 7);
    return num(
      `Find the total surface area of a cube with side ${side} cm.`,
      6 * side * side,
      [side ** 3, 4 * side * side, side * side],
      `Six square faces of ${side * side} cm\u00b2 each give ${6 * side * side} cm\u00b2.`
    );
  }
  if (mode === 'curved') {
    const rad = pick(r, [3, 5, 7]);
    const h = ri(r, 4, 10);
    return num(
      `Find the curved surface area of a cylinder with radius ${rad} cm and height ${h} cm, in terms of \u03c0.`,
      2 * rad * h,
      [rad * h, rad * rad * h, 2 * rad * rad],
      `Curved surface area = 2\u03c0rh = ${2 * rad * h}\u03c0 cm\u00b2.`
    );
  }
  if (mode === 'frustum') {
    return mk(
      'A frustum is a cone with the top cut off. Its volume is found by:',
      'subtracting the small cone from the large cone',
      ['averaging the two radii', 'adding the two cone volumes', 'multiplying the radii'],
      'The removed cone is similar to the original, so its volume is subtracted.'
    );
  }
  return pick(r, [
    mk('The plan view of a solid is seen from:', 'Directly above', ['The front', 'The side', 'Below'], 'A plan is the top view looking down.'),
    mk('Which view shows the height and width of an object?', 'Front elevation', ['Plan', 'Side elevation only', 'None'], 'The front elevation shows width and height.'),
  ]);
}

export function loci(r: Rng, mode: string): Draft {
  if (mode === 'scale') {
    const k = pick(r, [50, 100, 200]);
    const cm = ri(r, 2, 8);
    return num(
      `On a 1 : ${k} drawing a wall measures ${cm} cm. What is the real length in metres?`,
      (cm * k) / 100,
      [cm * k, (cm * k) / 1000, (cm * k) / 10],
      `${cm} cm \u00d7 ${k} = ${cm * k} cm = ${(cm * k) / 100} m.`,
      2
    );
  }
  if (mode === 'loci') {
    return pick(r, [
      mk('The locus of points equidistant from two fixed points is:', 'The perpendicular bisector of the line joining them', ['A circle', 'The angle bisector', 'A parallel line'], 'Every point on the perpendicular bisector is the same distance from both points.'),
      mk('The locus of points a fixed distance from one point is:', 'A circle', ['A straight line', 'A parabola', 'Two parallel lines'], 'A constant distance from one point traces a circle.'),
      mk('The locus of points equidistant from two lines is:', 'The angle bisector', ['The perpendicular bisector', 'A circle', 'A parallel line'], 'The angle bisector is equidistant from both lines.'),
    ]);
  }
  if (mode === 'bearingBack') {
    const b = ri(r, 20, 160);
    return num(
      `The bearing of B from A is ${String(b).padStart(3, '0')}\u00b0. What is the bearing of A from B?`,
      b + 180,
      [b, 360 - b, 180 - b],
      `Back bearings differ by 180\u00b0: ${b} + 180 = ${b + 180}\u00b0.`
    );
  }
  if (mode === 'bearing') {
    return pick(r, [
      mk('A bearing of 040\u00b0 is measured:', 'Clockwise from north', ['Anticlockwise from north', 'Clockwise from east', 'From south'], 'Bearings always start at north and turn clockwise.'),
      mk('A bearing must be written with:', 'Three figures', ['One figure', 'Two figures', 'A decimal'], 'Bearings are given as three-digit numbers, e.g. 045\u00b0.'),
    ]);
  }
  return mk(
    'A scale of 1 : 50 means 1 cm represents:',
    '50 cm in real life',
    ['5 cm', '500 cm', '50 m'],
    'The second number gives the real measurement in the same unit.'
  );
}

export const geometryGcd = gcd;