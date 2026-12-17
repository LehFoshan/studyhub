/**
 * Displayed (drawn) formula data.
 *
 * Atoms sit on a simple grid: `col` runs left to right and `row` runs top to
 * bottom, so a bond is just a line between two grid positions. Annotations keep
 * every diagram to exam-accurate bond arrangements rather than a guess made
 * from the molecular formula.
 */
export interface StructureAtom {
  id: string;
  symbol: string;
  col: number;
  row: number;
  /** Charge shown as a superscript, e.g. '+' or '\u2212'. */
  charge?: string;
}

export interface StructureBond {
  from: string;
  to: string;
  /** Bond order: 1 single, 2 double, 3 triple. Defaults to 1. */
  order?: 1 | 2 | 3;
}

export interface DisplayedStructure {
  atoms: StructureAtom[];
  bonds: StructureBond[];
  /** Short line shown under the diagram. */
  caption: string;
}

export const displayedFormulas: Record<string, DisplayedStructure> = {
  H2O: {
    atoms: [
      { id: 'o', symbol: 'O', col: 1, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 0 },
      { id: 'h2', symbol: 'H', col: 2, row: 0 },
    ],
    bonds: [
      { from: 'o', to: 'h1' },
      { from: 'o', to: 'h2' },
    ],
    caption: 'Bent (104.5\u00b0). The two lone pairs on oxygen give the hydrogen bonding.',
  },
  CO2: {
    atoms: [
      { id: 'c', symbol: 'C', col: 1, row: 0 },
      { id: 'o1', symbol: 'O', col: 0, row: 0 },
      { id: 'o2', symbol: 'O', col: 2, row: 0 },
    ],
    bonds: [
      { from: 'c', to: 'o1', order: 2 },
      { from: 'c', to: 'o2', order: 2 },
    ],
    caption: 'Linear (180\u00b0). The two C=O dipoles cancel, so the molecule is non-polar overall.',
  },
  NH3: {
    atoms: [
      { id: 'n', symbol: 'N', col: 1, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 0 },
      { id: 'h2', symbol: 'H', col: 2, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
    ],
    bonds: [
      { from: 'n', to: 'h1' },
      { from: 'n', to: 'h2' },
      { from: 'n', to: 'h3' },
    ],
    caption: 'Trigonal pyramidal (107\u00b0). The lone pair on nitrogen is the basic site.',
  },
  CH4: {
    atoms: [
      { id: 'c', symbol: 'C', col: 1, row: 1 },
      { id: 'h1', symbol: 'H', col: 1, row: 0 },
      { id: 'h2', symbol: 'H', col: 0, row: 1 },
      { id: 'h3', symbol: 'H', col: 2, row: 1 },
      { id: 'h4', symbol: 'H', col: 1, row: 2 },
    ],
    bonds: [
      { from: 'c', to: 'h1' },
      { from: 'c', to: 'h2' },
      { from: 'c', to: 'h3' },
      { from: 'c', to: 'h4' },
    ],
    caption: 'Tetrahedral (109.5\u00b0). Four identical C\u2013H bonds, so no permanent dipole.',
  },
  HCl: {
    atoms: [
      { id: 'h', symbol: 'H', col: 0, row: 1 },
      { id: 'cl', symbol: 'Cl', col: 2, row: 1 },
    ],
    bonds: [{ from: 'h', to: 'cl' }],
    caption: 'Single polar H\u2013Cl bond. It ionises fully in water, so it is a strong acid.',
  },
  NaCl: {
    atoms: [
      { id: 'na', symbol: 'Na', col: 0, row: 1, charge: '+' },
      { id: 'cl', symbol: 'Cl', col: 2, row: 1, charge: '\u2212' },
    ],
    bonds: [],
    caption: 'Ionic, so there is no shared bond: the ions are held in a giant lattice by electrostatic attraction.',
  },
  C2H6: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 3, row: 1 },
      { id: 'h1', symbol: 'H', col: 1, row: 0 },
      { id: 'h2', symbol: 'H', col: 0, row: 1 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
      { id: 'h4', symbol: 'H', col: 3, row: 0 },
      { id: 'h5', symbol: 'H', col: 4, row: 1 },
      { id: 'h6', symbol: 'H', col: 3, row: 2 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c2', to: 'h4' },
      { from: 'c2', to: 'h5' },
      { from: 'c2', to: 'h6' },
    ],
    caption: 'Two tetrahedral carbons joined by one C\u2013C single bond, with free rotation about it.',
  },
  C3H8: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 2, row: 1 },
      { id: 'c3', symbol: 'C', col: 3, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
      { id: 'h4', symbol: 'H', col: 2, row: 0 },
      { id: 'h5', symbol: 'H', col: 2, row: 2 },
      { id: 'h6', symbol: 'H', col: 3, row: 0 },
      { id: 'h7', symbol: 'H', col: 3, row: 2 },
      { id: 'h8', symbol: 'H', col: 4, row: 1 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'c3' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c2', to: 'h4' },
      { from: 'c2', to: 'h5' },
      { from: 'c3', to: 'h6' },
      { from: 'c3', to: 'h7' },
      { from: 'c3', to: 'h8' },
    ],
    caption: 'Three-carbon chain. The zig-zag is the 109.5\u00b0 bond angle, not a straight line.',
  },
  C4H10: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 2, row: 1 },
      { id: 'c3', symbol: 'C', col: 3, row: 1 },
      { id: 'c4', symbol: 'C', col: 4, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
      { id: 'h4', symbol: 'H', col: 2, row: 0 },
      { id: 'h5', symbol: 'H', col: 2, row: 2 },
      { id: 'h6', symbol: 'H', col: 3, row: 0 },
      { id: 'h7', symbol: 'H', col: 3, row: 2 },
      { id: 'h8', symbol: 'H', col: 4, row: 0 },
      { id: 'h9', symbol: 'H', col: 4, row: 2 },
      { id: 'h10', symbol: 'H', col: 5, row: 1 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'c3' },
      { from: 'c3', to: 'c4' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c2', to: 'h4' },
      { from: 'c2', to: 'h5' },
      { from: 'c3', to: 'h6' },
      { from: 'c3', to: 'h7' },
      { from: 'c4', to: 'h8' },
      { from: 'c4', to: 'h9' },
      { from: 'c4', to: 'h10' },
    ],
    caption: 'Butane: the straight four-carbon chain. Its isomer 2-methylpropane has a branched chain.',
  },
  C2H4: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 3, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 0 },
      { id: 'h2', symbol: 'H', col: 0, row: 2 },
      { id: 'h3', symbol: 'H', col: 4, row: 0 },
      { id: 'h4', symbol: 'H', col: 4, row: 2 },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c2', to: 'h3' },
      { from: 'c2', to: 'h4' },
    ],
    caption: 'Planar, 120\u00b0 bond angles. The \u03c0 cloud above and below the C=C bond is what bromine attacks.',
  },
  C2H2: {
    atoms: [
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 3, row: 1 },
      { id: 'h2', symbol: 'H', col: 4, row: 1 },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 3 },
      { from: 'c1', to: 'h1' },
      { from: 'c2', to: 'h2' },
    ],
    caption: 'Linear (180\u00b0) with a C\u2261C triple bond, so two moles of reagent can add across it.',
  },
  CH3OH: {
    atoms: [
      { id: 'c', symbol: 'C', col: 1, row: 1 },
      { id: 'o', symbol: 'O', col: 2, row: 1 },
      { id: 'ho', symbol: 'H', col: 3, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
    ],
    bonds: [
      { from: 'c', to: 'o' },
      { from: 'o', to: 'ho' },
      { from: 'c', to: 'h1' },
      { from: 'c', to: 'h2' },
      { from: 'c', to: 'h3' },
    ],
    caption: 'The O\u2013H group is the hydrogen-bonding end, which is why methanol mixes with water completely.',
  },
  C2H5OH: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 2, row: 1 },
      { id: 'o', symbol: 'O', col: 3, row: 1 },
      { id: 'ho', symbol: 'H', col: 4, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
      { id: 'h4', symbol: 'H', col: 2, row: 0 },
      { id: 'h5', symbol: 'H', col: 2, row: 2 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'o' },
      { from: 'o', to: 'ho' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c2', to: 'h4' },
      { from: 'c2', to: 'h5' },
    ],
    caption: 'Ethanol: the hydroxyl group sits on the end carbon, making it a primary alcohol.',
  },
  CH3COOH: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 2, row: 1 },
      { id: 'od', symbol: 'O', col: 2, row: 0 },
      { id: 'o', symbol: 'O', col: 3, row: 1 },
      { id: 'ho', symbol: 'H', col: 4, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'od', order: 2 },
      { from: 'c2', to: 'o' },
      { from: 'o', to: 'ho' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
    ],
    caption: 'The carboxyl group \u2013COOH: one C=O plus one O\u2013H on the same carbon. That O\u2013H is the acidic hydrogen.',
  },
  HCOOH: {
    atoms: [
      { id: 'c', symbol: 'C', col: 1, row: 1 },
      { id: 'od', symbol: 'O', col: 1, row: 0 },
      { id: 'o', symbol: 'O', col: 2, row: 1 },
      { id: 'ho', symbol: 'H', col: 3, row: 1 },
      { id: 'hc', symbol: 'H', col: 0, row: 1 },
    ],
    bonds: [
      { from: 'c', to: 'od', order: 2 },
      { from: 'c', to: 'o' },
      { from: 'o', to: 'ho' },
      { from: 'c', to: 'hc' },
    ],
    caption: 'Methanoic acid: hydrogen instead of an alkyl group on the carboxyl carbon, so it also reduces Tollens\u2019 reagent.',
  },
  CH3CHO: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 2, row: 1 },
      { id: 'o', symbol: 'O', col: 2, row: 0 },
      { id: 'ha', symbol: 'H', col: 3, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'o', order: 2 },
      { from: 'c2', to: 'ha' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
    ],
    caption: 'The carbonyl carbon still carries a hydrogen, so the aldehyde can be oxidised to an acid.',
  },
  CH3COCH3: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 2, row: 1 },
      { id: 'c3', symbol: 'C', col: 3, row: 1 },
      { id: 'o', symbol: 'O', col: 2, row: 0 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
      { id: 'h4', symbol: 'H', col: 3, row: 0 },
      { id: 'h5', symbol: 'H', col: 3, row: 2 },
      { id: 'h6', symbol: 'H', col: 4, row: 1 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'c3' },
      { from: 'c2', to: 'o', order: 2 },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c3', to: 'h4' },
      { from: 'c3', to: 'h5' },
      { from: 'c3', to: 'h6' },
    ],
    caption: 'The carbonyl carbon is bonded to two carbons, so there is no hydrogen to oxidise \u2014 the ketone test.',
  },
  CH3COOC2H5: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 1 },
      { id: 'c2', symbol: 'C', col: 2, row: 1 },
      { id: 'od', symbol: 'O', col: 2, row: 0 },
      { id: 'o', symbol: 'O', col: 3, row: 1 },
      { id: 'c3', symbol: 'C', col: 4, row: 1 },
      { id: 'c4', symbol: 'C', col: 5, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
      { id: 'h4', symbol: 'H', col: 4, row: 0 },
      { id: 'h5', symbol: 'H', col: 4, row: 2 },
      { id: 'h6', symbol: 'H', col: 5, row: 0 },
      { id: 'h7', symbol: 'H', col: 5, row: 2 },
      { id: 'h8', symbol: 'H', col: 6, row: 1 },
    ],
    bonds: [
      { from: 'c1', to: 'c2' },
      { from: 'c2', to: 'od', order: 2 },
      { from: 'c2', to: 'o' },
      { from: 'o', to: 'c3' },
      { from: 'c3', to: 'c4' },
      { from: 'c1', to: 'h1' },
      { from: 'c1', to: 'h2' },
      { from: 'c1', to: 'h3' },
      { from: 'c3', to: 'h4' },
      { from: 'c3', to: 'h5' },
      { from: 'c4', to: 'h6' },
      { from: 'c4', to: 'h7' },
      { from: 'c4', to: 'h8' },
    ],
    caption: 'The ester link \u2013COO\u2013 has a polar C=O but no O\u2013H, so the compound is volatile with a fruity smell.',
  },
  CH3Cl: {
    atoms: [
      { id: 'c', symbol: 'C', col: 1, row: 1 },
      { id: 'cl', symbol: 'Cl', col: 2, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
    ],
    bonds: [
      { from: 'c', to: 'cl' },
      { from: 'c', to: 'h1' },
      { from: 'c', to: 'h2' },
      { from: 'c', to: 'h3' },
    ],
    caption: 'The polar C\u2013Cl bond puts \u03b4+ on carbon, which is where a nucleophile attacks.',
  },
  CH3NH2: {
    atoms: [
      { id: 'c', symbol: 'C', col: 1, row: 1 },
      { id: 'n', symbol: 'N', col: 2, row: 1 },
      { id: 'h1', symbol: 'H', col: 0, row: 1 },
      { id: 'h2', symbol: 'H', col: 1, row: 0 },
      { id: 'h3', symbol: 'H', col: 1, row: 2 },
      { id: 'h4', symbol: 'H', col: 3, row: 0 },
      { id: 'h5', symbol: 'H', col: 3, row: 2 },
    ],
    bonds: [
      { from: 'c', to: 'n' },
      { from: 'c', to: 'h1' },
      { from: 'c', to: 'h2' },
      { from: 'c', to: 'h3' },
      { from: 'n', to: 'h4' },
      { from: 'n', to: 'h5' },
    ],
    caption: 'The lone pair on nitrogen accepts a proton, so a primary amine is basic.',
  },
  C6H6: {
    atoms: [
      { id: 'c1', symbol: 'C', col: 1, row: 0.2 },
      { id: 'c2', symbol: 'C', col: 1.87, row: 0.7 },
      { id: 'c3', symbol: 'C', col: 1.87, row: 1.7 },
      { id: 'c4', symbol: 'C', col: 1, row: 2.2 },
      { id: 'c5', symbol: 'C', col: 0.13, row: 1.7 },
      { id: 'c6', symbol: 'C', col: 0.13, row: 0.7 },
      { id: 'h1', symbol: 'H', col: 1, row: -0.6 },
      { id: 'h2', symbol: 'H', col: 2.65, row: 0.4 },
      { id: 'h3', symbol: 'H', col: 2.65, row: 2.0 },
      { id: 'h4', symbol: 'H', col: 1, row: 2.9 },
      { id: 'h5', symbol: 'H', col: -0.65, row: 2.0 },
      { id: 'h6', symbol: 'H', col: -0.65, row: 0.4 },
    ],
    bonds: [
      { from: 'c1', to: 'c2', order: 2 },
      { from: 'c2', to: 'c3' },
      { from: 'c3', to: 'c4', order: 2 },
      { from: 'c4', to: 'c5' },
      { from: 'c5', to: 'c6', order: 2 },
      { from: 'c6', to: 'c1' },
      { from: 'c1', to: 'h1' },
      { from: 'c2', to: 'h2' },
      { from: 'c3', to: 'h3' },
      { from: 'c4', to: 'h4' },
      { from: 'c5', to: 'h5' },
      { from: 'c6', to: 'h6' },
    ],
    caption: 'Drawn as alternating double bonds, but all six C\u2013C bonds are really identical because the \u03c0 electrons are delocalised.',
  },
};

