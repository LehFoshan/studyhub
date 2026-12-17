import { chemicalElements, elementBySymbol } from '@/data/periodicTable/elements';
import type { ChemicalElement, ElementCategory } from '@/data/periodicTable/types';
import { compoundDatabase, type CompoundEntry } from '@/data/periodicTable/compounds';
import {
  condensedFormulas,
  displayedFormulas,
  type DisplayedStructure,
} from '@/data/periodicTable/structures';
import { findIsomerSet, type IsomerSet } from '@/data/periodicTable/isomers';

const SUBSCRIPTS: Record<string, string> = {
  '\u2080': '0',
  '\u2081': '1',
  '\u2082': '2',
  '\u2083': '3',
  '\u2084': '4',
  '\u2085': '5',
  '\u2086': '6',
  '\u2087': '7',
  '\u2088': '8',
  '\u2089': '9',
};

/** Cleans up typed input: unicode subscripts, spaces and charge symbols. */
export function normalizeFormula(input: string): string {
  return input
    .replace(/[\u2080-\u2089]/g, (ch) => SUBSCRIPTS[ch] ?? ch)
    .replace(/[\u207a\u207b\u00b2\u00b3\u2074]/g, '')
    .replace(/\s+/g, '')
    .replace(/[\u00b7\u2022\u2219\u30fb]/g, '\u00b7');
}

type Counts = Record<string, number>;

export interface FormulaPart {
  symbol: string;
  count: number;
  element: ChemicalElement;
  percent: number;
}

export interface ParsedFormula {
  raw: string;
  /** Symbols in the order typed, e.g. CH3COOH. */
  formula: string;
  counts: Counts;
  parts: FormulaPart[];
  molarMass: number;
  atomCount: number;
  unknown: string[];
  valid: boolean;
}

const isMetal = (element: ChemicalElement): boolean =>
  (['alkali-metal', 'alkaline-earth-metal', 'transition-metal', 'post-transition-metal', 'lanthanide', 'actinide'] as ElementCategory[]).includes(
    element.category
  );

const readDigits = (text: string, start: number): { value: number; next: number } => {
  let i = start;
  let digits = '';
  while (i < text.length && /[0-9]/.test(text[i])) {
    digits += text[i];
    i += 1;
  }
  return { value: digits ? Number(digits) : 1, next: i };
};

function parseSection(section: string): { counts: Counts; unknown: string[] } | null {
  const stack: Counts[] = [{}];
  const unknown: string[] = [];
  let i = 0;

  while (i < section.length) {
    const ch = section[i];

    if (ch === '(' || ch === '[') {
      stack.push({});
      i += 1;
      continue;
    }

    if (ch === ')' || ch === ']') {
      i += 1;
      const { value: multiplier, next } = readDigits(section, i);
      i = next;
      const group = stack.pop();
      if (!group) return null;
      const parent = stack[stack.length - 1];
      Object.keys(group).forEach((symbol) => {
        parent[symbol] = (parent[symbol] ?? 0) + group[symbol] * multiplier;
      });
      continue;
    }

    if (/[A-Z]/.test(ch)) {
      let symbol = ch;
      i += 1;
      if (i < section.length && /[a-z]/.test(section[i])) {
        const two = symbol + section[i];
        if (elementBySymbol.has(two)) {
          symbol = two;
          i += 1;
        }
      }
      const { value: count, next } = readDigits(section, i);
      i = next;
      if (!elementBySymbol.has(symbol)) {
        unknown.push(symbol);
        continue;
      }
      const top = stack[stack.length - 1];
      top[symbol] = (top[symbol] ?? 0) + count;
      continue;
    }

    return null;
  }

  if (stack.length !== 1) return null;
  return { counts: stack[0], unknown };
}

/** Parses a chemical formula, including brackets and hydrates such as CuSO4·5H2O. */
export function parseFormula(input: string): ParsedFormula | null {
  const cleaned = normalizeFormula(input);
  if (!cleaned || cleaned.length > 60) return null;

  const sections = cleaned.split('\u00b7');
  const total: Counts = {};
  const unknown: string[] = [];

  for (const section of sections) {
    let body = section;
    let leading = 1;
    const leadingMatch = body.match(/^([0-9]+)/);
    if (leadingMatch) {
      leading = Number(leadingMatch[1]);
      body = body.slice(leadingMatch[1].length);
    }
    if (!body) continue;
    const parsed = parseSection(body);
    if (!parsed) return null;
    unknown.push(...parsed.unknown);
    Object.keys(parsed.counts).forEach((symbol) => {
      total[symbol] = (total[symbol] ?? 0) + parsed.counts[symbol] * leading;
    });
  }

  if (Object.keys(total).length === 0) return null;

  const parts: FormulaPart[] = Object.keys(total)
    .map((symbol) => {
      const element = elementBySymbol.get(symbol)!;
      return { symbol, count: total[symbol], element, percent: 0 };
    })
    .sort((a, b) => a.element.number - b.element.number);

  const molarMass = parts.reduce((sum, part) => sum + part.element.mass * part.count, 0);
  const atomCount = parts.reduce((sum, part) => sum + part.count, 0);

  parts.forEach((part) => {
    part.percent = molarMass > 0 ? ((part.element.mass * part.count) / molarMass) * 100 : 0;
  });

  return {
    raw: input,
    formula: cleaned,
    counts: total,
    parts,
    molarMass,
    atomCount,
    unknown,
    valid: unknown.length === 0,
  };
}

