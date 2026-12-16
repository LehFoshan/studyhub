export interface CompoundProperty {
  label: string;
  reason: string;
}

export interface CompoundGroup {
  name: string;
  note: string;
}

export interface CompoundEntry {
  formula: string;
  name: string;
  type: string;
  generalFormula: string;
  bonding: string;
  structure: string;
  properties: CompoundProperty[];
  functionalGroups: CompoundGroup[];
  reactions: string[];
  uses: string[];
}

/** Curated inorganic compounds. Values are standard exam-level data. */
export const inorganicCompounds: CompoundEntry[] = [
  {
    formula: 'H2O',
    name: 'Water',
    type: 'Simple molecular (covalent) compound',
    generalFormula: 'H\u2082O \u2014 hydrogen oxide',
    bonding:
      'Two polar covalent O\u2013H bonds. Oxygen is far more electronegative than hydrogen, so the bonds are polar and the molecule is bent (104.5\u00b0), making it a dipole.',
    structure:
      'Each oxygen atom has two lone pairs, so it hydrogen bonds to two neighbouring water molecules. In ice this forms an open tetrahedral lattice.',
    properties: [
      { label: 'Boiling point 100 \u00b0C \u2014 very high for such a small molecule', reason: 'Hydrogen bonding between molecules must be broken, and that takes far more energy than breaking simple intermolecular forces.' },
      { label: 'Ice is less dense than liquid water', reason: 'The hydrogen-bonded lattice is open, so the molecules sit further apart in the solid than in the liquid.' },
      { label: 'A good solvent for ionic compounds', reason: 'The polar molecules surround and separate ions; the oxygen end attracts cations and the hydrogen end attracts anions.' },
      { label: 'Pure water does not conduct electricity', reason: 'It is a covalent molecule with no free ions, so there are no charge carriers until a solute is added.' },
      { label: 'pH 7 \u2014 neutral', reason: 'Only a very small fraction of molecules ionise into H\u207a and OH\u207b, and the two concentrations are equal.' },
    ],
    functionalGroups: [
      { name: 'Hydroxyl (O\u2013H)', note: 'The O\u2013H bond is the hydrogen-bond donor that gives water its unusual properties.' },
    ],
    reactions: [
      'Acid + metal \u2192 salt + hydrogen',
      'Acid + base \u2192 salt + water (neutralisation)',
      'Group 1 metal + water \u2192 metal hydroxide + hydrogen',
    ],
    uses: ['Universal solvent in the laboratory', 'Cooling and heating systems', 'Raw material in photosynthesis and hydrolysis'],
  },
  {
    formula: 'NaCl',
    name: 'Sodium chloride',
    type: 'Ionic compound',
    generalFormula: 'MCl \u2014 a Group 1 metal chloride (MX)',
    bonding:
      'Sodium transfers one electron to chlorine. The ions Na\u207a (2,8) and Cl\u207b (2,8,8) are held by electrostatic attraction in a giant ionic lattice.',
    structure: 'Giant ionic lattice with 6:6 coordination \u2014 each Na\u207a is surrounded by six Cl\u207b and vice versa.',
    properties: [
      { label: 'High melting point (801 \u00b0C)', reason: 'Many strong electrostatic attractions hold the lattice together, so a lot of energy is needed to break it.' },
      { label: 'Conducts electricity when molten or dissolved', reason: 'The ions become free to move; in the solid they are locked in position so it does not conduct.' },
      { label: 'Soluble in water', reason: 'The polar water molecules surround the ions and the energy released by ion\u2013dipole attraction outweighs the lattice energy.' },
      { label: 'Brittle and crystalline', reason: 'Layers of ions shift under stress, bringing like charges next to each other, so the crystal splits.' },
    ],
    functionalGroups: [
      { name: 'Sodium ion (Na\u207a)', note: 'Group 1 cation, formed by losing its single outer electron.' },
      { name: 'Chloride ion (Cl\u207b)', note: 'Group 7 anion, formed by gaining one electron to complete its shell.' },
    ],
    reactions: [
      'Electrolysis of molten NaCl gives sodium and chlorine',
      'Concentrated sulfuric acid displaces hydrogen chloride gas',
      'Silver nitrate solution gives a white precipitate of AgCl',
    ],
    uses: ['Food seasoning and preservation', 'Raw material for chlorine and sodium hydroxide', 'Gritting roads in winter'],
  },
  {
    formula: 'HCl',
    name: 'Hydrochloric acid (hydrogen chloride in water)',
    type: 'Strong acid \u2014 polar covalent molecule, ionises fully',
    generalFormula: 'HX \u2014 a hydrogen halide (HCl, HBr, HI)',
    bonding:
      'A polar covalent H\u2013Cl bond. In water the bond breaks heterolytically, giving H\u2083O\u207a and Cl\u207b, so the acid is fully ionised.',
    structure: 'Simple diatomic molecule as a gas; in solution the ions are hydrated and free to move.',
    properties: [
      { label: 'Very low pH (about 1 in dilute solution)', reason: 'It releases a high concentration of H\u207a ions, which is what the pH scale measures.' },
      { label: 'Conducts electricity in solution', reason: 'The solution contains mobile H\u2083O\u207a and Cl\u207b ions.' },
      { label: 'Pungent, fuming gas in the pure form', reason: 'HCl is a gas that escapes readily and reacts with water vapour in the air.' },
      { label: 'Corrosive to metals and tissue', reason: 'The H\u207a ions react with metals and with proteins, breaking bonds.' },
    ],
    functionalGroups: [
      { name: 'Hydrogen halide (H\u2013X)', note: 'The polar H\u2013X bond releases H\u207a in water, so it behaves as an acid.' },
      { name: 'Chloride (Cl\u207b)', note: 'The conjugate base left behind after the proton is donated.' },
    ],
    reactions: [
      'HCl + NaOH \u2192 NaCl + H\u2082O',
      'Zn + 2HCl \u2192 ZnCl\u2082 + H\u2082',
      'CaCO\u2083 + 2HCl \u2192 CaCl\u2082 + H\u2082O + CO\u2082',
    ],
    uses: ['Pickling and cleaning steel', 'Laboratory acid\u2013base work', 'Producing chlorides and PVC'],
  },
  {
    formula: 'H2SO4',
    name: 'Sulfuric acid',
    type: 'Strong dibasic acid',
    generalFormula: 'H\u2082SO\u2084 \u2014 a strong diprotic acid',
    bonding:
      'Covalent S\u2013O and S\u2013OH bonds with polar O\u2013H groups. Both acidic hydrogens are released in water, so it ionises in two stages.',
    structure: 'Tetrahedral sulfur centre with two S=O and two S\u2013OH groups; strongly hydrogen bonded in the liquid.',
    properties: [
      { label: 'Dibasic \u2014 neutralises two moles of base per mole', reason: 'It has two acidic hydrogen atoms, first giving HSO\u2084\u207b then SO\u2084\u00b2\u207b.' },
      { label: 'Viscous, high-boiling liquid (337 \u00b0C)', reason: 'Extensive hydrogen bonding between molecules makes it hard to vaporise.' },
      { label: 'Strong dehydrating agent', reason: 'It has a very high affinity for water and will remove H and O from compounds, charring sugar to carbon.' },
      { label: 'Very exothermic when diluted', reason: 'Hydration of the ions releases a large amount of energy, so acid must always be added to water, never the reverse.' },
    ],
    functionalGroups: [
      { name: 'Sulfate (SO\u2084\u00b2\u207b)', note: 'The anion left when both protons are lost.' },
      { name: 'Hydrogen sulfate (HSO\u2084\u207b)', note: 'Formed after the first ionisation; still acidic.' },
    ],
    reactions: [
      'H\u2082SO\u2084 + 2NaOH \u2192 Na\u2082SO\u2084 + 2H\u2082O',
      'CuO + H\u2082SO\u2084 \u2192 CuSO\u2084 + H\u2082O',
      'C\u2081\u2082H\u2082\u2082O\u2081\u2081 \u2192 12C + 11H\u2082O (dehydration)',
    ],
    uses: ['Car battery electrolyte', 'Fertiliser manufacture', 'Industrial cleaning and metal treatment'],
  },
  {
    formula: 'HNO3',
    name: 'Nitric acid',
    type: 'Strong monobasic acid and oxidising agent',
    generalFormula: 'HNO\u2083 \u2014 a strong oxyacid of nitrogen',
    bonding: 'Polar covalent N\u2013O bonds with one acidic O\u2013H group; the nitrogen is in the +5 oxidation state.',
    structure: 'Planar molecule that ionises completely to H\u207a and NO\u2083\u207b in water.',
    properties: [
      { label: 'Strong oxidising agent', reason: 'Nitrogen is at its highest oxidation state (+5), so it is readily reduced.' },
      { label: 'Releases brown NO\u2082 fumes on decomposition', reason: 'Light breaks it down into nitrogen dioxide, oxygen and water.' },
      { label: 'Low pH and corrosive', reason: 'It ionises fully, giving a high concentration of H\u207a ions.' },
    ],
    functionalGroups: [
      { name: 'Nitrate (NO\u2083\u207b)', note: 'The conjugate base; all nitrates are soluble in water.' },
    ],
    reactions: [
      'HNO\u2083 + NaOH \u2192 NaNO\u2083 + H\u2082O',
      'Cu + 4HNO\u2083 \u2192 Cu(NO\u2083)\u2082 + 2NO\u2082 + 2H\u2082O',
      'NH\u2083 + HNO\u2083 \u2192 NH\u2084NO\u2083',
    ],
    uses: ['Fertiliser and explosive manufacture', 'Etching metals', 'Laboratory reagent'],
  },
  {
    formula: 'NH3',
    name: 'Ammonia',
    type: 'Simple molecular (covalent) base',
    generalFormula: 'NH\u2083 \u2014 the simplest amine-type base',
    bonding: 'Three polar covalent N\u2013H bonds and one lone pair, which makes ammonia a Br\u00f8nsted\u2013Lowry base and a hydrogen-bond donor.',
    structure: 'Trigonal pyramidal molecule; hydrogen bonding between molecules gives an unexpectedly high boiling point.',
    properties: [
      { label: 'Very soluble in water', reason: 'The lone pair accepts a proton from water, forming NH\u2084\u207a and OH\u207b, so it dissolves extensively.' },
      { label: 'Alkaline in solution (pH about 11)', reason: 'It produces hydroxide ions when it reacts with water.' },
      { label: 'Pungent, colourless gas, b.p. \u221233 \u00b0C', reason: 'Hydrogen bonding raises the boiling point well above that of a non-polar molecule of similar mass.' },
      { label: 'Forms white smoke with hydrogen chloride', reason: 'The two gases combine to make solid ammonium chloride.' },
    ],
    functionalGroups: [
      { name: 'Amine-type lone pair (\u2013NH\u2082/\u2013NH\u2083)', note: 'The lone pair on nitrogen is what accepts protons and forms complex ions.' },
    ],
    reactions: [
      'N\u2082 + 3H\u2082 \u21cc 2NH\u2083 (Haber process)',
      'NH\u2083 + HCl \u2192 NH\u2084Cl',
      'NH\u2083 + H\u2082O \u21cc NH\u2084\u207a + OH\u207b',
    ],
    uses: ['Fertiliser manufacture', 'Cleaning products', 'Refrigeration and explosives'],
  },
  {
    formula: 'NaOH',
    name: 'Sodium hydroxide',
    type: 'Strong alkali (ionic hydroxide)',
    generalFormula: 'MOH \u2014 a Group 1 metal hydroxide',
    bonding: 'Ionic: Na\u207a and OH\u207b ions. The hydroxide ion is covalently bonded but carries a full negative charge.',
    structure: 'Giant ionic lattice; deliquescent and dissolves very exothermically in water.',
    properties: [
      { label: 'pH about 14 in solution', reason: 'It dissociates completely, giving a high concentration of OH\u207b ions.' },
      { label: 'Conducts electricity when molten or aqueous', reason: 'Free ions carry the charge; the solid lattice cannot move.' },
      { label: 'Dissolves to give a very exothermic solution', reason: 'Hydration of the ions releases a lot of energy.' },
      { label: 'Corrosive, soapy to the touch', reason: 'It reacts with the fats in skin, turning them into soap.' },
    ],
    functionalGroups: [
      { name: 'Hydroxide ion (OH\u207b)', note: 'The species that neutralises acids and precipitates metal hydroxides.' },
    ],
    reactions: [
      'NaOH + HCl \u2192 NaCl + H\u2082O',
      'CuSO\u2084 + 2NaOH \u2192 Cu(OH)\u2082 + Na\u2082SO\u2084',
      'NaOH + CO\u2082 \u2192 NaHCO\u2083',
    ],
    uses: ['Soap and paper manufacture', 'Drain cleaner', 'Laboratory titration base'],
  },
  {
    formula: 'KOH',
    name: 'Potassium hydroxide',
    type: 'Strong alkali (ionic hydroxide)',
    generalFormula: 'MOH \u2014 a Group 1 metal hydroxide',
    bonding: 'Ionic K\u207a and OH\u207b. Slightly more reactive than sodium hydroxide because potassium is lower down Group 1.',
    structure: 'Giant ionic lattice, very soluble and strongly deliquescent.',
    properties: [
      { label: 'Strongly alkaline (pH about 14)', reason: 'Complete dissociation gives a high OH\u207b concentration.' },
      { label: 'Very soluble in water', reason: 'The hydration energy of the small K\u207a ion easily overcomes the lattice energy.' },
      { label: 'Corrosive to skin and eyes', reason: 'The OH\u207b ion breaks down proteins and fats.' },
    ],
    functionalGroups: [
      { name: 'Hydroxide ion (OH\u207b)', note: 'Neutralises acids and forms insoluble metal hydroxides.' },
    ],
    reactions: ['KOH + HCl \u2192 KCl + H\u2082O', 'FeCl\u2083 + 3KOH \u2192 Fe(OH)\u2083 + 3KCl'],
    uses: ['Alkaline batteries', 'Soft-fresh soap manufacture', 'Electrolyte in fuel cells'],
  },
  {
    formula: 'Ca(OH)2',
    name: 'Calcium hydroxide (slaked lime)',
    type: 'Moderately strong ionic base',
    generalFormula: 'M(OH)\u2082 \u2014 a Group 2 metal hydroxide',
    bonding: 'Ionic Ca\u00b2\u207a with two OH\u207b ions; the lattice energy is high because the calcium ion carries a 2+ charge.',
    structure: 'Giant ionic lattice with limited solubility, giving a suspension (milk of lime) in water.',
    properties: [
      { label: 'Sparingly soluble \u2014 limewater is a dilute solution', reason: 'The 2+ and 1\u2212 charges give a high lattice energy, which only just outweighs hydration.' },
      { label: 'Turns limewater milky with carbon dioxide', reason: 'It forms insoluble calcium carbonate as a white precipitate.' },
      { label: 'Alkaline in suspension (pH about 12.4)', reason: 'It releases OH\u207b ions, though far fewer than a Group 1 hydroxide.' },
    ],
    functionalGroups: [
      { name: 'Hydroxide ion (OH\u207b)', note: 'Neutralises soil acids and precipitates metal hydroxides.' },
    ],
    reactions: [
      'Ca(OH)\u2082 + CO\u2082 \u2192 CaCO\u2083 + H\u2082O',
      'Ca(OH)\u2082 + 2HCl \u2192 CaCl\u2082 + 2H\u2082O',
      'CaO + H\u2082O \u2192 Ca(OH)\u2082',
    ],
    uses: ['Testing for carbon dioxide', 'Neutralising acidic soil', 'Mortar and plaster'],
  },
  {
    formula: 'CaCO3',
    name: 'Calcium carbonate',
    type: 'Ionic compound (insoluble salt)',
    generalFormula: 'MCO\u2083 \u2014 a metal carbonate',
    bonding: 'Ionic Ca\u00b2\u207a and CO\u2083\u00b2\u207b ions; the carbonate ion is covalent inside with delocalised \u03c0 bonding.',
    structure: 'Giant ionic lattice; occurs as limestone, chalk, marble and calcite.',
    properties: [
      { label: 'Insoluble in water', reason: 'The lattice energy of the doubly charged ions is far greater than the hydration energy.' },
      { label: 'Decomposes on heating to CaO and CO\u2082', reason: 'Thermal decomposition breaks the carbonate ion; the reaction needs a high temperature.' },
      { label: 'Reacts with acid, releasing carbon dioxide', reason: 'The acid donates H\u207a to the carbonate ion, which breaks down into water and CO\u2082.' },
    ],
    functionalGroups: [
      { name: 'Carbonate ion (CO\u2083\u00b2\u207b)', note: 'Reacts with acid to give carbon dioxide; the standard test for a carbonate.' },
    ],
    reactions: [
      'CaCO\u2083 \u2192 CaO + CO\u2082 (heat)',
      'CaCO\u2083 + 2HCl \u2192 CaCl\u2082 + H\u2082O + CO\u2082',
      'CaCO\u2083 + SiO\u2082 \u2192 CaSiO\u2083 + CO\u2082 (in a blast furnace)',
    ],
    uses: ['Cement and concrete', 'Chalk and toothpaste abrasive', 'Neutralising acidic soil'],
  },
  {
    formula: 'CaO',
    name: 'Calcium oxide (quicklime)',
    type: 'Basic oxide (ionic)',
    generalFormula: 'MO \u2014 a metal oxide',
    bonding: 'Ionic Ca\u00b2\u207a and O\u00b2\u207b. The oxide ion is strongly basic, so the solid reacts readily with acids.',
    structure: 'Giant ionic lattice (rock-salt type) with a very high melting point (2572 \u00b0C).',
    properties: [
      { label: 'Very high melting point', reason: 'Doubly charged ions give strong electrostatic attraction throughout the lattice.' },
      { label: 'Reacts exothermically with water to form Ca(OH)\u2082', reason: 'Hydration and lattice reorganisation release a large amount of energy \u2014 enough to boil water.' },
      { label: 'Basic oxide', reason: 'The O\u00b2\u207b ion accepts protons from acids, so it neutralises them.' },
    ],
    functionalGroups: [
      { name: 'Oxide ion (O\u00b2\u207b)', note: 'A strong base; metal oxides are basic unless the metal is in a very high oxidation state.' },
    ],
    reactions: ['CaO + H\u2082O \u2192 Ca(OH)\u2082', 'CaO + 2HCl \u2192 CaCl\u2082 + H\u2082O', 'CaCO\u2083 \u2192 CaO + CO\u2082'],
    uses: ['Cement and mortar', 'Steel making flux', 'Neutralising acidic waste'],
  },
  {
    formula: 'CO2',
    name: 'Carbon dioxide',
    type: 'Simple molecular (covalent) compound',
    generalFormula: 'CO\u2082 \u2014 the oxide of carbon(IV)',
    bonding: 'Two polar C=O double bonds. The molecule is linear (180\u00b0), so the dipoles cancel and it is non-polar overall.',
    structure: 'Individual linear molecules held by weak London dispersion forces, which is why it sublimes rather than melts at normal pressure.',
    properties: [
      { label: 'Gas at room temperature, sublimes at \u221278 \u00b0C', reason: 'Only weak intermolecular forces hold the molecules together.' },
      { label: 'Non-conductor of electricity', reason: 'There are no ions and no delocalised electrons.' },
      { label: 'Slightly acidic in water (pH about 5.6)', reason: 'It forms weak carbonic acid, H\u2082CO\u2083, which partly ionises.' },
      { label: 'A greenhouse gas', reason: 'The C=O bonds absorb and re-emit infrared radiation, trapping heat in the atmosphere.' },
    ],
    functionalGroups: [
      { name: 'Carbonyl (C=O)', note: 'The C=O group is the key infrared-absorbing feature and the reactive site in many reactions.' },
    ],
    reactions: [
      'CO\u2082 + Ca(OH)\u2082 \u2192 CaCO\u2083 + H\u2082O',
      '6CO\u2082 + 6H\u2082O \u2192 C\u2086H\u2081\u2082O\u2086 + 6O\u2082 (photosynthesis)',
      'CO\u2082 + H\u2082O \u21cc H\u2082CO\u2083',
    ],
    uses: ['Carbonated drinks', 'Fire extinguishers', 'Supercritical extraction of caffeine'],
  },
  {
    formula: 'CO',
    name: 'Carbon monoxide',
    type: 'Simple molecular (covalent) compound \u2014 toxic',
    generalFormula: 'CO \u2014 the oxide of carbon(II)',
    bonding: 'A polar C\u2261O triple bond with a lone pair on each atom. It binds strongly to haemoglobin and to transition metals.',
    structure: 'Small diatomic molecule; the lone pair on carbon lets it act as a ligand in metal carbonyls.',
    properties: [
      { label: 'Colourless, odourless and highly toxic', reason: 'It binds to haemoglobin about 200 times more strongly than oxygen, blocking oxygen transport.' },
      { label: 'Neutral oxide', reason: 'It does not react with water to give an acid, so it is neither acidic nor basic.' },
      { label: 'Burns with a blue flame to give CO\u2082', reason: 'Carbon is in the +2 state, so it can be oxidised further.' },
    ],
    functionalGroups: [
      { name: 'Carbonyl-type triple bond (C\u2261O)', note: 'The triple bond makes CO a strong \u03c0-acceptor ligand in coordination chemistry.' },
    ],
    reactions: ['2CO + O\u2082 \u2192 2CO\u2082', 'CO + Cl\u2082 \u2192 COCl\u2082 (phosgene)', 'Fe + 5CO \u2192 Fe(CO)\u2085'],
    uses: ['Reducing agent in the blast furnace', 'Synthesis gas for methanol', 'Nickel refining (Mond process)'],
  },
  {
    formula: 'SO2',
    name: 'Sulfur dioxide',
    type: 'Acidic oxide (simple molecular)',
    generalFormula: 'SO\u2082 \u2014 the oxide of sulfur(IV)',
    bonding: 'Polar S=O bonds with a lone pair on sulfur. The bent molecule is polar and has a \u03c0-delocalised structure.',
    structure: 'Bent (119\u00b0) molecule; condenses to a molecular liquid and is very soluble in water.',
    properties: [
      { label: 'Acidic oxide \u2014 forms sulfurous acid in water', reason: 'It hydrates to H\u2082SO\u2083, which partly ionises and lowers the pH.' },
      { label: 'Pungent, choking smell', reason: 'The gas is small, polar and highly soluble, so it reaches odour receptors easily.' },
      { label: 'Bleaches damp litmus paper', reason: 'It is a reducing agent that destroys coloured chromophores.' },
      { label: 'A cause of acid rain', reason: 'In moist air it is oxidised to sulfuric acid, which falls as acid precipitation.' },
    ],
    functionalGroups: [
      { name: 'Sulfite (SO\u2083\u00b2\u207b)', note: 'Formed when SO\u2082 dissolves in alkali; a reducing agent.' },
    ],
    reactions: ['SO\u2082 + H\u2082O \u21cc H\u2082SO\u2083', 'SO\u2082 + 2NaOH \u2192 Na\u2082SO\u2083 + H\u2082O', '2SO\u2082 + O\u2082 \u21cc 2SO\u2083'],
    uses: ['Preservative in wine', 'Bleaching wool and paper', 'Sulfuric acid manufacture'],
  },
  {
    formula: 'NO2',
    name: 'Nitrogen dioxide',
    type: 'Acidic oxide and oxidising agent (simple molecular)',
    generalFormula: 'NO\u2082 \u2014 the oxide of nitrogen(IV)',
    bonding: 'Polar N\u2013O bonds with an unpaired electron, so the molecule dimerises to N\u2082O\u2084 at low temperature.',
    structure: 'Bent molecule that exists in equilibrium with colourless N\u2082O\u2084.',
    properties: [
      { label: 'Brown, toxic gas with a sharp smell', reason: 'The unpaired electron allows absorption in the visible region, giving the characteristic colour.' },
      { label: 'Forms nitric and nitrous acid in water', reason: 'It disproportionates on dissolving, releasing H\u207a ions.' },
      { label: 'Contributes to acid rain and photochemical smog', reason: 'It reacts in sunlight to produce ozone and nitric acid.' },
    ],
    functionalGroups: [
      { name: 'Nitrate (NO\u2083\u207b) / nitrite (NO\u2082\u207b)', note: 'The ions formed when NO\u2082 dissolves in alkali.' },
    ],
    reactions: ['2NO\u2082 \u21cc N\u2082O\u2084', '2NO\u2082 + H\u2082O \u2192 HNO\u2082 + HNO\u2083', '2NO + O\u2082 \u2192 2NO\u2082'],
    uses: ['Nitric acid manufacture', 'Rocket propellant oxidiser', 'Research'],
  },
  {
    formula: 'H2O2',
    name: 'Hydrogen peroxide',
    type: 'Weak acid and strong oxidising agent',
    generalFormula: 'H\u2082O\u2082 \u2014 a peroxide',
    bonding: 'Two polar O\u2013H bonds joined by an O\u2013O single bond. The weak O\u2013O bond makes it unstable and oxidising.',
    structure: 'Non-planar molecule with hydrogen bonding between molecules, giving a high boiling point (150 \u00b0C).',
    properties: [
      { label: 'Decomposes to water and oxygen', reason: 'The O\u2013O bond is weak, so it breaks readily, especially with a catalyst such as MnO\u2082.' },
      { label: 'Bleaches and disinfects', reason: 'It oxidises coloured compounds and cell walls, destroying them.' },
      { label: 'Weakly acidic (pH about 5)', reason: 'It donates a proton from one O\u2013H group, forming HO\u2082\u207b.' },
    ],
    functionalGroups: [
      { name: 'Peroxide (O\u2013O)', note: 'The oxygen\u2013oxygen single bond is the source of its oxidising and bleaching behaviour.' },
    ],
    reactions: ['2H\u2082O\u2082 \u2192 2H\u2082O + O\u2082', 'H\u2082O\u2082 + 2KI \u2192 2KOH + I\u2082', 'PbS + 4H\u2082O\u2082 \u2192 PbSO\u2084 + 4H\u2082O'],
    uses: ['Antiseptic and wound cleaning', 'Hair bleaching', 'Green oxidant in industry'],
  },
  {
    formula: 'NaHCO3',
    name: 'Sodium hydrogencarbonate (bicarbonate of soda)',
    type: 'Ionic hydrogencarbonate salt',
    generalFormula: 'MHCO\u2083 \u2014 a metal hydrogencarbonate',
    bonding: 'Ionic Na\u207a and HCO\u2083\u207b; the hydrogencarbonate ion is covalent with a polar O\u2013H group.',
    structure: 'Ionic lattice with hydrogen bonding between hydrogencarbonate ions, giving a low decomposition temperature.',
    properties: [
      { label: 'Decomposes on heating to Na\u2082CO\u2083, H\u2082O and CO\u2082', reason: 'The hydrogencarbonate ion is unstable at moderate temperature, which is why it makes cakes rise.' },
      { label: 'Mildly alkaline in solution (pH about 8.3)', reason: 'It partly hydrolyses, releasing a small concentration of OH\u207b ions.' },
      { label: 'Reacts with acid to release carbon dioxide', reason: 'The H\u207a protonates the hydrogencarbonate ion, which breaks down into water and CO\u2082.' },
      { label: 'Neutralises both acids and bases', reason: 'It is amphoteric: it can act as a proton donor or acceptor.' },
    ],
    functionalGroups: [
      { name: 'Hydrogencarbonate (HCO\u2083\u207b)', note: 'Amphoteric ion that buffers solutions and releases CO\u2082 with acid.' },
    ],
    reactions: ['2NaHCO\u2083 \u2192 Na\u2082CO\u2083 + H\u2082O + CO\u2082', 'NaHCO\u2083 + HCl \u2192 NaCl + H\u2082O + CO\u2082', 'NaHCO\u2083 + NaOH \u2192 Na\u2082CO\u2083 + H\u2082O'],
    uses: ['Baking and raising agents', 'Antacid for indigestion', 'Fire extinguishers'],
  },
  {
    formula: 'Na2CO3',
    name: 'Sodium carbonate (washing soda)',
    type: 'Ionic carbonate salt \u2014 basic',
    generalFormula: 'M\u2082CO\u2083 \u2014 a Group 1 metal carbonate',
    bonding: 'Ionic Na\u207a and CO\u2083\u00b2\u207b. The carbonate ion is planar and covalent with delocalised \u03c0 electrons.',
    structure: 'Ionic lattice; the decahydrate loses water on heating.',
    properties: [
      { label: 'Soluble in water, giving an alkaline solution', reason: 'The carbonate ion hydrolyses, taking H\u207a from water and releasing OH\u207b.' },
      { label: 'Reacts with acid to give CO\u2082', reason: 'Protonation of the carbonate ion produces carbonic acid, which decomposes.' },
      { label: 'Stable to heat (unlike hydrogencarbonates)', reason: 'The carbonate ion has no easily lost hydrogen, so it needs very high temperatures to decompose.' },
    ],
    functionalGroups: [
      { name: 'Carbonate ion (CO\u2083\u00b2\u207b)', note: 'Releases carbon dioxide with acid; the standard test for a carbonate.' },
    ],
    reactions: ['Na\u2082CO\u2083 + 2HCl \u2192 2NaCl + H\u2082O + CO\u2082', 'Na\u2082CO\u2083 + CaCl\u2082 \u2192 CaCO\u2083 + 2NaCl'],
    uses: ['Water softening', 'Glass manufacture', 'Laundry detergent'],
  },
  {
    formula: 'CuSO4',
    name: 'Copper(II) sulfate',
    type: 'Ionic transition metal salt',
    generalFormula: 'CuSO\u2084 \u2014 a metal(II) sulfate',
    bonding: 'Ionic Cu\u00b2\u207a and SO\u2084\u00b2\u207b, with water molecules coordinated to the copper ion in the hydrate.',
    structure: 'The pentahydrate forms blue crystals in which four water molecules are ligands and one is hydrogen bonded in the lattice.',
    properties: [
      { label: 'Blue crystals when hydrated, white when anhydrous', reason: 'The hydrated Cu\u00b2\u207a ion has a partially filled d subshell, so it absorbs red light and appears blue.' },
      { label: 'Turns white on heating as water is lost', reason: 'The weak ligand bonds to water break, changing the electronic environment of the copper ion.' },
      { label: 'Toxic to algae and fungi', reason: 'The Cu\u00b2\u207a ion denatures proteins in cells.' },
    ],
    functionalGroups: [
      { name: 'Sulfate (SO\u2084\u00b2\u207b)', note: 'The counter-ion; all common sulfates are soluble except barium and lead sulfate.' },
      { name: 'Hydrated Cu\u00b2\u207a complex', note: 'The d-orbital splitting in the hydrated ion causes the colour.' },
    ],
    reactions: ['CuSO\u2084 + 2NaOH \u2192 Cu(OH)\u2082 + Na\u2082SO\u2084', 'CuSO\u2084 + Zn \u2192 ZnSO\u2084 + Cu', 'CuSO\u2084\u00b75H\u2082O \u2192 CuSO\u2084 + 5H\u2082O'],
    uses: ['Fungicide and algicide', 'Electroplating electrolyte', 'Fehling\u2019s and Benedict\u2019s testing'],
  },
  {
    formula: 'Fe2O3',
    name: 'Iron(III) oxide (haematite)',
    type: 'Basic oxide (ionic)',
    generalFormula: 'M\u2082O\u2083 \u2014 a metal(III) oxide',
    bonding: 'Ionic Fe\u00b3\u207a and O\u00b2\u207b with some covalent character; the high charges make the lattice very stable.',
    structure: 'Giant ionic lattice; the main ore used in the blast furnace.',
    properties: [
      { label: 'Red-brown solid, insoluble in water', reason: 'The high lattice energy means water cannot separate the ions.' },
      { label: 'Basic oxide', reason: 'It reacts with acids to give iron(III) salts and water.' },
      { label: 'Reduced by carbon monoxide in the blast furnace', reason: 'CO removes oxygen, reducing Fe\u00b3\u207a to iron metal.' },
    ],
    functionalGroups: [
      { name: 'Oxide ion (O\u00b2\u207b)', note: 'Makes the compound basic and able to neutralise acids.' },
    ],
    reactions: ['Fe\u2082O\u2083 + 3CO \u2192 2Fe + 3CO\u2082', 'Fe\u2082O\u2083 + 6HCl \u2192 2FeCl\u2083 + 3H\u2082O'],
    uses: ['Iron extraction', 'Red pigment in paint and cosmetics', 'Polishing powder'],
  },
  {
    formula: 'Al2O3',
    name: 'Aluminium oxide (alumina)',
    type: 'Amphoteric oxide (ionic)',
    generalFormula: 'M\u2082O\u2083 \u2014 a metal(III) oxide',
    bonding: 'Ionic Al\u00b3\u207a and O\u00b2\u207b with strong polarising power, giving considerable covalent character.',
    structure: 'Very hard giant lattice (corundum), with a melting point of 2072 \u00b0C.',
    properties: [
      { label: 'Amphoteric \u2014 reacts with both acids and alkalis', reason: 'The small, highly charged Al\u00b3\u207a ion can act as an acid towards OH\u207b as well as a base.' },
      { label: 'Extremely high melting point', reason: 'The 3+ and 2\u2212 charges create very strong electrostatic attraction.' },
      { label: 'Insoluble and chemically inert', reason: 'The protective oxide layer makes aluminium corrosion resistant.' },
    ],
    functionalGroups: [
      { name: 'Aluminate (AlO\u2082\u207b)', note: 'Formed when the amphoteric oxide dissolves in alkali.' },
    ],
    reactions: ['Al\u2082O\u2083 + 6HCl \u2192 2AlCl\u2083 + 3H\u2082O', 'Al\u2082O\u2083 + 2NaOH \u2192 2NaAlO\u2082 + H\u2082O', '2Al\u2082O\u2083 \u2192 4Al + 3O\u2082 (electrolysis)'],
    uses: ['Aluminium extraction', 'Abrasive and cutting tools', 'Sapphire and ruby gemstones'],
  },
  {
    formula: 'MgO',
    name: 'Magnesium oxide',
    type: 'Basic oxide (ionic)',
    generalFormula: 'MO \u2014 a Group 2 metal oxide',
    bonding: 'Ionic Mg\u00b2\u207a and O\u00b2\u207b in a rock-salt lattice.',
    structure: 'Giant ionic lattice with a very high melting point (2852 \u00b0C) and no conductivity when solid.',
    properties: [
      { label: 'Very high melting point', reason: 'Doubly charged ions produce strong attractions throughout the lattice.' },
      { label: 'Basic oxide \u2014 neutralises acids', reason: 'The oxide ion accepts protons from an acid.' },
      { label: 'White solid, insoluble in water', reason: 'The lattice energy is too high for water to break it apart, though it slowly hydrates.' },
    ],
    functionalGroups: [
      { name: 'Oxide ion (O\u00b2\u207b)', note: 'A strong base that reacts with acids to give a salt and water.' },
    ],
    reactions: ['MgO + 2HCl \u2192 MgCl\u2082 + H\u2082O', '2Mg + O\u2082 \u2192 2MgO', 'MgO + H\u2082O \u2192 Mg(OH)\u2082 (slow)'],
    uses: ['Refractory furnace linings', 'Antacid and laxative', 'Electrical insulation in heating elements'],
  },
  {
    formula: 'ZnO',
    name: 'Zinc oxide',
    type: 'Amphoteric oxide',
    generalFormula: 'MO \u2014 a metal oxide',
    bonding: 'Ionic with significant covalent character; the polarising Zn\u00b2\u207a ion makes it amphoteric.',
    structure: 'Giant lattice (wurtzite) that is white when cold and yellow when hot.',
    properties: [
      { label: 'Amphoteric', reason: 'It dissolves in both acids and alkalis, forming zinc salts or zincates.' },
      { label: 'Reversible colour change on heating', reason: 'Heating shifts the band gap, so it absorbs blue light and looks yellow.' },
      { label: 'Absorbs ultraviolet radiation', reason: 'Its wide band gap lets it absorb high-energy UV photons.' },
    ],
    functionalGroups: [
      { name: 'Zincate (ZnO\u2082\u00b2\u207b)', note: 'Formed when zinc oxide dissolves in excess alkali.' },
    ],
    reactions: ['ZnO + 2HCl \u2192 ZnCl\u2082 + H\u2082O', 'ZnO + 2NaOH \u2192 Na\u2082ZnO\u2082 + H\u2082O', '2Zn + O\u2082 \u2192 2ZnO'],
    uses: ['Sunscreen', 'Vulcanising rubber', 'Ointments for skin irritation'],
  },
  {
    formula: 'AgNO3',
    name: 'Silver nitrate',
    type: 'Ionic transition metal salt',
    generalFormula: 'AgNO\u2083 \u2014 a metal(I) nitrate',
    bonding: 'Ionic Ag\u207a and NO\u2083\u207b. The silver ion is easily reduced, so the compound is a mild oxidising agent.',
    structure: 'Soluble ionic lattice; the solid darkens in light as silver ions are reduced to silver metal.',
    properties: [
      { label: 'Very soluble in water', reason: 'The low charge on Ag\u207a and the large nitrate ion give a low lattice energy, easily overcome by hydration.' },
      { label: 'Darkens in light', reason: 'Light reduces Ag\u207a to silver metal, which appears black.' },
      { label: 'Forms characteristic precipitates with halides', reason: 'Ag\u207a and halide ions have very low solubility products, so they precipitate.' },
    ],
    functionalGroups: [
      { name: 'Nitrate (NO\u2083\u207b)', note: 'A soluble counter-ion used in the halide test.' },
    ],
    reactions: ['AgNO\u2083 + NaCl \u2192 AgCl + NaNO\u2083', '2AgNO\u2083 + Na\u2082CO\u2083 \u2192 Ag\u2082CO\u2083 + 2NaNO\u2083'],
    uses: ['Testing for halide ions', 'Photographic film', 'Antiseptic (silver nitrate sticks)'],
  },
  {
    formula: 'KCl',
    name: 'Potassium chloride',
    type: 'Ionic compound',
    generalFormula: 'MCl \u2014 a Group 1 metal chloride',
    bonding: 'Ionic K\u207a and Cl\u207b in a rock-salt lattice.',
    structure: 'Giant ionic lattice with a melting point of 770 \u00b0C.',
    properties: [
      { label: 'High melting point', reason: 'Strong electrostatic attractions must be broken before the solid melts.' },
      { label: 'Conducts when molten or dissolved', reason: 'Its ions become mobile charge carriers.' },
      { label: 'Soluble in water', reason: 'Ion\u2013dipole attraction with water releases enough energy to break the lattice.' },
    ],
    functionalGroups: [
      { name: 'Potassium ion (K\u207a)', note: 'Group 1 cation, essential for nerve and muscle function.' },
      { name: 'Chloride ion (Cl\u207b)', note: 'Group 7 anion, the main extracellular negative ion.' },
    ],
    reactions: ['KCl + AgNO\u2083 \u2192 AgCl + KNO\u2083', 'Electrolysis of molten KCl gives potassium and chlorine'],
    uses: ['Salt substitute', 'Fertilisers', 'Intravenous fluids'],
  },
  {
    formula: 'CaCl2',
    name: 'Calcium chloride',
    type: 'Ionic compound \u2014 deliquescent',
    generalFormula: 'MCl\u2082 \u2014 a Group 2 metal chloride',
    bonding: 'Ionic Ca\u00b2\u207a and two Cl\u207b ions; the 2+ charge gives a higher lattice energy than an alkali metal chloride.',
    structure: 'Giant ionic lattice that readily forms hydrates such as CaCl\u2082\u00b76H\u2082O.',
    properties: [
      { label: 'Very soluble and strongly hygroscopic', reason: 'High hydration energy of Ca\u00b2\u207a pulls water molecules into solution.' },
      { label: 'Dissolves exothermically', reason: 'Hydration releases more energy than the lattice energy required.' },
      { label: 'Lowers the freezing point of water', reason: 'Dissolved ions disrupt the hydrogen-bonded ice lattice.' },
    ],
    functionalGroups: [
      { name: 'Calcium ion (Ca\u00b2\u207a)', note: 'A 2+ cation that precipitates with carbonate and sulfate.' },
      { name: 'Chloride ion (Cl\u207b)', note: 'The counter-ion; gives a white precipitate with silver nitrate.' },
    ],
    reactions: ['CaCl\u2082 + Na\u2082CO\u2083 \u2192 CaCO\u2083 + 2NaCl', 'CaCl\u2082 + H\u2082SO\u2084 \u2192 CaSO\u2084 + 2HCl'],
    uses: ['De-icing roads', 'Damp absorber in desiccators', 'Calcium supplements'],
  },
  {
    formula: 'KMnO4',
    name: 'Potassium manganate(VII)',
    type: 'Ionic transition metal salt \u2014 strong oxidising agent',
    generalFormula: 'KMnO\u2084 \u2014 a metal(VII) manganate',
    bonding: 'Ionic K\u207a and MnO\u2084\u207b. The permanganate ion is covalent with extensive \u03c0 bonding on the manganese.',
    structure: 'Tetrahedral permanganate ion; the solid forms deep purple crystals.',
    properties: [
      { label: 'Intense purple colour', reason: 'Ligand-to-metal charge transfer in the MnO\u2084\u207b ion absorbs green light.' },
      { label: 'Strong oxidising agent in acidic solution', reason: 'Manganese is at +7, its highest oxidation state, so it readily accepts electrons.' },
      { label: 'Decolourises when reduced in acid', reason: 'It is reduced to colourless Mn\u00b2\u207a, which is why it is a self-indicating titrant.' },
    ],
    functionalGroups: [
      { name: 'Permanganate (MnO\u2084\u207b)', note: 'The oxidising species; the colour change signals the end point of a titration.' },
    ],
    reactions: ['2KMnO\u2084 + 16HCl \u2192 2KCl + 2MnCl\u2082 + 5Cl\u2082 + 8H\u2082O', 'MnO\u2084\u207b + 8H\u207a + 5Fe\u00b2\u207a \u2192 Mn\u00b2\u207a + 5Fe\u00b3\u207a + 4H\u2082O'],
    uses: ['Redox titration', 'Water treatment', 'Antiseptic (dilute)'],
  },
  {
    formula: 'SiO2',
    name: 'Silicon dioxide (silica)',
    type: 'Giant covalent network solid',
    generalFormula: 'SiO\u2082 \u2014 the oxide of silicon',
    bonding: 'Each silicon atom is covalently bonded to four oxygen atoms, and each oxygen bridges two silicons, forming a continuous giant network.',
    structure: 'Giant covalent lattice, not a simple molecule \u2014 this is why it is so hard and high melting.',
    properties: [
      { label: 'Very high melting point (1710 \u00b0C)', reason: 'Every atom is held by strong covalent bonds, so melting means breaking many bonds.' },
      { label: 'Hard and insoluble in water', reason: 'The network is continuous and non-polar, so water cannot separate the atoms.' },
      { label: 'Does not conduct electricity', reason: 'All outer electrons are localised in covalent bonds.' },
      { label: 'Acidic oxide \u2014 reacts with hot alkali', reason: 'The polar Si\u2013O bonds allow attack by hot concentrated hydroxide.' },
    ],
    functionalGroups: [
      { name: 'Siloxane bridge (Si\u2013O\u2013Si)', note: 'The repeating linkage that makes the giant covalent network.' },
    ],
    reactions: ['SiO\u2082 + 2NaOH \u2192 Na\u2082SiO\u2083 + H\u2082O', 'SiO\u2082 + CaCO\u2083 \u2192 CaSiO\u2083 + CO\u2082', 'SiO\u2082 + 2C \u2192 Si + 2CO'],
    uses: ['Glass manufacture', 'Sand for concrete', 'Quartz oscillators in electronics'],
  },
  {
    formula: 'NH4Cl',
    name: 'Ammonium chloride',
    type: 'Ionic salt of a weak base',
    generalFormula: 'NH\u2084X \u2014 an ammonium halide',
    bonding: 'Ionic NH\u2084\u207a and Cl\u207b. The ammonium ion is held by a dative N\u2013H bond.',
    structure: 'Ionic lattice that sublimes on heating, dissociating into ammonia and hydrogen chloride.',
    properties: [
      { label: 'Sublimes on heating', reason: 'It decomposes into two gases, NH\u2083 and HCl, which recombine on cooling.' },
      { label: 'Acidic in solution (pH about 5)', reason: 'The NH\u2084\u207a ion donates a proton to water, releasing H\u2083O\u207a.' },
      { label: 'Very soluble in water', reason: 'Both ions are singly charged, so hydration easily breaks the lattice.' },
    ],
    functionalGroups: [
      { name: 'Ammonium ion (NH\u2084\u207a)', note: 'A weak acid that hydrolyses to give an acidic solution.' },
    ],
    reactions: ['NH\u2084Cl \u21cc NH\u2083 + HCl', 'NH\u2084Cl + NaOH \u2192 NaCl + NH\u2083 + H\u2082O'],
    uses: ['Dry cell electrolyte', 'Flux in soldering', 'Smelling salts and cough medicine'],
  },
  {
    formula: 'O2',
    name: 'Oxygen',
    type: 'Elemental molecule (diatomic)',
    generalFormula: 'O\u2082 \u2014 a diatomic non-metal',
    bonding: 'A non-polar double bond O=O. The bond is strong (498 kJ/mol), which is why oxygen is relatively unreactive at room temperature.',
    structure: 'Two oxygen atoms joined by a double bond; the gas is held by weak London dispersion forces.',
    properties: [
      { label: 'Colourless, odourless gas, b.p. \u2212183 \u00b0C', reason: 'Only weak intermolecular forces hold the molecules together.' },
      { label: 'Supports combustion', reason: 'It is a good oxidising agent, so it accepts electrons from burning fuels.' },
      { label: 'Paramagnetic', reason: 'It has two unpaired electrons in its \u03c0* orbitals.' },
    ],
    functionalGroups: [
      { name: 'O=O double bond', note: 'The bond breaking and forming controls the energy of combustion reactions.' },
    ],
    reactions: ['C + O\u2082 \u2192 CO\u2082', '2Mg + O\u2082 \u2192 2MgO', '2H\u2082 + O\u2082 \u2192 2H\u2082O'],
    uses: ['Medical breathing support', 'Steel making', 'Rocket oxidiser'],
  },
  {
    formula: 'H2',
    name: 'Hydrogen',
    type: 'Elemental molecule (diatomic)',
    generalFormula: 'H\u2082 \u2014 a diatomic non-metal',
    bonding: 'A single non-polar H\u2013H covalent bond with a bond energy of 436 kJ/mol.',
    structure: 'Two hydrogen atoms; extremely weak intermolecular forces give a boiling point of \u2212253 \u00b0C.',
    properties: [
      { label: 'Lightest gas known', reason: 'Each molecule contains only two protons and two electrons.' },
      { label: 'Burns with a squeaky pop', reason: 'It reacts explosively with oxygen, releasing a large amount of energy.' },
      { label: 'Insoluble in water and a non-conductor', reason: 'It is non-polar with no ions or free electrons.' },
    ],
    functionalGroups: [
      { name: 'H\u2013H single bond', note: 'A strong non-polar bond; breaking it requires significant energy.' },
    ],
    reactions: ['2H\u2082 + O\u2082 \u2192 2H\u2082O', 'N\u2082 + 3H\u2082 \u21cc 2NH\u2083', 'H\u2082 + Cl\u2082 \u2192 2HCl'],
    uses: ['Ammonia manufacture', 'Hydrogenating fats', 'Fuel cells'],
  },
  {
    formula: 'N2',
    name: 'Nitrogen',
    type: 'Elemental molecule (diatomic)',
    generalFormula: 'N\u2082 \u2014 a diatomic non-metal',
    bonding: 'A very strong non-polar triple bond N\u2261N (945 kJ/mol), making nitrogen gas almost inert.',
    structure: 'Two nitrogen atoms; the gas is held by weak dispersion forces.',
    properties: [
      { label: 'Chemically unreactive at room temperature', reason: 'Breaking the triple bond needs a great deal of energy, and there is no dipole to react with.' },
      { label: 'Boils at \u2212196 \u00b0C', reason: 'Only weak intermolecular forces hold the molecules together.' },
      { label: 'Non-conductor', reason: 'The molecule is non-polar with no free electrons.' },
    ],
    functionalGroups: [
      { name: 'N\u2261N triple bond', note: 'The strongest common diatomic bond, which is why nitrogen fixation needs catalysts or high energy.' },
    ],
    reactions: ['N\u2082 + 3H\u2082 \u21cc 2NH\u2083', 'N\u2082 + O\u2082 \u2192 2NO (high temperature)', 'N\u2082 + 2O\u2082 \u2192 2NO\u2082'],
    uses: ['Food packaging atmosphere', 'Liquid nitrogen cooling', 'Inert blanketing gas'],
  },
  {
    formula: 'Cl2',
    name: 'Chlorine',
    type: 'Elemental molecule (diatomic halogen)',
    generalFormula: 'X\u2082 \u2014 a diatomic halogen',
    bonding: 'A non-polar single Cl\u2013Cl bond with strong London dispersion forces between the larger molecules.',
    structure: 'Two chlorine atoms; the yellow-green gas is denser than air.',
    properties: [
      { label: 'Yellow-green gas with a choking smell', reason: 'The large, polarisable molecule absorbs blue light, leaving the transmitted colour.' },
      { label: 'Strong oxidising and bleaching agent', reason: 'It is readily reduced to Cl\u207b, accepting electrons from dyes and microbes.' },
      { label: 'More reactive down the group', reason: 'Larger atoms hold their outer electrons less tightly, so they are easier to lose or share.' },
    ],
    functionalGroups: [
      { name: 'Cl\u2013Cl single bond', note: 'Breaks homolytically in UV light, which is why chlorine bleaches by radical substitution.' },
    ],
    reactions: ['Cl\u2082 + 2NaOH \u2192 NaCl + NaClO + H\u2082O', 'H\u2082 + Cl\u2082 \u2192 2HCl', 'Cl\u2082 + 2KBr \u2192 2KCl + Br\u2082'],
    uses: ['Water and swimming pool sterilisation', 'Bleach and PVC manufacture', 'Disinfectants'],
  },
  {
    formula: 'O3',
    name: 'Ozone',
    type: 'Elemental molecule (triatomic)',
    generalFormula: 'O\u2083 \u2014 an allotrope of oxygen',
    bonding: 'A bent molecule with a delocalised \u03c0 system, so the O\u2013O bonds are between single and double in character.',
    structure: 'Bent (117\u00b0) molecule, more reactive than O\u2082 because it is easily reduced.',
    properties: [
      { label: 'Pale blue gas with a sharp smell', reason: 'Its delocalised electrons absorb red light, so the gas looks blue.' },
      { label: 'Very strong oxidising agent', reason: 'It decomposes to O\u2082, releasing an oxygen atom that attacks other molecules.' },
      { label: 'Absorbs harmful ultraviolet light', reason: 'UV photons break the O\u2013O bond in the stratosphere, shielding the surface.' },
    ],
    functionalGroups: [
      { name: 'Ozonide / ozonide intermediate', note: 'The reactive oxygen species responsible for oxidative cleavage of alkenes.' },
    ],
    reactions: ['O\u2083 + 2KI + H\u2082O \u2192 I\u2082 + 2KOH + O\u2082', '2O\u2083 \u2192 3O\u2082', 'O\u2083 + NO \u2192 NO\u2082 + O\u2082'],
    uses: ['Water purification', 'Air sterilisation', 'Bleaching textiles'],
  },
];