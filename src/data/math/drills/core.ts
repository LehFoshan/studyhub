import type { MathMcq } from '../types';
import { hash, LEVEL_DIFF, rng, type Draft, type Rng } from './helpers';
import { algebraGeneric, algebraRules, algebraicFractions, expand, factorise, functions, inequality, linearSolve, quadratic, sequence, simultaneous, surds } from './algebra';
import { graphCurve, graphLine, graphReal } from './graphs';
import { measure, percentage, proportion, ratioShare } from './finance';
import { angles, area, circleFacts, loci, similarTransform, solid } from './geometry';
import { trig, vectors } from './trig';
import { probability } from './probability';
import { statistics } from './statistics';

type Mode = { fn: (r: Rng, mode: string) => Draft; modes: string[] };

function route(title: string, section: string): Mode | null {
  const t = title.toLowerCase();
  const has = (...words: string[]) => words.some((w) => t.includes(w));

  if (section === 'Algebra') {
    if (has('surds')) return { fn: surds, modes: ['simplify', 'multiply', 'add', 'rationalise', 'square'] };
    if (has('algebraic fractions')) return { fn: algebraicFractions, modes: ['simplifyDiff', 'simplifyFactor', 'add', 'multiply', 'cancel'] };
    if (has('indices', 'powers and roots')) return { fn: algebraRules, modes: ['power', 'root', 'negative', 'multiply', 'zero'] };
    if (has('expanding')) return { fn: expand, modes: ['single', 'double', 'triple'] };
    if (has('factoris')) return { fn: factorise, modes: ['hcf', 'quad1', 'quad2', 'diff'] };
    if (has('quadratic formula')) return { fn: quadratic, modes: ['discriminant', 'vertex'] };
    if (has('completing the square')) return { fn: quadratic, modes: ['completesq', 'completesq2'] };
    if (has('solving quadratics', 'quadratic equations')) return { fn: quadratic, modes: ['solve', 'vertex'] };
    if (has('sequence')) return { fn: sequence, modes: ['nth', 'formula', 'surds', 'quadseq', 'difference'] };
    if (has('inequalit')) return { fn: inequality, modes: ['numberline', 'solve', 'quadratic', 'graphical'] };
    if (has('simultaneous')) return { fn: simultaneous, modes: ['linear', 'nonlinear'] };
    if (has('function') || has('proof') || has('equations to learn')) return { fn: functions, modes: ['machine', 'machineReverse', 'evaluate', 'composite', 'inverse', 'proof'] };
    if (has('rearranging')) return { fn: linearSolve, modes: ['rearrange', 'twice'] };
    if (has('solving equations', 'substitution', 'forming expressions')) return { fn: linearSolve, modes: ['solve', 'brackets', 'bothSides'] };
    return { fn: algebraGeneric, modes: ['simplify', 'likeTerms2', 'expand1', 'solve', 'substitute', 'factor'] };
  }

  if (section === 'Graphs') {
    if (has('gradient', 'y = mx + c', 'coordinates', 'drawing straight', 'parallel', 'perpendicular')) return { fn: graphLine, modes: ['gradient', 'intercept', 'point', 'midpoint', 'parallel', 'perpendicular'] };
    if (has('distance', 'velocity', 'real-life', 'area under', 'line graphs')) return { fn: graphReal, modes: ['distance', 'velocityArea', 'acceleration', 'areaTrapezium', 'real'] };
    return { fn: graphCurve, modes: ['shape', 'exponential', 'turning', 'circle', 'trig', 'transform'] };
  }

  if (section === 'Ratio, Proportion and Finance') {
    if (has('ratio')) return { fn: ratioShare, modes: ['simplify', 'share', 'fromShare', 'combine'] };
    if (has('proportion')) return { fn: proportion, modes: ['unitary', 'inverse', 'directK', 'inverseK'] };
    if (has('percent')) return { fn: percentage, modes: ['basic', 'express', 'reverse', 'compound'] };
    if (has('money', 'best buys')) return { fn: percentage, modes: ['money', 'bestbuy', 'basic'] };
    return { fn: measure, modes: ['units', 'density', 'speed', 'pressure', 'mass', 'force'] };
  }

  if (section === 'Geometry') {
    if (has('angle', 'polygon', 'symmetry', 'quadrilateral')) return { fn: angles, modes: ['line', 'point', 'triangle', 'ratioAngles', 'parallel', 'quad', 'polygon', 'exterior', 'symmetry'] };
    if (has('areas of shapes', 'perimeter')) return { fn: area, modes: ['triangle', 'parallelogram', 'trapezium', 'circle', 'circumference', 'perimeter', 'compound', 'semicircle'] };
    if (has('circle')) return { fn: circleFacts, modes: ['sector', 'arc', 'centre', 'cyclic', 'semicircle'] };
    if (has('similar', 'congruent', 'transformation', 'enlargement', 'invariant')) return { fn: similarTransform, modes: ['scale', 'missing', 'area', 'volume', 'congruent', 'negative', 'combine', 'invariant', 'describe'] };
    if (has('volume', 'surface', '3d shapes', 'frustums', 'projection')) return { fn: solid, modes: ['faces', 'euler', 'cylinder', 'sphere', 'cone', 'surface', 'curved', 'frustum', 'projection'] };
    return { fn: loci, modes: ['scale', 'loci', 'bearing', 'bearingBack'] };
  }

  if (section === 'Trigonometry and Vectors') {
    if (has('vector')) return { fn: vectors, modes: ['add', 'scalar', 'magnitude', 'parallel'] };
    if (has('pythagoras', 'trigonometry')) return { fn: trig, modes: ['pythagoras', 'pythagorasShort', 'ratio', 'exact'] };
    if (has('sine')) return { fn: trig, modes: ['sineRule', 'exact'] };
    if (has('cosine')) return { fn: trig, modes: ['cosineRule', 'exact'] };
    return { fn: trig, modes: ['pythagoras', 'ratio', 'exact', 'sineRule', 'cosineRule', 'threeD'] };
  }

  if (section === 'Probability') {
    if (has('tree')) return { fn: probability, modes: ['tree', 'treeConditional', 'product'] };
    if (has('two-way')) return { fn: probability, modes: ['twoWay', 'twoWayConditional'] };
    if (has('venn')) return { fn: probability, modes: ['venn', 'vennNeither', 'setNotation'] };
    if (has('set notation')) return { fn: probability, modes: ['setNotation', 'twoWay'] };
    if (has('frequency')) return { fn: probability, modes: ['relative', 'twoWay'] };
    if (has('product')) return { fn: probability, modes: ['product', 'basic'] };
    return { fn: probability, modes: ['basic', 'complement', 'product', 'treeConditional', 'twoWay', 'relative'] };
  }

  if (section === 'Statistics') {
    if (has('type of data', 'sampling')) return { fn: statistics, modes: ['dataTypes', 'sampling', 'capture', 'stemLeaf', 'pictogram'] };
    if (has('mean, median', 'data sampling', 'frequency tables', 'grouped', 'estimating the mean')) return { fn: statistics, modes: ['averages', 'median', 'meanMissing', 'freqTable', 'groupedMidpoint', 'groupedReason'] };
    if (has('box plots', 'cumulative')) return { fn: statistics, modes: ['quartile', 'cumulative'] };
    if (has('histogram', 'frequency polygon')) return { fn: statistics, modes: ['freqDensity', 'histogramArea', 'frequencyPolygon'] };
    if (has('pie chart')) return { fn: statistics, modes: ['pieAngle'] };
    if (has('scatter')) return { fn: statistics, modes: ['scatter', 'averages', 'median', 'freqTable'] };
    if (has('stem', 'pictograph', 'bar graph', 'capture')) return { fn: statistics, modes: ['stemLeaf', 'pictogram', 'capture'] };
    return { fn: statistics, modes: ['averages', 'median', 'quartile', 'histogramArea', 'pieAngle'] };
  }

  return null;
}