/** Hill system key, used to match different ways of writing the same compound. */
export function hillKey(counts: Counts): string {
  const symbols = Object.keys(counts);
  const ordered = [
    ...(counts.C ? ['C'] : []),
    ...(counts.H ? ['H'] : []),
    ...symbols.filter((s) => s !== 'C' && s !== 'H').sort(),
  ];
  return ordered.map((symbol) => `${symbol}${counts[symbol] > 1 ? counts[symbol] : ''}`).join('');
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Highest whole number that divides every atom count (1 when already simplest). */
function commonDivisor(counts: Counts): number {
  const values = Object.keys(counts).map((symbol) => counts[symbol]);
  return values.reduce((acc, value) => gcd(acc, value), values[0] ?? 1) || 1;
}

/** Simplest whole-number ratio of the atoms, written in Hill order. */
export function empiricalFormulaOf(counts: Counts): string {
  const divisor = commonDivisor(counts);
  const reduced: Counts = {};
  Object.keys(counts).forEach((symbol) => {
    reduced[symbol] = counts[symbol] / divisor;
  });
  return hillKey(reduced);
}

/** Looks up a curated condensed structure and drawn structure for a formula. */
function findStructures(
  formula: string,
  curatedFormula?: string
): { condensed: string | null; displayed: DisplayedStructure | null } {
  const keys = [formula, curatedFormula].filter((key): key is string => Boolean(key));
  for (const key of keys) {
    const displayed = displayedFormulas[key];
    const condensed = condensedFormulas[key];
    if (displayed || condensed) {
      return { displayed: displayed ?? null, condensed: condensed ?? null };
    }
  }
  return { condensed: null, displayed: null };
}

let curatedIndex: Map<string, CompoundEntry> | null = null;

function getCurated(formula: string, counts: Counts): CompoundEntry | undefined {
  if (!curatedIndex) {
    curatedIndex = new Map<string, CompoundEntry>();
    compoundDatabase.forEach((entry) => {
      const parsed = parseFormula(entry.formula);
      if (parsed) curatedIndex!.set(hillKey(parsed.counts), entry);
    });
  }
  return curatedIndex.get(hillKey(counts)) ?? compoundDatabase.find((entry) => entry.formula === formula);
}

export interface CompoundAnalysis {
  /** Formula exactly as displayed, e.g. CH3COOH. */
  formula: string;
  /** Simplest whole-number ratio of the atoms, e.g. CH2O for glucose. */
  empiricalFormula: string;
  /** True when the empirical formula is the same as the molecular formula. */
  empiricalIsMolecular: boolean;
  name: string;
  type: string;
  generalFormula: string;
  /** Condensed structural formula, e.g. CH3\u2013CH2\u2013OH. Null when unknown. */
  structuralFormula: string | null;
  /** Drawn (displayed) formula, when a reliable structure is curated. */
  displayed: DisplayedStructure | null;
  /** Structural isomers sharing this molecular formula. */
  isomers: IsomerSet | null;
  molarMass: number;
  parts: FormulaPart[];
  atomCount: number;
  bonding: string;
  structure: string;
  properties: { label: string; reason: string }[];
  functionalGroups: { name: string; note: string }[];
  reactions: string[];
  uses: string[];
  ions: string[];
  organic: boolean;
  curated: boolean;
  unknown: string[];
}

const IONS: Record<string, string> = {
  H: 'hydrogen ion (H\u207a)',
  Li: 'lithium ion (Li\u207a)',
  Na: 'sodium ion (Na\u207a)',
  K: 'potassium ion (K\u207a)',
  Rb: 'rubidium ion (Rb\u207a)',
  Cs: 'caesium ion (Cs\u207a)',
  Mg: 'magnesium ion (Mg\u00b2\u207a)',
  Ca: 'calcium ion (Ca\u00b2\u207a)',
  Sr: 'strontium ion (Sr\u00b2\u207a)',
  Ba: 'barium ion (Ba\u00b2\u207a)',
  Al: 'aluminium ion (Al\u00b3\u207a)',
  Zn: 'zinc ion (Zn\u00b2\u207a)',
  Fe: 'iron ion (Fe\u00b2\u207a/Fe\u00b3\u207a)',
  Cu: 'copper ion (Cu\u00b2\u207a)',
  Ag: 'silver ion (Ag\u207a)',
  Pb: 'lead ion (Pb\u00b2\u207a)',
  NH4: 'ammonium ion (NH\u2084\u207a)',
  OH: 'hydroxide ion (OH\u207b)',
  Cl: 'chloride ion (Cl\u207b)',
  Br: 'bromide ion (Br\u207b)',
  I: 'iodide ion (I\u207b)',
  F: 'fluoride ion (F\u207b)',
  O: 'oxide ion (O\u00b2\u207b)',
  S: 'sulfide ion (S\u00b2\u207b)',
  NO3: 'nitrate ion (NO\u2083\u207b)',
  SO4: 'sulfate ion (SO\u2084\u00b2\u207b)',
  CO3: 'carbonate ion (CO\u2083\u00b2\u207b)',
  PO4: 'phosphate ion (PO\u2084\u00b3\u207b)',
  HCO3: 'hydrogencarbonate ion (HCO\u2083\u207b)',
  MnO4: 'permanganate ion (MnO\u2084\u207b)',
};

const ANION_NAMES: Record<string, string> = {
  Cl: 'chloride',
  Br: 'bromide',
  I: 'iodide',
  F: 'fluoride',
  O: 'oxide',
  S: 'sulfide',
  OH: 'hydroxide',
  NO3: 'nitrate',
  SO4: 'sulfate',
  CO3: 'carbonate',
  PO4: 'phosphate',
  HCO3: 'hydrogencarbonate',
  MnO4: 'manganate(VII)',
};

function buildIons(parts: FormulaPart[]): string[] {
  const ions: string[] = [];
  const symbols = parts.map((part) => part.symbol);

  parts.forEach((part) => {
    const direct = IONS[part.symbol];
    if (direct) {
      ions.push(direct);
      return;
    }
    if (isMetal(part.element)) {
      ions.push(`${part.element.name} ion (${part.symbol})`);
    } else {
      ions.push(`${part.element.name} atom (${part.symbol})`);
    }
  });

  // Recognise common polyatomic ions as a unit.
  const polyatomic: string[] = [];
  if (symbols.includes('N') && symbols.includes('O') && parts.some((p) => p.count >= 3)) {
    polyatomic.push('Possible nitrate ion (NO\u2083\u207b)');
  }
  if (symbols.includes('S') && symbols.includes('O') && (parts.find((p) => p.symbol === 'O')?.count ?? 0) >= 4) {
    polyatomic.push('Possible sulfate ion (SO\u2084\u00b2\u207b)');
  }
  if (symbols.includes('C') && (parts.find((p) => p.symbol === 'O')?.count ?? 0) >= 3 && !symbols.includes('H')) {
    polyatomic.push('Possible carbonate ion (CO\u2083\u00b2\u207b)');
  }
  return [...new Set([...polyatomic, ...ions])];
}

interface GroupRule {
  name: string;
  note: string;
  test: (formula: string, counts: Counts) => boolean;
}

const has = (counts: Counts, symbol: string) => (counts[symbol] ?? 0) > 0;

const ORGANIC_GROUPS: GroupRule[] = [
  {
    name: 'Carboxyl (\u2013COOH)',
    note: 'Acidic O\u2013H plus a polar C=O. Hydrogen bonds strongly, so boiling points are high; reacts with metals, carbonates and alcohols (esterification).',
    test: (formula) => /COOH/.test(formula),
  },
  {
    name: 'Ester (\u2013COO\u2013)',
    note: 'Polar but no O\u2013H, so it cannot hydrogen bond with itself: volatile, fruity-smelling liquids. Hydrolyses back to acid and alcohol.',
    test: (formula) => /COO(?!H)/.test(formula) || /OOC/.test(formula),
  },
  {
    name: 'Aldehyde (\u2013CHO)',
    note: 'Terminal carbonyl with an attached hydrogen, so it is easily oxidised \u2014 it reduces Tollens\u2019 and Fehling\u2019s reagents.',
    test: (formula) => /CHO/.test(formula) && !/COOH/.test(formula),
  },
  {
    name: 'Ketone (C=O between two carbons)',
    note: 'The carbonyl carbon carries no hydrogen, so it resists oxidation \u2014 it does not reduce Tollens\u2019 or Fehling\u2019s solution.',
    test: (formula, counts) =>
      /CO/.test(formula) && !/COOH|CHO|COO|HCO/.test(formula) && (counts.C ?? 0) >= 3,
  },
  {
    name: 'Phenolic \u2013OH (Ar\u2013OH)',
    note: 'The lone pair is delocalised into the ring, so the O\u2013H is weakly acidic and the ring is activated towards substitution.',
    test: (formula) => /C6H5OH|C6H4OH/.test(formula) || (/OH/.test(formula) && /C6H5/.test(formula)),
  },
  {
    name: 'Hydroxyl (\u2013OH, alcohol)',
    note: 'Hydrogen bonds between molecules, raising boiling point and giving miscibility with water. Oxidises to an aldehyde or ketone.',
    test: (formula) => /OH|HO/.test(formula) && !/COOH/.test(formula) && !/C6H5/.test(formula),
  },
  {
    name: 'Primary amine (\u2013NH\u2082)',
    note: 'The lone pair on nitrogen accepts protons, so the compound is basic and hydrogen bonds, raising the boiling point above an alkane.',
    test: (formula) => /NH2|NH/.test(formula),
  },
  {
    name: 'Amide (\u2013CONH\u2082)',
    note: 'The lone pair is delocalised into the carbonyl, so it is far less basic than an amine and forms strong hydrogen bonds.',
    test: (formula) => /CONH2|CONH/.test(formula),
  },
  {
    name: 'Nitrile (\u2013C\u2261N)',
    note: 'A polar, linear group with a strong dipole; the carbon is open to nucleophilic attack.',
    test: (formula) => /CN/.test(formula),
  },
  {
    name: 'Alkene (C=C)',
    note: 'Electron-rich double bond: adds bromine, hydrogen and water, and polymerises. Turns bromine water colourless.',
    test: (formula) => /C=C/.test(formula),
  },
  {
    name: 'Alkyne (C\u2261C)',
    note: 'Two \u03c0 bonds make it the most reactive hydrocarbon group: adds two moles of reagent per mole of compound.',
    test: (formula) => /C#C/.test(formula),
  },
  {
    name: 'Aromatic ring (benzene)',
    note: 'Delocalised \u03c0 electrons make the ring unusually stable, so it substitutes rather than adds.',
    test: (formula, counts) => /C6H5|C6H6|C6H4/.test(formula) && (counts.C ?? 0) >= 6,
  },
  {
    name: 'Haloalkane (C\u2013X)',
    note: 'A polar C\u2013X bond with \u03b4+ on carbon: attacked by nucleophiles (OH\u207b, CN\u207b, NH\u2083) or eliminated to an alkene.',
    test: (formula, counts) =>
      /Cl|Br|I/.test(formula) && (counts.C ?? 0) >= 1 && !/COOH|CHO/.test(formula),
  },
  {
    name: 'Ether (C\u2013O\u2013C)',
    note: 'Polar but with no O\u2013H, so it is volatile and only sparingly soluble in water; chemically quite unreactive.',
    test: (formula, counts) =>
      /COC|OCH2|OC/.test(formula) && !/CO|OH|COOH|CHO|COO/.test(formula) && (counts.C ?? 0) >= 2,
  },
];

function organicGeneralFormula(counts: Counts, formula: string, groups: { name: string }[]): string {
  const c = counts.C ?? 0;
  const h = counts.H ?? 0;
  const names = groups.map((group) => group.name).join(' | ');

  if (names.includes('Carboxyl')) return `C\u2099H\u2082\u2099\u208a\u2081COOH \u2014 carboxylic acid (n = ${Math.max(c - 1, 0)})`;
  if (names.includes('Ester')) return `C\u2099H\u2082\u2099\u208a\u2081COOC\u2098H\u2082\u2098\u208a\u2081 \u2014 ester`;
  if (names.includes('Aldehyde')) return `C\u2099H\u2082\u2099\u208a\u2081CHO \u2014 aldehyde (n = ${Math.max(c - 1, 0)})`;
  if (names.includes('Ketone')) return `C\u2099H\u2082\u2099\u208a\u2082CO \u2014 ketone`;
  if (names.includes('Aromatic ring')) return `C\u2099H\u2099 \u2014 arene (benzene ring)`;
  if (names.includes('Phenolic')) return `C\u2099H\u2082\u2099\u208b\u2087OH \u2014 phenol`;
  if (names.includes('Hydroxyl')) return `C\u2099H\u2082\u2099\u208a\u2081OH \u2014 alcohol (n = ${Math.max(c, 1)})`;
  if (names.includes('Primary amine')) return `C\u2099H\u2082\u2099\u208a\u2081NH\u2082 \u2014 primary amine`;
  if (names.includes('Haloalkane')) return `C\u2099H\u2082\u2099\u208a\u2081X \u2014 haloalkane`;
  if (names.includes('Alkene')) return `C\u2099H\u2082\u2099 \u2014 alkene (n = ${c})`;
  if (names.includes('Alkyne')) return `C\u2099H\u2082\u2099\u208b\u2082 \u2014 alkyne (n = ${c})`;

  const otherAtoms = Object.keys(counts).filter((symbol) => symbol !== 'C' && symbol !== 'H');
  if (otherAtoms.length === 0) {
    if (c > 0 && h === 2 * c) return `C\u2099H\u2082\u2099 \u2014 alkene or cycloalkane (n = ${c})`;
    if (c > 0 && h === 2 * c - 2) return `C\u2099H\u2082\u2099\u208b\u2082 \u2014 alkyne or diene (n = ${c})`;
    if (c > 0 && h === 2 * c + 2) return `C\u2099H\u2082\u2099\u208a\u2082 \u2014 alkane (n = ${c})`;
    return `C\u2099H\u2082\u2099\u208a\u2082 \u2014 hydrocarbon`;
  }
  if (has(counts, 'O')) {
    return `C\u2099H\u2098O\u2098 \u2014 oxygen-containing organic compound (the displayed structure is needed to fix the group)`;
  }
  return `${formula} \u2014 carbon-based compound containing ${otherAtoms.join(', ')}`;
}

function inorganicGeneralFormula(parts: FormulaPart[]): string {
  const symbols = parts.map((part) => part.symbol);
  const metals = parts.filter((part) => isMetal(part.element));
  const anion = symbols.find((symbol) => ANION_NAMES[symbol]);
  const anionName = anion ? ANION_NAMES[anion] : null;

  if (symbols.includes('H') && symbols.length === 2 && anion && anion !== 'O') {
    return `HX \u2014 a hydrogen ${anionName} (an acid that releases H\u207a in water)`;
  }
  if (symbols.includes('N') && symbols.includes('H')) {
    return 'NH\u2084X \u2014 an ammonium salt';
  }
  if (metals.length && anionName) {
    return `MX\u2099 \u2014 a metal ${anionName}, formed from a metal cation and a ${anionName} anion`;
  }
  if (parts.length === 1) {
    return `${parts[0].symbol}\u2082 \u2014 a diatomic element (or a noble gas with no bonds)`;
  }
  return `${parts.map((part) => `${part.symbol}${part.count > 1 ? part.count : ''}`).join('')} \u2014 ${parts
    .map((part) => part.element.name.toLowerCase())
    .join(' + ')}`;
}

function buildProperties(
  parts: FormulaPart[],
  type: string,
  groups: { name: string }[],
  organic: boolean
): { label: string; reason: string }[] {
  const properties: { label: string; reason: string }[] = [];
  const groupNames = groups.map((group) => group.name).join(' | ');
  const totalAtoms = parts.reduce((sum, part) => sum + part.count, 0);
  const hasHydrogen = parts.some((part) => part.symbol === 'H');
  const isIonic = type.startsWith('Ionic');
  const isElement = type.startsWith('Elemental') || type.startsWith('Free') || type.startsWith('Metallic');

  if (isIonic) {
    properties.push({
      label: 'High melting and boiling point',
      reason: 'Oppositely charged ions are held by many strong electrostatic attractions throughout the giant ionic lattice, so a large amount of energy is needed to separate them.',
    });
    properties.push({
      label: 'Conducts electricity when molten or in aqueous solution',
      reason: 'Melting or dissolving frees the ions from the lattice, so they become mobile charge carriers. The solid does not conduct because the ions cannot move.',
    });
    properties.push({
      label: 'Usually soluble in water but insoluble in organic solvents',
      reason: 'Polar water molecules surround the ions (ion\u2013dipole attraction). Non-polar solvents are not attracted to the ions, so the lattice stays intact.',
    });
    properties.push({
      label: 'Crystalline and brittle',
      reason: 'A regular repeating lattice forms crystals; if a layer shifts, like charges come side by side and the crystal splits.',
    });
  }

  if (type.includes('Covalent') && !organic && !isElement) {
    properties.push({
      label: 'Low melting and boiling point',
      reason: 'Discrete molecules are held together only by weak intermolecular forces (dipole\u2013dipole and London dispersion), not by breaking covalent bonds.',
    });
    properties.push({
      label: 'Does not conduct electricity',
      reason: 'There are no free ions and no delocalised electrons; all outer electrons are locked in covalent bonds.',
    });
  }

  if (type.startsWith('Metallic')) {
    properties.push({
      label: 'Conducts electricity and heat',
      reason: 'The delocalised electrons are free to move through the lattice, so they carry both charge and thermal energy.',
    });
    properties.push({
      label: 'Malleable and ductile',
      reason: 'Layers of cations can slide over one another without breaking the metallic bond, so the metal can be bent and drawn into wire.',
    });
    properties.push({
      label: 'High melting point',
      reason: 'The strength of the metallic bond rises with the number of delocalised electrons per atom, so melting needs a lot of energy.',
    });
  } else if (isElement) {
    properties.push({
      label: 'Elemental substance with no ionic bonding',
      reason: 'Only one type of atom is present, so bonding is either covalent within molecules or metallic between atoms.',
    });
  }

  if (/Carboxyl|Phenolic/.test(groupNames)) {
    properties.push({
      label: 'Acidic \u2014 reacts with bases and carbonates',
      reason: 'The O\u2013H group releases H\u207a; the conjugate base is stabilised by resonance, which is what makes the hydrogen acidic.',
    });
    properties.push({
      label: 'Very high boiling point for its size',
      reason: 'Two hydrogen bonds form between pairs of molecules, so they behave as a larger, heavier particle.',
    });
  }

  if (/Hydroxyl/.test(groupNames)) {
    properties.push({
      label: 'Hydrogen bonding gives a high boiling point and solubility in water',
      reason: 'The polar O\u2013H group both donates and accepts hydrogen bonds with neighbouring molecules and with water.',
    });
  }

  if (/Aldehyde|Ketone/.test(groupNames)) {
    properties.push({
      label: 'Polar carbonyl group \u2014 reactive to nucleophiles',
      reason: 'Oxygen is much more electronegative than carbon, so the carbonyl carbon carries \u03b4+ and is attacked by electron-rich species such as CN\u207b and H\u207b.',
    });
  }

  if (/Alkene|Alkyne/.test(groupNames)) {
    properties.push({
      label: 'Unsaturated \u2014 decolourises bromine water',
      reason: 'The \u03c0 electrons above and below the multiple bond attract bromine, which adds across it to give a colourless product.',
    });
  }

  if (/Haloalkane/.test(groupNames)) {
    properties.push({
      label: 'Reactive towards nucleophiles',
      reason: 'The C\u2013X bond is polar, so the \u03b4+ carbon is attacked and the halide ion is a good leaving group.',
    });
  }

  if (organic && /Alkane/.test(type)) {
    properties.push({
      label: 'Non-polar and unreactive towards acids and bases',
      reason: 'C\u2013C and C\u2013H bonds are almost non-polar, so only free-radical substitution (with halogens in UV light) will react.',
    });
  }

  if (!organic && hasHydrogen && parts.some((part) => ['N', 'S'].includes(part.symbol))) {
    properties.push({
      label: 'Hydrogen bonding is possible',
      reason: 'Hydrogen attached to N, O or F is strongly \u03b4+, so it can hydrogen bond to a lone pair on a neighbouring molecule.',
    });
  }

  properties.push({
    label: `Composition: ${parts.length} element${parts.length === 1 ? '' : 's'}, ${totalAtoms} atom${totalAtoms === 1 ? '' : 's'} per formula unit`,
    reason: 'Counting atoms in the formula gives the mole ratio, which is what all mass and gas-volume calculations start from.',
  });

  return properties;
}

function buildReactions(type: string, groups: { name: string }[], organic: boolean): string[] {
  const names = groups.map((group) => group.name).join(' | ');
  const reactions: string[] = [];

  if (type.startsWith('Ionic')) {
    reactions.push('Precipitation: add a solution of a second ion to form an insoluble salt.');
    reactions.push('Electrolysis (molten or aqueous) breaks the compound into its elements.');
    if (names.includes('Carbonate') || names.includes('Hydrogencarbonate')) {
      reactions.push('Reacts with acid to release carbon dioxide, which turns limewater milky.');
    }
  }
  if (type.includes('Covalent') && !organic) {
    reactions.push('Combustion in oxygen gives the corresponding oxides.');
    reactions.push('Hydrolysis with water breaks the polar bonds, usually forming an acid or hydroxide.');
  }
  if (/Carboxyl/.test(names)) {
    reactions.push('Acid + metal \u2192 salt + hydrogen.');
    reactions.push('Acid + alcohol \u21cc ester + water (esterification with a sulfuric acid catalyst).');
  }
  if (/Hydroxyl/.test(names)) {
    reactions.push('Oxidation with acidified dichromate(VI) gives an aldehyde, then a carboxylic acid.');
    reactions.push('Reacts with a carboxylic acid to form an ester.');
  }
  if (/Alkene|Alkyne/.test(names)) {
    reactions.push('Addition of bromine water: orange to colourless.');
    reactions.push('Addition polymerisation gives a long-chain polymer.');
  }
  if (/Haloalkane/.test(names)) {
    reactions.push('Nucleophilic substitution with aqueous hydroxide gives an alcohol.');
    reactions.push('Elimination with ethanolic hydroxide gives an alkene.');
  }
  if (organic && /Alkane/.test(type)) {
    reactions.push('Complete combustion gives carbon dioxide and water.');
    reactions.push('Free-radical substitution with chlorine in ultraviolet light.');
  }
  if (!reactions.length) {
    reactions.push('Undergoes typical reactions of its bonding type; write a balanced equation to check atom conservation.');
  }
  return reactions;
}

/** Rebuilds a formula with correct symbol capitalisation, e.g. HCL \u2192 HCl. */
export function correctCase(input: string): string | null {
  const cleaned = normalizeFormula(input);
  if (!cleaned) return null;
  let output = '';
  let i = 0;

  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (!/[A-Za-z]/.test(ch)) {
      output += ch;
      i += 1;
      continue;
    }
    const next = cleaned[i + 1] ?? '';
    if (/[A-Za-z]/.test(next)) {
      const two = (ch + next).toLowerCase();
      const match = chemicalElements.find((element) => element.symbol.toLowerCase() === two);
      if (match) {
        output += match.symbol;
        i += 2;
        continue;
      }
    }
    const one = ch.toUpperCase();
    if (elementBySymbol.has(one)) {
      output += one;
      i += 1;
      continue;
    }
    return null;
  }

  return output;
}

