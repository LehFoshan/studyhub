import { gcd, mk, num, pick, ri, type Draft, type Rng } from './helpers';

export function probability(r: Rng, mode: string): Draft {
  if (mode === 'basic') {
    const red = ri(r, 2, 8);
    const blue = ri(r, 2, 8);
    const green = ri(r, 1, 6);
    const total = red + blue + green;
    return mk(
      `A bag has ${red} red, ${blue} blue and ${green} green counters. What is P(red)?`,
      `${red}/${total}`,
      [`${blue}/${total}`, `${red}/${blue + green}`, `${red}/${total + 1}`],
      `There are ${total} counters, of which ${red} are red, so P = ${red}/${total}.`
    );
  }
  if (mode === 'complement') {
    const p = pick(r, [0.2, 0.35, 0.45, 0.6, 0.7]);
    return mk(
      `The probability of an event is ${p}. What is the probability it does not happen?`,
      `${Math.round((1 - p) * 100) / 100}`,
      [`${p}`, `${Math.round((1 + p) * 100) / 100}`, `${Math.round((p / 2) * 100) / 100}`],
      `Probabilities sum to 1, so 1 \u2212 ${p} = ${Math.round((1 - p) * 100) / 100}.`
    );
  }
  if (mode === 'product') {
    const a = pick(r, [0.2, 0.4, 0.5, 0.6]);
    const b = pick(r, [0.3, 0.5, 0.7]);
    return mk(
      `Two independent events have probabilities ${a} and ${b}. What is the probability both occur?`,
      `${Math.round(a * b * 100) / 100}`,
      [`${Math.round((a + b) * 100) / 100}`, `${Math.round((1 - a * b) * 100) / 100}`, `${Math.round((a * b + 0.1) * 100) / 100}`],
      `Multiply for independent events: ${a} \u00d7 ${b} = ${Math.round(a * b * 100) / 100}.`
    );
  }
  if (mode === 'tree') {
    return mk('A coin is flipped twice. What is the probability of two heads?', '1/4', ['1/2', '1/3', '3/4'], '\u00bd \u00d7 \u00bd = \u00bc.');
  }
  if (mode === 'treeConditional') {
    const red = ri(r, 3, 6);
    const total = red + pick(r, [3, 4, 5]);
    const second = red - 1;
    const g = gcd(red * second, total * (total - 1));
    return mk(
      `A bag has ${red} red and ${total - red} other counters. Two are taken without replacement. Find P(both red).`,
      `${(red * second) / g}/${(total * (total - 1)) / g}`,
      [`${red}/${total}`, `${red * red}/${total * total}`, `${red}/${total - 1}`],
      `${red}/${total} \u00d7 ${second}/${total - 1} = ${(red * second) / g}/${(total * (total - 1)) / g}.`
    );
  }
  if (mode === 'twoWay') {
    const boys = ri(r, 15, 30);
    const walk = ri(r, 5, boys - 3);
    return num(
      `A two-way table shows ${boys} boys, of whom ${walk} walk to school. How many boys do not walk?`,
      boys - walk,
      [boys, walk, boys + walk],
      `${boys} \u2212 ${walk} = ${boys - walk}.`
    );
  }
  if (mode === 'twoWayConditional') {
    const french = ri(r, 20, 50);
    const both = ri(r, 5, french - 5);
    return mk(
      `In a year group, ${french} students study French, of whom ${both} also study German. What is P(German given French)?`,
      `${both}/${french}`,
      [`${both}/100`, `${french}/100`, `${both}/${french - both}`],
      `Restrict the total to the ${french} French students: P = ${both}/${french}.`
    );
  }
  if (mode === 'relative') {
    const trials = pick(r, [40, 50, 60, 80]);
    const hits = Math.round(trials * pick(r, [0.2, 0.3, 0.45, 0.6]));
    return mk(
      `An event occurs ${hits} times in ${trials} trials. What is its relative frequency?`,
      `${Math.round((hits / trials) * 100) / 100}`,
      [`${hits}`, `${Math.round((hits / (trials + 10)) * 100) / 100}`, `${Math.round((trials / hits) * 100) / 100}`],
      `${hits} \u00f7 ${trials} = ${Math.round((hits / trials) * 100) / 100}.`
    );
  }
  if (mode === 'venn') {
    const a = ri(r, 10, 22);
    const b = ri(r, 8, 18);
    const both = ri(r, 2, 7);
    return num(
      `n(A) = ${a}, n(B) = ${b} and n(A \u2229 B) = ${both}. Find n(A \u222a B).`,
      a + b - both,
      [a + b, a + b + both, a - b],
      `${a} + ${b} \u2212 ${both} = ${a + b - both}.`
    );
  }
  if (mode === 'vennNeither') {
    const total = pick(r, [30, 35, 40, 45]);
    const a = ri(r, 12, 20);
    const b = ri(r, 10, 18);
    const both = ri(r, 3, 7);
    const either = a + b - both;
    return num(
      `In a class of ${total}, ${a} like tea, ${b} like coffee and ${both} like both. How many like neither?`,
      total - either,
      [either, total - a - b, both],
      `Tea or coffee = ${either}, so neither = ${total} \u2212 ${either} = ${total - either}.`
    );
  }
  if (mode === 'setNotation') {
    return pick(r, [
      mk('What does A \u2229 B mean?', 'Elements in both A and B', ['Elements in A or B', 'Elements not in A', 'All elements'], 'The intersection symbol \u2229 means "and".'),
      mk('What does A\u2032 represent?', 'Everything not in A', ['Everything in A', 'Everything in both', 'Nothing'], 'The complement of A is everything outside A in the universal set.'),
      mk('What does A \u222a B mean?', 'Elements in A or B (or both)', ['Elements in both only', 'Elements not in A', 'Nothing'], 'Union means in either set.'),
    ]);
  }
  const low = ri(r, 1, 4);
  const high = low + ri(r, 2, 4);
  const members = Array.from({ length: high - low }, (_, i) => low + 1 + i).join(', ');
  return mk(
    `Which integers satisfy ${low} < x \u2264 ${high}?`,
    members,
    [`${low}, ${high}`, `${high}`, `${low}, ${low + 1}`],
    `${low} is excluded by < and ${high} is included by \u2264, so the integers are ${members}.`
  );
}