export const CORE_DRILLS_PER_TOPIC = 13;

export function buildCoreDrills(title: string, level: string, section: string): MathMcq[] {
  const mode = route(title, section);
  if (!mode) return [];
  const rand = rng(hash(`${section}:${title}`) + 29);
  const drafts: Draft[] = [];
  const seen = new Set<string>();
  let guard = 0;

  while (drafts.length < CORE_DRILLS_PER_TOPIC && guard < 500) {
    guard += 1;
    const chosen = mode.modes[drafts.length % mode.modes.length];
    const draft = mode.fn(rand, chosen);
    if (!draft || seen.has(draft.q)) continue;
    seen.add(draft.q);
    drafts.push(draft);
  }

  // Guarantee a full deck: top up with on-strand practice if a generator ran dry.
  const fallbacks: Record<string, Mode> = {
    Algebra: { fn: algebraGeneric, modes: ['simplify', 'expand1', 'solve', 'substitute'] },
    Graphs: { fn: graphLine, modes: ['gradient', 'intercept', 'point', 'midpoint'] },
    'Ratio, Proportion and Finance': { fn: percentage, modes: ['basic', 'express', 'money'] },
    Geometry: { fn: area, modes: ['triangle', 'trapezium', 'perimeter', 'compound'] },
    'Trigonometry and Vectors': { fn: trig, modes: ['pythagoras', 'ratio', 'sineRule'] },
    Probability: { fn: probability, modes: ['basic', 'complement', 'product'] },
    Statistics: { fn: statistics, modes: ['averages', 'median', 'freqTable'] },
  };
  const backup = fallbacks[section];
  let extra = 0;
  while (backup && drafts.length < CORE_DRILLS_PER_TOPIC && extra < 400) {
    extra += 1;
    const draft = backup.fn(rand, backup.modes[drafts.length % backup.modes.length]);
    if (!draft || seen.has(draft.q)) continue;
    seen.add(draft.q);
    drafts.push(draft);
  }

  const difficulty = LEVEL_DIFF(level);

  return drafts.map((draft) => {
    const options = [draft.correct, ...draft.wrong];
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