/** Analyses a typed formula and explains its structure, groups and properties. */
export function analyseFormula(input: string): CompoundAnalysis | null {
  let parsed = parseFormula(input);

  if ((!parsed || !parsed.valid) && input.trim()) {
    const corrected = correctCase(input);
    if (corrected) {
      const retry = parseFormula(corrected);
      if (retry && retry.valid) parsed = retry;
    }
  }

  if (!parsed || parsed.parts.length === 0) return null;
  if (!parsed.valid) {
    return {
      formula: parsed.formula,
      empiricalFormula: parsed.formula,
      empiricalIsMolecular: true,
      name: 'Unknown formula',
      type: 'Not recognised',
      structuralFormula: null,
      displayed: null,
      isomers: null,
      generalFormula: '\u2014',
      molarMass: 0,
      parts: parsed.parts,
      atomCount: parsed.atomCount,
      bonding: `The symbol${parsed.unknown.length > 1 ? 's' : ''} ${parsed.unknown.join(', ')} ${
        parsed.unknown.length > 1 ? 'are' : 'is'
      } not a real element. Check the capitalisation: the first letter is always uppercase and the second lowercase, as in NaCl or H\u2082O.`,
      structure: '\u2014',
      properties: [],
      functionalGroups: [],
      reactions: [],
      uses: [],
      ions: [],
      organic: false,
      curated: false,
      unknown: parsed.unknown,
    };
  }

  const curated = getCurated(parsed.formula, parsed.counts);
  const structures = findStructures(parsed.formula, curated?.formula);
  const simplestRatio = commonDivisor(parsed.counts) === 1;
  const empiricalFormula = simplestRatio ? parsed.formula : empiricalFormulaOf(parsed.counts);
  const empiricalIsMolecular = simplestRatio;
  const isomers = findIsomerSet(parsed.counts);
  const metals = parsed.parts.filter((part) => isMetal(part.element));
  const nonMetals = parsed.parts.filter((part) => !isMetal(part.element));
  const organic =
    nonMetals.some((part) => part.symbol === 'C') &&
    metals.length === 0 &&
    ((parsed.counts.H ?? 0) > 0 || /Cl|Br|I|F/.test(parsed.formula));

  const groups = organic
    ? ORGANIC_GROUPS.filter((rule) => rule.test(parsed.formula, parsed.counts)).map((rule) => ({
        name: rule.name,
        note: rule.note,
      }))
    : [];

  if (organic && groups.length === 0) {
    const carbon = parsed.counts.C ?? 0;
    const hydrogen = parsed.counts.H ?? 0;
    const onlyCarbonHydrogen = Object.keys(parsed.counts).every(
      (symbol) => symbol === 'C' || symbol === 'H'
    );
    if (onlyCarbonHydrogen && carbon > 0) {
      groups.push({
        name: 'Alkane (C\u2013C and C\u2013H bonds only)',
        note: 'Saturated hydrocarbon: no C=C double bond, so it reacts by free-radical substitution with halogens in ultraviolet light rather than by addition.',
      });
    }
  }

  let type: string;
  if (parsed.parts.length === 1) {
    if (parsed.parts[0].count > 1) {
      type = 'Elemental molecule';
    } else if (isMetal(parsed.parts[0].element)) {
      type = 'Metallic element (giant metal lattice)';
    } else {
      type = 'Free element (single atom)';
    }
  } else if (metals.length === 0) {
    type = organic ? 'Organic compound (covalent)' : 'Covalent (molecular) compound';
  } else if (nonMetals.length === 0) {
    type = 'Metallic mixture (alloy)';
  } else if (nonMetals.some((part) => ['O', 'S', 'Cl', 'Br', 'I', 'F', 'N'].includes(part.symbol))) {
    type = 'Ionic compound';
  } else {
    type = 'Covalent network or mixed bonding';
  }

  if (curated) {
    return {
      formula: curated.formula,
      empiricalFormula,
      empiricalIsMolecular,
      name: curated.name,
      type: curated.type,
      generalFormula: curated.generalFormula,
      structuralFormula: structures.condensed,
      displayed: structures.displayed,
      isomers,
      molarMass: parsed.molarMass,
      parts: parsed.parts,
      atomCount: parsed.atomCount,
      bonding: curated.bonding,
      structure: curated.structure,
      properties: [
        ...curated.properties,
        {
          label: `Molar mass ${parsed.molarMass.toFixed(2)} g/mol`,
          reason: 'Sum of the relative atomic masses multiplied by the number of each atom in the formula.',
        },
      ],
      functionalGroups: curated.functionalGroups,
      reactions: curated.reactions,
      uses: curated.uses,
      ions: buildIons(parsed.parts),
      organic,
      curated: true,
      unknown: [],
    };
  }

  const bonding = type.startsWith('Ionic')
    ? `${metals.map((part) => part.element.name).join(' and ')} transfers electron${
        metals.length > 1 ? 's' : ''
      } to ${nonMetals.map((part) => part.element.name).join(' and ')}, creating oppositely charged ions. The ions are then held in a giant lattice by electrostatic attraction.`
    : type.startsWith('Metallic')
    ? 'A giant lattice of positive metal cations surrounded by a sea of delocalised electrons. The electrostatic attraction between the ions and the electrons is the metallic bond, and it is why metals conduct and are malleable.'
    : type.startsWith('Elemental') || type.startsWith('Free')
    ? `Only ${parsed.parts[0].element.name.toLowerCase()} atoms are present, so the bonding is ${parsed.parts[0].count > 1 ? 'covalent within the molecule and weak dispersion forces between molecules' : 'not applicable because the atoms do not need to bond'}.`
    : organic
    ? `Covalent bonds between carbon and the other non-metal atoms. ${
        groups.length ? `The ${groups[0].name} group is the most chemically important feature.` : 'The molecule is largely non-polar overall.'
      }`
    : 'Covalent bonds between non-metal atoms, giving discrete molecules held together by weak intermolecular forces.';

  const structure = type.startsWith('Ionic')
    ? 'Giant ionic lattice: a regular three-dimensional arrangement in which each ion is surrounded by oppositely charged ions.'
    : type.startsWith('Metallic')
    ? 'Giant metallic lattice: layers of metal cations that can slide over one another, which makes the metal malleable and ductile.'
    : type.startsWith('Elemental') || type.startsWith('Free')
    ? 'Individual atoms or small molecules; the substance is held together only by weak intermolecular forces.'
    : organic
    ? 'Discrete covalent molecules. The carbon skeleton and the functional group together control the shape, polarity and therefore the physical properties.'
    : 'Discrete simple molecules, so the substance is a gas or a low-boiling liquid or solid.';

  return {
    formula: parsed.formula,
    empiricalFormula,
    empiricalIsMolecular,
    name: `Compound ${parsed.formula}`,
    type,
    generalFormula: organic
      ? organicGeneralFormula(parsed.counts, parsed.formula, groups)
      : inorganicGeneralFormula(parsed.parts),
    structuralFormula: structures.condensed,
    displayed: structures.displayed,
    isomers,
    molarMass: parsed.molarMass,
    parts: parsed.parts,
    atomCount: parsed.atomCount,
    bonding,
    structure,
    properties: buildProperties(parsed.parts, type, groups, organic),
    functionalGroups:
      groups.length > 0
        ? groups
        : [
            {
              name: 'No organic functional group',
              note: organic
                ? 'The molecular formula alone does not show a recognisable functional group. Drawing the displayed structure is needed to identify it.'
                : 'This is an inorganic species, so functional groups in the organic sense do not apply.',
            },
          ],
    reactions: buildReactions(type, groups, organic),
    uses: [],
    ions: type.startsWith('Ionic') ? buildIons(parsed.parts) : [],
    organic,
    curated: false,
    unknown: [],
  };
}

export const compoundExamples = [
  'NaCl',
  'H2O',
  'HCl',
  'H2SO4',
  'CO2',
  'NH3',
  'CaCO3',
  'NaOH',
  'CH4',
  'C2H5OH',
  'CH3COOH',
  'C6H12O6',
  'C6H6',
  'CuSO4',
  'KMnO4',
  'H2',
  'C4H10',
  'C2H6O',
];