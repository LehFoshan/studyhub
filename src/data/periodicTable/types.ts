export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export type ElementBlock = 's' | 'p' | 'd' | 'f';

export type ElementState = 'Solid' | 'Liquid' | 'Gas' | 'Unknown';

export interface ChemicalElement {
  /** Atomic number (number of protons). */
  number: number;
  symbol: string;
  name: string;
  /** Standard relative atomic mass. */
  mass: number;
  category: ElementCategory;
  /** Periodic table group (1–18). Lanthanides and actinides are f-block, so null. */
  group: number | null;
  period: number;
  block: ElementBlock;
  /** Electrons per shell, from the nucleus outwards. */
  shells: number[];
  /** State of matter at room temperature (20 °C). */
  state: ElementState;
  summary: string;
  commonCompounds: string[];
  uses: string[];
}

export const categoryMeta: Record<
  ElementCategory,
  { label: string; description: string; tile: string; dot: string }
> = {
  'alkali-metal': {
    label: 'Alkali metal',
    description: 'Group 1 metals: soft, one outer electron, react vigorously with water.',
    tile: 'bg-accent-300 border-accent-500 text-accent-950',
    dot: 'bg-accent-400',
  },
  'alkaline-earth-metal': {
    label: 'Alkaline earth metal',
    description: 'Group 2 metals: two outer electrons, less reactive than Group 1.',
    tile: 'bg-accent-100 border-accent-400 text-accent-900',
    dot: 'bg-accent-200',
  },
  'transition-metal': {
    label: 'Transition metal',
    description: 'Central d-block metals: hard, dense, often coloured compounds, catalytic.',
    tile: 'bg-secondary-200 border-secondary-400 text-secondary-950',
    dot: 'bg-secondary-400',
  },
  'post-transition-metal': {
    label: 'Post-transition metal',
    description: 'Softer metals such as aluminium and lead, with lower melting points.',
    tile: 'bg-secondary-100 border-secondary-300 text-secondary-900',
    dot: 'bg-secondary-200',
  },
  metalloid: {
    label: 'Metalloid',
    description: 'Between metals and non-metals: semiconductors such as silicon and boron.',
    tile: 'bg-primary-200 border-primary-400 text-primary-950',
    dot: 'bg-primary-300',
  },
  nonmetal: {
    label: 'Non-metal',
    description: 'Reactive non-metals that gain or share electrons, such as oxygen and sulfur.',
    tile: 'bg-primary-100 border-primary-300 text-primary-900',
    dot: 'bg-primary-200',
  },
  halogen: {
    label: 'Halogen',
    description: 'Group 7 non-metals: seven outer electrons, form −1 ions and salts.',
    tile: 'bg-primary-300 border-primary-500 text-primary-950',
    dot: 'bg-primary-400',
  },
  'noble-gas': {
    label: 'Noble gas',
    description: 'Group 0 gases with full outer shells, so they are chemically unreactive.',
    tile: 'bg-foreground-200 border-foreground-400 text-foreground-900',
    dot: 'bg-foreground-400',
  },
  lanthanide: {
    label: 'Lanthanide',
    description: 'f-block metals (57–71) used in magnets, lasers and phosphors.',
    tile: 'bg-background-300 border-background-500 text-foreground-900',
    dot: 'bg-background-500',
  },
  actinide: {
    label: 'Actinide',
    description: 'f-block metals (89–103). All are radioactive; uranium and plutonium are nuclear fuels.',
    tile: 'bg-background-200 border-background-400 text-foreground-900',
    dot: 'bg-background-400',
  },
};

export const categoryOrder: ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth-metal',
  'transition-metal',
  'post-transition-metal',
  'metalloid',
  'nonmetal',
  'halogen',
  'noble-gas',
  'lanthanide',
  'actinide',
];