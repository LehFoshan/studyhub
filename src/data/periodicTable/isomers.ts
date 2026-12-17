export interface IsomerEntry {
  name: string;
  /** Condensed structural formula, as written in mark schemes. */
  condensed: string;
  /** What distinguishes this isomer. */
  note: string;
}

export interface IsomerSet {
  /** Molecular formula shared by every isomer in the set. */
  formula: string;
  /** Headline shown in the interface. */
  label: string;
  /** Why these compounds count as structural isomers. */
  explanation: string;
  isomers: IsomerEntry[];
}

const STRUCTURAL_NOTE =
  'Structural isomers share a molecular formula but differ in how the atoms are joined, so they are different compounds with different properties.';

export const isomerSets: IsomerSet[] = [
  {
    formula: 'C4H10',
    label: 'Two isomers of C\u2084H\u2081\u2080',
    explanation: `${STRUCTURAL_NOTE} The carbon skeleton is either a straight chain or branched.`,
    isomers: [
      {
        name: 'Butane',
        condensed: 'CH\u2083\u2013CH\u2082\u2013CH\u2082\u2013CH\u2083',
        note: 'Straight four-carbon chain. Slightly higher boiling point (\u22120.5 \u00b0C) because the molecules pack more closely, so dispersion forces are stronger.',
      },
      {
        name: '2-methylpropane (isobutane)',
        condensed: 'CH\u2083\u2013CH(CH\u2083)\u2013CH\u2083',
        note: 'Branched chain. More compact, so weaker contact between molecules and a lower boiling point (\u221211.7 \u00b0C).',
      },
    ],
  },
  {
    formula: 'C5H12',
    label: 'Three isomers of C\u2085H\u2081\u2082',
    explanation: `${STRUCTURAL_NOTE} Boiling point falls as the chain becomes more branched.`,
    isomers: [
      { name: 'Pentane', condensed: 'CH\u2083\u2013CH\u2082\u2013CH\u2082\u2013CH\u2082\u2013CH\u2083', note: 'Straight chain, b.p. 36 \u00b0C.' },
      { name: '2-methylbutane (isopentane)', condensed: 'CH\u2083\u2013CH(CH\u2083)\u2013CH\u2082\u2013CH\u2083', note: 'One branch, b.p. 28 \u00b0C.' },
      { name: '2,2-dimethylpropane (neopentane)', condensed: 'C(CH\u2083)\u2084', note: 'Two branches on the same carbon, giving the most compact molecule and the lowest b.p. (9.5 \u00b0C).' },
    ],
  },
  {
    formula: 'C2H6O',
    label: 'Two isomers of C\u2082H\u2086O',
    explanation: `${STRUCTURAL_NOTE} Here the functional group itself changes, so the chemistry is completely different.`,
    isomers: [
      {
        name: 'Ethanol',
        condensed: 'CH\u2083\u2013CH\u2082\u2013OH',
        note: 'An alcohol: the O\u2013H group hydrogen bonds, so it boils at 78 \u00b0C and reacts with sodium and with carboxylic acids.',
      },
      {
        name: 'Methoxymethane (dimethyl ether)',
        condensed: 'CH\u2083\u2013O\u2013CH\u2083',
        note: 'An ether: no O\u2013H, so it cannot hydrogen bond with itself and boils far lower (\u221224 \u00b0C). It is also unreactive towards sodium.',
      },
    ],
  },
  {
    formula: 'C3H8O',
    label: 'Three isomers of C\u2083H\u2088O',
    explanation: `${STRUCTURAL_NOTE} The hydroxyl group can sit on the end carbon, the middle carbon, or be replaced by an ether link.`,
    isomers: [
      { name: 'Propan-1-ol', condensed: 'CH\u2083\u2013CH\u2082\u2013CH\u2082\u2013OH', note: 'Primary alcohol: oxidises to propanal, then propanoic acid.' },
      { name: 'Propan-2-ol', condensed: 'CH\u2083\u2013CH(OH)\u2013CH\u2083', note: 'Secondary alcohol: oxidises only as far as propanone, so it resists further oxidation.' },
      { name: 'Methoxyethane (ethyl methyl ether)', condensed: 'CH\u2083\u2013O\u2013CH\u2082\u2013CH\u2083', note: 'An ether with no O\u2013H, so a much lower boiling point and no reaction with sodium.' },
    ],
  },
  {
    formula: 'C3H6O',
    label: 'Two isomers of C\u2083H\u2086O',
    explanation: `${STRUCTURAL_NOTE} The same atoms form either an aldehyde or a ketone, which the Tollens\u2019 and Fehling\u2019s tests distinguish.`,
    isomers: [
      { name: 'Propanal', condensed: 'CH\u2083\u2013CH\u2082\u2013CHO', note: 'An aldehyde: reduces Tollens\u2019 reagent to a silver mirror and Fehling\u2019s solution to a brick-red precipitate.' },
      { name: 'Propanone (acetone)', condensed: 'CH\u2083\u2013CO\u2013CH\u2083', note: 'A ketone: the carbonyl carbon carries no hydrogen, so it does not reduce either reagent.' },
    ],
  },
  {
    formula: 'C2H4O2',
    label: 'Two isomers of C\u2082H\u2084O\u2082',
    explanation: `${STRUCTURAL_NOTE} The acidic hydrogen can belong to a carboxyl group or to an ester link.`,
    isomers: [
      { name: 'Ethanoic acid', condensed: 'CH\u2083\u2013COOH', note: 'A carboxylic acid: acidic pH, reacts with carbonates to give carbon dioxide, and forms esters with alcohols.' },
      { name: 'Methyl methanoate', condensed: 'H\u2013COO\u2013CH\u2083', note: 'An ester: neutral, volatile, fruity smelling, and hydrolyses back to methanol and methanoic acid.' },
    ],
  },
  {
    formula: 'C3H6O2',
    label: 'Three isomers of C\u2083H\u2086O\u2082',
    explanation: `${STRUCTURAL_NOTE} One carboxylic acid and two esters share this formula.`,
    isomers: [
      { name: 'Propanoic acid', condensed: 'CH\u2083\u2013CH\u2082\u2013COOH', note: 'A carboxylic acid: acidic, hydrogen bonded, and reacts with carbonates.' },
      { name: 'Methyl ethanoate', condensed: 'CH\u2083\u2013COO\u2013CH\u2083', note: 'An ester with a pleasant smell and no acidic hydrogen.' },
      { name: 'Ethyl methanoate', condensed: 'H\u2013COO\u2013CH\u2082\u2013CH\u2083', note: 'An ester whose C\u2013H on the carbonyl carbon makes it mild reducing, unlike most esters.' },
    ],
  },
  {
    formula: 'C4H8O2',
    label: 'Three isomers of C\u2084H\u2088O\u2082',
    explanation: `${STRUCTURAL_NOTE} Same formula, but the acid and the two esters behave very differently with sodium carbonate.`,
    isomers: [
      { name: 'Butanoic acid', condensed: 'CH\u2083\u2013CH\u2082\u2013CH\u2082\u2013COOH', note: 'Carboxylic acid: gives carbon dioxide with sodium carbonate and has a rancid smell.' },
      { name: 'Ethyl ethanoate', condensed: 'CH\u2083\u2013COO\u2013CH\u2082\u2013CH\u2083', note: 'Ester used as a solvent and fruity flavouring; no reaction with carbonates.' },
      { name: 'Methyl propanoate', condensed: 'CH\u2083\u2013CH\u2082\u2013COO\u2013CH\u2083', note: 'Ester with a different smell and different hydrolysis products.' },
    ],
  },
  {
    formula: 'C4H10O',
    label: 'Four isomers of C\u2084H\u2081\u2080O',
    explanation: `${STRUCTURAL_NOTE} The \u2013OH can be on a terminal carbon, on the second carbon, or replaced by an ether oxygen.`,
    isomers: [
      { name: 'Butan-1-ol', condensed: 'CH\u2083\u2013CH\u2082\u2013CH\u2082\u2013CH\u2082\u2013OH', note: 'Primary alcohol, oxidises all the way to butanoic acid.' },
      { name: 'Butan-2-ol', condensed: 'CH\u2083\u2013CH(OH)\u2013CH\u2082\u2013CH\u2083', note: 'Secondary alcohol, oxidises only to butanone. It also exists as two optical isomers.' },
      { name: '2-methylpropan-1-ol', condensed: '(CH\u2083)\u2082CH\u2013CH\u2082\u2013OH', note: 'Branched primary alcohol with a lower boiling point than its straight-chain isomer.' },
      { name: 'Ethoxyethane (diethyl ether)', condensed: 'CH\u2083\u2013CH\u2082\u2013O\u2013CH\u2082\u2013CH\u2083', note: 'An ether: no hydrogen bonding between its own molecules, so it is very volatile (b.p. 35 \u00b0C).' },
    ],
  },
  {
    formula: 'C4H8',
    label: 'Four isomers of C\u2084H\u2088',
    explanation: `${STRUCTURAL_NOTE} The position of the C=C bond, chain branching, and cis/trans geometry all give separate compounds.`,
    isomers: [
      { name: 'But-1-ene', condensed: 'CH\u2082=CH\u2013CH\u2082\u2013CH\u2083', note: 'The double bond is at the end of the chain.' },
      { name: '(Z)-but-2-ene', condensed: 'CH\u2083\u2013CH=CH\u2013CH\u2083 (both CH\u2083 on the same side)', note: 'The two groups on one side make the molecule polar overall, raising its boiling point slightly above the trans isomer.' },
      { name: '(E)-but-2-ene', condensed: 'CH\u2083\u2013CH=CH\u2013CH\u2083 (CH\u2083 on opposite sides)', note: 'The more symmetrical trans arrangement packs better and has a lower melting point.' },
      { name: '2-methylpropene', condensed: 'CH\u2082=C(CH\u2083)\u2082', note: 'Branched, with the double bond on the central carbon. Not the same compound as any butene.' },
    ],
  },
  {
    formula: 'C3H6',
    label: 'Two isomers of C\u2083H\u2086',
    explanation: `${STRUCTURAL_NOTE} One is an open chain with a double bond, the other is a strained three-membered ring.`,
    isomers: [
      { name: 'Propene', condensed: 'CH\u2082=CH\u2013CH\u2083', note: 'An alkene: decolourises bromine water by addition across the C=C bond.' },
      { name: 'Cyclopropane', condensed: 'Three-membered carbon ring', note: 'A cyclic alkane. The ring is highly strained, so it is more reactive than a normal alkane, but it is a completely different compound from propene.' },
    ],
  },
  {
    formula: 'C2H4Cl2',
    label: 'Two isomers of C\u2082H\u2084Cl\u2082',
    explanation: `${STRUCTURAL_NOTE} Both chlorines can sit on the same carbon or on different carbons.`,
    isomers: [
      { name: '1,1-dichloroethane', condensed: 'CH\u2083\u2013CHCl\u2082', note: 'Both chlorines on the same carbon.' },
      { name: '1,2-dichloroethane', condensed: 'CH\u2082Cl\u2013CH\u2082Cl', note: 'One chlorine on each carbon; used to make PVC.' },
    ],
  },
  {
    formula: 'C2H4O',
    label: 'Two isomers of C\u2082H\u2084O',
    explanation: `${STRUCTURAL_NOTE} An open-chain aldehyde and a three-membered epoxide ring share this formula.`,
    isomers: [
      { name: 'Ethanal', condensed: 'CH\u2083\u2013CHO', note: 'An aldehyde, an open-chain molecule that reduces Tollens\u2019 reagent.' },
      { name: 'Oxirane (ethylene oxide)', condensed: 'Three-membered C\u2013C\u2013O ring', note: 'A cyclic ether. The ring strain makes it react with nucleophiles by ring opening, unlike a normal ether.' },
    ],
  },
];

/** Counts the atoms in a flat formula, so isomers can be matched by composition. */
function signature(formula: string): string {
  const counts: Record<string, number> = {};
  const pattern = /([A-Z][a-z]?)(\d*)/g;
  let match = pattern.exec(formula);
  while (match) {
    const [, symbol, digits] = match;
    counts[symbol] = (counts[symbol] ?? 0) + (digits ? Number(digits) : 1);
    match = pattern.exec(formula);
  }
  return Object.keys(counts)
    .sort()
    .map((symbol) => `${symbol}${counts[symbol]}`)
    .join('');
}

const isomerIndex = new Map<string, IsomerSet>(
  isomerSets.map((set) => [signature(set.formula), set])
);

/** Finds the structural isomers that share the composition of a parsed formula. */
export function findIsomerSet(counts: Record<string, number>): IsomerSet | null {
  const key = Object.keys(counts)
    .sort()
    .map((symbol) => `${symbol}${counts[symbol]}`)
    .join('');
  return isomerIndex.get(key) ?? null;
}