/** Condensed structural formulas, written the way exam mark schemes accept them. */
export const condensedFormulas: Record<string, string> = {
  H2O: 'H\u2013O\u2013H',
  H2O2: 'H\u2013O\u2013O\u2013H',
  CO2: 'O=C=O',
  SO2: 'O=S=O',
  NH3: 'NH\u2083 (trigonal pyramidal, one lone pair)',
  HCl: 'H\u2013Cl',
  NaCl: 'Na\u207a Cl\u207b (ionic, no shared bond)',
  NaOH: 'Na\u207a OH\u207b',
  CH4: 'CH\u2084',
  C2H6: 'CH\u2083\u2013CH\u2083',
  C3H8: 'CH\u2083\u2013CH\u2082\u2013CH\u2083',
  C4H10: 'CH\u2083\u2013CH\u2082\u2013CH\u2082\u2013CH\u2083',
  C2H4: 'CH\u2082=CH\u2082',
  C2H2: 'CH\u2261CH',
  C6H6: 'Ring of six carbons with delocalised \u03c0 electrons',
  CH3OH: 'CH\u2083\u2013OH',
  C2H5OH: 'CH\u2083\u2013CH\u2082\u2013OH',
  CH3COOH: 'CH\u2083\u2013COOH',
  HCOOH: 'H\u2013COOH',
  CH3CHO: 'CH\u2083\u2013CHO',
  CH3COCH3: 'CH\u2083\u2013CO\u2013CH\u2083',
  CH3COOC2H5: 'CH\u2083\u2013COO\u2013C\u2082H\u2085',
  CH3Cl: 'CH\u2083\u2013Cl',
  C2H5Br: 'CH\u2083\u2013CH\u2082\u2013Br',
  CH3NH2: 'CH\u2083\u2013NH\u2082',
  C6H5OH: 'C\u2086H\u2085\u2013OH (hydroxyl directly on the ring)',
  C6H12O6: 'Six-membered ring with \u2013OH groups and an \u2013O\u2013 ring oxygen',
  C12H22O11: 'Two rings joined by a C\u2013O\u2013C glycosidic link',
  C2H4Cl2: 'CH\u2082Cl\u2013CH\u2082Cl (1,2-isomer)',
};