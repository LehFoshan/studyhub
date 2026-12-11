import type { ScienceUnit } from './types';

// Chemistry — four units, twelve chapters. Each chapter carries a fact bank that
// expands into a full 15-question quiz in ./drills.
export const chemistryUnits: ScienceUnit[] = [
  {
    title: 'Atomic Structure and Bonding',
    overview:
      'Atoms, the periodic table and the forces that hold particles together. Structure explains nearly every property you will be asked about.',
    objectives: [
      'Describe atomic structure, isotopes and electron arrangements.',
      'Use the periodic table to predict properties and reactivity.',
      'Explain ionic, covalent and metallic bonding.',
    ],
    examTip:
      'Link structure to property every time. "Why" questions want the reason, not a restatement of the fact.',
    chapters: [
      {
        number: 1,
        title: 'Atomic Structure',
        notes: [
          'Atomic number = number of protons; mass number = protons + neutrons.',
          'A neutral atom has equal numbers of protons and electrons.',
          'Electrons fill shells 2, 8, 8, with the outer shell determining reactivity.',
        ],
        facts: [
          { term: 'Proton', definition: 'A positively charged particle in the nucleus, defining the element' },
          { term: 'Neutron', definition: 'A neutral particle in the nucleus that adds mass' },
          { term: 'Electron', definition: 'A negatively charged particle in shells around the nucleus' },
          { term: 'Atomic number', definition: 'The number of protons in an atom' },
          { term: 'Mass number', definition: 'The total number of protons and neutrons' },
          { term: 'Isotope', definition: 'Atoms of the same element with different numbers of neutrons' },
          { term: 'Ion', definition: 'A charged particle formed when an atom gains or loses electrons' },
        ],
        mcqs: [
          {
            q: 'How many electrons does a neutral oxygen atom have (atomic number 8)?',
            options: ['8', '6', '16', '9'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A neutral atom has electrons equal to protons, so 8.',
          },
          {
            q: 'An atom has 11 protons, 12 neutrons and 10 electrons. What is its charge?',
            options: ['+1', '\u22121', '0', '+2'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'One more proton than electron gives a 1+ charge.',
          },
        ],
      },
      {
        number: 2,
        title: 'The Periodic Table',
        notes: [
          'Elements in the same group have similar chemical properties.',
          'Group 1 metals are reactive; Group 7 halogens are reactive non-metals.',
          'Group 0 noble gases are unreactive because their outer shell is full.',
        ],
        facts: [
          { term: 'Group', definition: 'A vertical column of the periodic table with matching outer electron counts' },
          { term: 'Period', definition: 'A horizontal row showing the number of electron shells' },
          { term: 'Alkali metals', definition: 'Group 1 metals that react vigorously with water' },
          { term: 'Halogens', definition: 'Group 7 non-metals that form salts with metals' },
          { term: 'Noble gases', definition: 'Group 0 elements with full outer shells, so unreactive' },
          { term: 'Transition metals', definition: 'Central block metals with variable oxidation states' },
          { term: 'Metalloid', definition: 'An element with properties between metals and non-metals' },
        ],
        mcqs: [
          {
            q: 'Why are Group 0 elements unreactive?',
            options: ['Their outer shells are full', 'They have no electrons', 'They are all metals', 'They have one outer electron'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A full outer shell means no tendency to gain or lose electrons.',
          },
          {
            q: 'Which group contains the alkali metals?',
            options: ['Group 1', 'Group 2', 'Group 7', 'Group 0'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Group 1 metals have one outer electron, which they lose readily.',
          },
        ],
      },
      {
        number: 3,
        title: 'Bonding',
        notes: [
          'Ionic bonds transfer electrons between metals and non-metals.',
          'Covalent bonds share electron pairs between non-metals.',
          'Metallic bonding is attraction between metal cations and delocalised electrons.',
        ],
        facts: [
          { term: 'Ionic bond', definition: 'Electrostatic attraction between oppositely charged ions' },
          { term: 'Covalent bond', definition: 'A shared pair of electrons between non-metal atoms' },
          { term: 'Metallic bond', definition: 'Attraction between metal ions and delocalised electrons' },
          { term: 'Giant ionic lattice', definition: 'A regular 3D arrangement of alternating ions' },
          { term: 'Simple molecule', definition: 'A small group of covalently bonded atoms' },
          { term: 'Delocalised electron', definition: 'An electron not attached to one atom, free to move' },
          { term: 'Electrostatic attraction', definition: 'The force between positive and negative charges' },
        ],
        mcqs: [
          {
            q: 'Which type of bond involves sharing a pair of electrons?',
            options: ['Covalent', 'Ionic', 'Metallic', 'Hydrogen'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Covalent bonding shares electron pairs between atoms.',
          },
          {
            q: 'Why do ionic compounds conduct electricity when molten?',
            options: ['Their ions are free to move', 'Their electrons are delocalised', 'They contain covalent bonds', 'They are molecules'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Melting releases the ions from the lattice so they can carry charge.',
          },
        ],
      },
    ],
  },
  {
    title: 'Chemical Reactions',
    overview:
      'Writing equations, acids and bases, and the factors that control how fast a reaction goes. Balance and state symbols matter here.',
    objectives: [
      'Balance symbol equations and include state symbols.',
      'Describe acid, base and salt reactions.',
      'Explain how concentration, temperature, surface area and catalysts affect rate.',
    ],
    examTip:
      'Always balance equations before moving on. An unbalanced equation loses the accuracy mark even if the rest is right.',
    chapters: [
      {
        number: 4,
        title: 'Equations and Reaction Types',
        notes: [
          'Reactants are the starting substances; products are the new ones.',
          'A balanced equation has the same number of each atom on both sides.',
          'A colour change, gas or temperature change can signal a reaction.',
        ],
        facts: [
          { term: 'Reactant', definition: 'A starting substance in a chemical reaction' },
          { term: 'Product', definition: 'A new substance formed in a chemical reaction' },
          { term: 'Balanced equation', definition: 'An equation with equal numbers of each atom on both sides' },
          { term: 'State symbol', definition: 'A label such as (s), (l), (g) or (aq) showing the physical state' },
          { term: 'Exothermic reaction', definition: 'A reaction that releases energy to the surroundings' },
          { term: 'Endothermic reaction', definition: 'A reaction that takes in energy from the surroundings' },
          { term: 'Precipitate', definition: 'An insoluble solid formed from two solutions' },
        ],
        mcqs: [
          {
            q: 'Which equation is correctly balanced?',
            options: ['2H\u2082 + O\u2082 \u2192 2H\u2082O', 'H\u2082 + O\u2082 \u2192 H\u2082O', 'H\u2082 + 2O\u2082 \u2192 2H\u2082O', '2H\u2082 + 2O\u2082 \u2192 H\u2082O'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Four hydrogen atoms and two oxygen atoms appear on both sides.',
          },
          {
            q: 'A reaction that releases heat is described as:',
            options: ['Exothermic', 'Endothermic', 'Neutralisation only', 'Reversible only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Exothermic reactions transfer energy to the surroundings.',
          },
        ],
      },
      {
        number: 5,
        title: 'Acids, Bases and Salts',
        notes: [
          'pH below 7 is acidic, 7 is neutral and above 7 is alkaline.',
          'Acid + metal \u2192 salt + hydrogen.',
          'Acid + alkali \u2192 salt + water (neutralisation).',
        ],
        facts: [
          { term: 'Acid', definition: 'A substance that releases hydrogen ions in solution' },
          { term: 'Alkali', definition: 'A soluble base that releases hydroxide ions in solution' },
          { term: 'Neutralisation', definition: 'The reaction of an acid with a base to form a salt and water' },
          { term: 'pH scale', definition: 'A 0\u201314 scale measuring acidity and alkalinity' },
          { term: 'Indicator', definition: 'A dye that changes colour with pH' },
          { term: 'Salt', definition: 'A compound formed when the hydrogen of an acid is replaced by a metal' },
          { term: 'Titration', definition: 'A method using a burette to find the volume of acid needed to neutralise an alkali' },
        ],
        mcqs: [
          {
            q: 'Which gas is produced when zinc reacts with hydrochloric acid?',
            options: ['Hydrogen', 'Oxygen', 'Carbon dioxide', 'Chlorine'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Acid plus metal gives a salt and hydrogen.',
          },
          {
            q: 'What is formed when hydrochloric acid neutralises sodium hydroxide?',
            options: ['Sodium chloride and water', 'Sodium chloride and hydrogen', 'Sodium oxide and water', 'Chlorine and water'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Acid + alkali \u2192 salt + water, here sodium chloride and water.',
          },
        ],
      },
      {
        number: 6,
        title: 'Rates of Reaction and Equilibrium',
        notes: [
          'Higher temperature, higher concentration and smaller particles all increase rate.',
          'A catalyst speeds up a reaction without being used up.',
          'Equilibrium is reached when forward and reverse rates are equal.',
        ],
        facts: [
          { term: 'Rate of reaction', definition: 'How quickly reactants are used up or products are formed' },
          { term: 'Catalyst', definition: 'A substance that speeds up a reaction without being used up' },
          { term: 'Activation energy', definition: 'The minimum energy particles need to react' },
          { term: 'Collision theory', definition: 'Reactions occur when particles collide with enough energy' },
          { term: 'Dynamic equilibrium', definition: 'A state where forward and reverse reactions occur at equal rates' },
          { term: 'Reversible reaction', definition: 'A reaction that can proceed in both directions' },
          { term: 'Surface area', definition: 'The exposed area of a solid, which affects collision frequency' },
        ],
        mcqs: [
          {
            q: 'Which change increases the rate of a reaction between a solid and an acid?',
            options: ['Using smaller pieces of solid', 'Cooling the mixture', 'Diluting the acid', 'Adding water'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Smaller pieces increase surface area, so collisions are more frequent.',
          },
          {
            q: 'A catalyst works by:',
            options: ['Lowering the activation energy', 'Being used up in the reaction', 'Changing the products', 'Increasing the temperature'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A catalyst provides an alternative route with lower activation energy.',
          },
        ],
      },
    ],
  },
  {
    title: 'Quantitative Chemistry and Electrolysis',
    overview:
      'Moles, concentration and electrolysis. These are the calculation-heavy topics, so method marks are worth protecting.',
    objectives: [
      'Use relative formula mass to find moles.',
      'Calculate concentration from moles and volume.',
      'Describe electrolysis of molten and aqueous compounds.',
    ],
    examTip:
      'Show the moles line before the answer. Even a wrong final value can earn method marks when the working is clear.',
    chapters: [
      {
        number: 7,
        title: 'Mole Calculations',
        notes: [
          'Moles = mass \u00f7 relative formula mass.',
          'Concentration = moles \u00f7 volume in dm\u00b3.',
          'One mole of any substance contains 6.02 \u00d7 10\u00b2\u00b3 particles.',
        ],
        facts: [
          { term: 'Mole', definition: 'The amount containing 6.02 \u00d7 10\u00b2\u00b3 particles' },
          { term: 'Relative formula mass', definition: 'The sum of the relative atomic masses in a formula' },
          { term: 'Concentration', definition: 'Moles of solute per cubic decimetre of solution' },
          { term: 'Avogadro constant', definition: 'The number of particles in one mole, 6.02 \u00d7 10\u00b2\u00b3' },
          { term: 'Molar volume', definition: 'The volume occupied by one mole of gas at room conditions, about 24 dm\u00b3' },
          { term: 'Conservation of mass', definition: 'Total mass stays the same in a closed system' },
          { term: 'Percentage yield', definition: 'Actual yield divided by theoretical yield, as a percentage' },
        ],
        mcqs: [
          {
            q: 'How many moles are in 36 g of water (M\u1d63 = 18)?',
            options: ['2', '18', '36', '0.5'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Moles = 36 \u00f7 18 = 2.',
          },
          {
            q: 'What is the concentration when 2 moles of solute dissolve in 4 dm\u00b3?',
            options: ['0.5 mol/dm\u00b3', '2 mol/dm\u00b3', '8 mol/dm\u00b3', '4 mol/dm\u00b3'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Concentration = 2 \u00f7 4 = 0.5 mol/dm\u00b3.',
          },
        ],
      },
      {
        number: 8,
        title: 'Electrolysis',
        notes: [
          'Electrolysis uses electricity to break down an ionic compound.',
          'The cathode is negative and attracts positive ions (cations).',
          'The anode is positive and attracts negative ions (anions).',
        ],
        facts: [
          { term: 'Electrolysis', definition: 'Breaking down an ionic compound using electrical energy' },
          { term: 'Electrolyte', definition: 'The compound that conducts electricity when molten or dissolved' },
          { term: 'Cathode', definition: 'The negative electrode where reduction occurs' },
          { term: 'Anode', definition: 'The positive electrode where oxidation occurs' },
          { term: 'Cation', definition: 'A positively charged ion attracted to the cathode' },
          { term: 'Anion', definition: 'A negatively charged ion attracted to the anode' },
          { term: 'Oxidation', definition: 'Loss of electrons at the anode' },
        ],
        mcqs: [
          {
            q: 'Which electrode attracts positive ions?',
            options: ['The cathode', 'The anode', 'Both equally', 'Neither'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Positive ions move to the negative cathode.',
          },
          {
            q: 'Oxidation is best described as:',
            options: ['Loss of electrons', 'Gain of electrons', 'Gain of protons', 'Loss of neutrons'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'OIL RIG: oxidation is loss, reduction is gain of electrons.',
          },
        ],
      },
      {
        number: 9,
        title: 'Energy Changes',
        notes: [
          'Exothermic reactions release energy and raise the temperature.',
          'Endothermic reactions absorb energy and lower the temperature.',
          'Bond breaking needs energy; bond forming releases it.',
        ],
        facts: [
          { term: 'Exothermic', definition: 'A reaction that releases energy to the surroundings' },
          { term: 'Endothermic', definition: 'A reaction that absorbs energy from the surroundings' },
          { term: 'Bond energy', definition: 'The energy needed to break one mole of a given bond' },
          { term: 'Activation energy', definition: 'The minimum energy needed to start a reaction' },
          { term: 'Energy level diagram', definition: 'A diagram showing the energy of reactants and products' },
          { term: 'Combustion', definition: 'Burning a fuel in oxygen, releasing heat' },
          { term: 'Enthalpy change', definition: 'The overall energy change of a reaction at constant pressure' },
        ],
        mcqs: [
          {
            q: 'In an endothermic reaction, the temperature of the surroundings:',
            options: ['Falls', 'Rises', 'Stays the same', 'Doubles'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Energy is taken in, so the surroundings cool.',
          },
          {
            q: 'Which process releases energy?',
            options: ['Forming bonds', 'Breaking bonds', 'Melting ice', 'Boiling water'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Bond forming releases energy; bond breaking requires it.',
          },
        ],
      },
    ],
  },
  {
    title: 'Organic Chemistry and Materials',
    overview:
      'Carbon compounds, metals, and the chemistry of the atmosphere. Names, formulae and reactivity patterns decide the marks.',
    objectives: [
      'Name and draw alkanes, alkenes and alcohols.',
      'Use the reactivity series to predict metal reactions.',
      'Describe the composition of the atmosphere and the effects of pollutants.',
    ],
    examTip:
      'Learn the general formulae: alkanes C\u2099H\u2082\u2099\u208a\u2082, alkenes C\u2099H\u2082\u2099. Most organic questions start there.',
    chapters: [
      {
        number: 10,
        title: 'Organic Chemistry',
        notes: [
          'Alkanes are saturated; alkenes contain a C=C double bond.',
          'Alkenes decolourise bromine water; alkanes do not.',
          'Crude oil is separated by fractional distillation.',
        ],
        facts: [
          { term: 'Hydrocarbon', definition: 'A compound containing only hydrogen and carbon' },
          { term: 'Alkane', definition: 'A saturated hydrocarbon with single carbon\u2013carbon bonds' },
          { term: 'Alkene', definition: 'An unsaturated hydrocarbon containing a C=C double bond' },
          { term: 'Fractional distillation', definition: 'Separating crude oil by boiling point' },
          { term: 'Cracking', definition: 'Breaking large hydrocarbons into smaller, more useful ones' },
          { term: 'Polymerisation', definition: 'Joining many small molecules into a long chain' },
          { term: 'Combustion', definition: 'Burning a hydrocarbon in oxygen to give carbon dioxide and water' },
        ],
        mcqs: [
          {
            q: 'What is the general formula of the alkenes?',
            options: ['C\u2099H\u2082\u2099', 'C\u2099H\u2082\u2099\u208a\u2082', 'C\u2099H\u2082\u2099\u208b\u2082', 'C\u2099H\u2099'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'One C=C double bond gives the formula C\u2099H\u2082\u2099.',
          },
          {
            q: 'Which test distinguishes an alkene from an alkane?',
            options: ['Bromine water decolourises with an alkene', 'Both decolourise it', 'Neither reacts', 'Alkanes decolourise it'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The C=C bond reacts with bromine, turning the solution colourless.',
          },
        ],
      },
      {
        number: 11,
        title: 'Metals and Reactivity',
        notes: [
          'The reactivity series ranks metals from potassium (most) to gold (least).',
          'A more reactive metal displaces a less reactive one from its compound.',
          'Iron is extracted from its ore in a blast furnace using carbon.',
        ],
        facts: [
          { term: 'Reactivity series', definition: 'A ranking of metals by how readily they lose electrons' },
          { term: 'Displacement reaction', definition: 'A more reactive metal taking the place of a less reactive one' },
          { term: 'Ore', definition: 'A rock containing enough of a metal to extract profitably' },
          { term: 'Reduction', definition: 'Removing oxygen from a compound' },
          { term: 'Alloy', definition: 'A mixture of a metal with other elements to improve properties' },
          { term: 'Corrosion', definition: 'The gradual destruction of a metal by reaction with its environment' },
          { term: 'Galvanising', definition: 'Coating iron with zinc to prevent rusting' },
        ],
        mcqs: [
          {
            q: 'Which metal is most reactive?',
            options: ['Potassium', 'Iron', 'Copper', 'Gold'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Potassium sits at the top of the reactivity series.',
          },
          {
            q: 'Why is zinc used to galvanise iron?',
            options: ['It corrodes instead of the iron', 'It makes iron softer', 'It increases density', 'It removes carbon'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Zinc is more reactive, so it corrodes first and protects the iron.',
          },
        ],
      },
      {
        number: 12,
        title: 'Air, Water and Climate',
        notes: [
          'Air is about 78% nitrogen, 21% oxygen and a small amount of argon and carbon dioxide.',
          'Carbon dioxide and methane are greenhouse gases.',
          'Sulfur dioxide and nitrogen oxides cause acid rain.',
        ],
        facts: [
          { term: 'Greenhouse gas', definition: 'A gas that absorbs and re-emits infrared radiation' },
          { term: 'Carbon footprint', definition: 'The total greenhouse gases produced by an activity' },
          { term: 'Acid rain', definition: 'Rain made acidic by sulfur dioxide and nitrogen oxides' },
          { term: 'Combustion product', definition: 'A substance formed when a fuel burns, such as carbon dioxide' },
          { term: 'Particulate', definition: 'A tiny solid particle released into the air, damaging lungs' },
          { term: 'Water treatment', definition: 'Filtering and disinfecting water to make it safe to drink' },
          { term: 'Carbon neutral', definition: 'Removing as much carbon dioxide as an activity produces' },
        ],
        mcqs: [
          {
            q: 'Which gas makes up about 21% of the atmosphere?',
            options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Argon'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Air is roughly 78% nitrogen and 21% oxygen.',
          },
          {
            q: 'Which gas is a main cause of acid rain?',
            options: ['Sulfur dioxide', 'Oxygen', 'Nitrogen', 'Helium'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Sulfur dioxide dissolves in rain to form sulfurous and sulfuric acids.',
          },
        ],
      },
    ],
  },
];