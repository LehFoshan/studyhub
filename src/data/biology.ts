import type { ScienceUnit } from './types';

// Biology — four units, twelve chapters. Every chapter expands into a full
// 15-question quiz in ./drills.
export const biologyUnits: ScienceUnit[] = [
  {
    title: 'Cells and Transport',
    overview:
      'Cells are the basic unit of life. Learn the structures, what crosses membranes, and how enzymes control the reactions inside cells.',
    objectives: [
      'Compare plant and animal cell structures.',
      'Explain diffusion, osmosis and active transport.',
      'Describe how temperature and pH affect enzymes.',
    ],
    examTip:
      'Use precise terms: "partially permeable membrane", "concentration gradient", "denatured". Vague wording loses the mark.',
    chapters: [
      {
        number: 1,
        title: 'Cell Structure',
        notes: [
          'Animal cells have a nucleus, cytoplasm, membrane and mitochondria.',
          'Plant cells also have a cell wall, chloroplasts and a permanent vacuole.',
          'Mitochondria release energy through respiration.',
        ],
        facts: [
          { term: 'Nucleus', definition: 'The structure containing DNA that controls the cell' },
          { term: 'Cytoplasm', definition: 'The jelly-like fluid where most cell reactions occur' },
          { term: 'Cell membrane', definition: 'A partially permeable layer controlling what enters and leaves' },
          { term: 'Mitochondrion', definition: 'The organelle where aerobic respiration releases energy' },
          { term: 'Cell wall', definition: 'A rigid cellulose layer giving plant cells their shape' },
          { term: 'Chloroplast', definition: 'The organelle containing chlorophyll for photosynthesis' },
          { term: 'Permanent vacuole', definition: 'A fluid-filled space in plant cells that keeps them firm' },
        ],
        mcqs: [
          {
            q: 'Which structure is found in plant cells but not animal cells?',
            options: ['Chloroplast', 'Nucleus', 'Cytoplasm', 'Mitochondrion'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Chloroplasts, the cell wall and a large vacuole are plant-only features.',
          },
          {
            q: 'Which organelle releases energy through respiration?',
            options: ['Mitochondrion', 'Nucleus', 'Ribosome', 'Vacuole'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Mitochondria are the site of aerobic respiration.',
          },
        ],
      },
      {
        number: 2,
        title: 'Transport Across Membranes',
        notes: [
          'Diffusion moves particles from high to low concentration and needs no energy.',
          'Osmosis is the diffusion of water across a partially permeable membrane.',
          'Active transport moves substances against a gradient and requires energy.',
        ],
        facts: [
          { term: 'Diffusion', definition: 'Movement of particles from high to low concentration' },
          { term: 'Osmosis', definition: 'Movement of water across a partially permeable membrane' },
          { term: 'Active transport', definition: 'Movement against a concentration gradient using energy' },
          { term: 'Concentration gradient', definition: 'The difference in concentration between two regions' },
          { term: 'Surface area', definition: 'The area available for exchange, increased by folds and villi' },
          { term: 'Partially permeable', definition: 'Allowing some molecules through but not others' },
          { term: 'Turgid', definition: 'A plant cell made firm by water entering by osmosis' },
        ],
        mcqs: [
          {
            q: 'Which process requires energy from respiration?',
            options: ['Active transport', 'Diffusion', 'Osmosis', 'Evaporation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Active transport moves substances against a gradient, so it needs energy.',
          },
          {
            q: 'Water moves into a plant cell by:',
            options: ['Osmosis', 'Active transport', 'Respiration', 'Digestion'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Osmosis is the movement of water across a partially permeable membrane.',
          },
        ],
      },
      {
        number: 3,
        title: 'Enzymes',
        notes: [
          'Enzymes are biological catalysts made of protein.',
          'Each enzyme has an active site matching its substrate.',
          'High temperature or the wrong pH denatures the enzyme.',
        ],
        facts: [
          { term: 'Enzyme', definition: 'A protein that speeds up a reaction without being used up' },
          { term: 'Active site', definition: 'The region of an enzyme where the substrate binds' },
          { term: 'Denatured', definition: 'An enzyme whose active site has lost its shape, so it stops working' },
          { term: 'Substrate', definition: 'The molecule an enzyme acts on' },
          { term: 'Amylase', definition: 'An enzyme that breaks down starch into sugars' },
          { term: 'Optimum temperature', definition: 'The temperature at which an enzyme works fastest' },
          { term: 'Catalyst', definition: 'A substance that speeds up a reaction without being changed' },
        ],
        mcqs: [
          {
            q: 'What happens to an enzyme above its optimum temperature?',
            options: ['It denatures and stops working', 'It works faster indefinitely', 'It becomes a substrate', 'It turns into a lipid'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The active site loses its shape, so the substrate can no longer bind.',
          },
          {
            q: 'Amylase breaks down:',
            options: ['Starch', 'Protein', 'Fat', 'DNA'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Amylase digests starch into simpler sugars.',
          },
        ],
      },
    ],
  },
  {
    title: 'Human Body Systems',
    overview:
      'Circulation, digestion and gas exchange. The exam asks how structure supports function, so link every organ to its job.',
    objectives: [
      'Describe the heart, blood vessels and blood.',
      'Explain digestion and absorption in the gut.',
      'Relate gas exchange surfaces to their function.',
    ],
    examTip:
      'For "how is it adapted" questions, name the feature, then say what it achieves. Two steps, always.',
    chapters: [
      {
        number: 4,
        title: 'Circulation and Blood',
        notes: [
          'Arteries carry blood away from the heart; veins return it.',
          'Capillaries have thin walls for exchange.',
          'Red blood cells contain haemoglobin, which carries oxygen.',
        ],
        facts: [
          { term: 'Artery', definition: 'A vessel carrying blood away from the heart at high pressure' },
          { term: 'Vein', definition: 'A vessel returning blood to the heart at low pressure' },
          { term: 'Capillary', definition: 'A tiny vessel with a thin wall for exchange of materials' },
          { term: 'Haemoglobin', definition: 'The red pigment in red blood cells that binds oxygen' },
          { term: 'Plasma', definition: 'The liquid part of blood carrying dissolved substances' },
          { term: 'Platelet', definition: 'A cell fragment that helps blood clot' },
          { term: 'Ventricle', definition: 'A lower heart chamber that pumps blood out' },
        ],
        mcqs: [
          {
            q: 'Which blood vessels carry blood away from the heart?',
            options: ['Arteries', 'Veins', 'Capillaries', 'Ventricles'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Arteries carry blood away; veins return it.',
          },
          {
            q: 'Which component of blood carries oxygen?',
            options: ['Red blood cells', 'White blood cells', 'Platelets', 'Plasma'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Red blood cells contain haemoglobin, which binds oxygen.',
          },
        ],
      },
      {
        number: 5,
        title: 'Digestion and Absorption',
        notes: [
          'Digestion breaks food into small soluble molecules.',
          'Villi in the small intestine increase surface area for absorption.',
          'The large intestine absorbs remaining water.',
        ],
        facts: [
          { term: 'Villi', definition: 'Finger-like projections that increase surface area in the small intestine' },
          { term: 'Small intestine', definition: 'The organ where most absorption of digested food occurs' },
          { term: 'Large intestine', definition: 'The organ that absorbs water from undigested food' },
          { term: 'Bile', definition: 'A fluid that emulsifies fats into small droplets' },
          { term: 'Peristalsis', definition: 'Muscular contractions that move food along the gut' },
          { term: 'Absorption', definition: 'Movement of digested nutrients into the blood' },
          { term: 'Egestion', definition: 'Removal of undigested waste from the body' },
        ],
        mcqs: [
          {
            q: 'How are villi adapted for absorption?',
            options: ['They increase surface area', 'They store fat', 'They produce acid', 'They block water'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'More surface area means faster diffusion of nutrients into the blood.',
          },
          {
            q: 'Where is most water absorbed from food?',
            options: ['Large intestine', 'Stomach', 'Small intestine', 'Oesophagus'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The large intestine absorbs most remaining water.',
          },
        ],
      },
      {
        number: 6,
        title: 'Gas Exchange and Respiration',
        notes: [
          'Alveoli have thin walls, a large surface area and a rich blood supply.',
          'Aerobic respiration uses oxygen and releases more energy.',
          'Anaerobic respiration releases less energy and forms lactic acid in muscles.',
        ],
        facts: [
          { term: 'Alveolus', definition: 'A tiny air sac in the lungs where gas exchange occurs' },
          { term: 'Aerobic respiration', definition: 'Respiration using oxygen to release energy' },
          { term: 'Anaerobic respiration', definition: 'Respiration without oxygen, releasing less energy' },
          { term: 'Lactic acid', definition: 'The product of anaerobic respiration in muscles' },
          { term: 'Diaphragm', definition: 'The muscle sheet that changes the volume of the chest' },
          { term: 'Ventilation', definition: 'The movement of air in and out of the lungs' },
          { term: 'Blood supply', definition: 'A flow of blood that maintains a steep concentration gradient' },
        ],
        mcqs: [
          {
            q: 'Which feature helps alveoli exchange gases efficiently?',
            options: ['Thin walls and a large surface area', 'Thick walls for protection', 'A small surface area', 'No blood supply'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Thin walls shorten the diffusion distance and the large area increases it.',
          },
          {
            q: 'Anaerobic respiration in muscles produces:',
            options: ['Lactic acid', 'Oxygen', 'Carbon dioxide only', 'Glucose'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Muscles respire without oxygen, building up lactic acid.',
          },
        ],
      },
    ],
  },
  {
    title: 'Genetics and Reproduction',
    overview:
      'DNA, inheritance, how organisms reproduce, and how a gene can be cut from one organism and spliced into another. Genetic diagrams are the main calculation, and ratio terminology earns marks.',
    objectives: [
      'Describe chromosomes, genes and alleles.',
      'Use genetic diagrams to predict offspring ratios.',
      'Compare mitosis and meiosis.',
      'Describe the steps of DNA splicing and explain why bacteria can express a human gene.',
    ],
    examTip:
      'Label both parents and all possible offspring in a genetic diagram. The gamete row is often worth a mark on its own.',
    chapters: [
      {
        number: 7,
        title: 'DNA and Inheritance',
        notes: [
          'Chromosomes are made of DNA and carry genes.',
          'Alleles are different versions of the same gene.',
          'A dominant allele is expressed even when only one copy is present.',
        ],
        facts: [
          { term: 'Gene', definition: 'A section of DNA coding for one characteristic' },
          { term: 'Allele', definition: 'A version of a gene controlling a characteristic' },
          { term: 'Dominant', definition: 'An allele expressed even when only one copy is present' },
          { term: 'Recessive', definition: 'An allele expressed only when two copies are present' },
          { term: 'Genotype', definition: 'The combination of alleles an organism carries' },
          { term: 'Phenotype', definition: 'The observable characteristic of an organism' },
          { term: 'Homozygous', definition: 'Having two identical alleles for a gene' },
        ],
        mcqs: [
          {
            q: 'A dominant allele is one that:',
            options: ['Is expressed when one copy is present', 'Is expressed only with two copies', 'Is always harmful', 'Cannot be inherited'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'One dominant allele is enough for the characteristic to show.',
          },
          {
            q: 'Crossing two heterozygotes (Aa \u00d7 Aa) gives what phenotype ratio?',
            options: ['3 dominant : 1 recessive', '1 : 1', '1 : 2 : 1', '4 : 0'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'The genotypes AA, Aa, Aa and aa give three dominant to one recessive.',
          },
        ],
      },
      {
        number: 8,
        title: 'Cell Division',
        notes: [
          'Mitosis produces two genetically identical diploid cells.',
          'Meiosis produces four genetically different haploid gametes.',
          'Meiosis halves the chromosome number before fertilisation.',
        ],
        facts: [
          { term: 'Mitosis', definition: 'Cell division producing two identical diploid cells' },
          { term: 'Meiosis', definition: 'Cell division producing four genetically different haploid cells' },
          { term: 'Diploid', definition: 'A cell with two copies of each chromosome' },
          { term: 'Haploid', definition: 'A cell with one copy of each chromosome' },
          { term: 'Gamete', definition: 'A sex cell such as a sperm or an egg' },
          { term: 'Chromosome', definition: 'A structure of DNA carrying many genes' },
          { term: 'Variation', definition: 'Differences between individuals caused by genes and environment' },
        ],
        mcqs: [
          {
            q: 'How many cells does meiosis produce?',
            options: ['Four', 'Two', 'One', 'Eight'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Meiosis produces four genetically different haploid cells.',
          },
          {
            q: 'Why is meiosis important for sexual reproduction?',
            options: ['It halves the chromosome number', 'It doubles the chromosome number', 'It keeps cells identical', 'It stops variation'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Halving the chromosome number keeps it stable after fertilisation.',
          },
        ],
      },
      {
        number: 9,
        title: 'Reproduction',
        notes: [
          'Sexual reproduction involves gametes and creates genetic variation.',
          'Asexual reproduction produces genetically identical offspring.',
          'Plants can reproduce asexually by runners or cuttings.',
        ],
        facts: [
          { term: 'Sexual reproduction', definition: 'Reproduction involving the fusion of gametes' },
          { term: 'Asexual reproduction', definition: 'Reproduction producing genetically identical offspring' },
          { term: 'Fertilisation', definition: 'The fusion of a sperm and an egg nucleus' },
          { term: 'Clone', definition: 'An organism genetically identical to its parent' },
          { term: 'Pollination', definition: 'Transfer of pollen from anther to stigma' },
          { term: 'Runners', definition: 'Stems that grow sideways and produce new plants asexually' },
          { term: 'Variation', definition: 'Differences between offspring that sexual reproduction increases' },
        ],
        mcqs: [
          {
            q: 'Which type of reproduction produces genetically identical offspring?',
            options: ['Asexual', 'Sexual', 'Fertilisation', 'Meiosis'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Asexual reproduction uses one parent, so offspring are clones.',
          },
          {
            q: 'Pollination is the transfer of pollen from:',
            options: ['Anther to stigma', 'Stigma to anther', 'Leaf to root', 'Root to leaf'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Pollen moves from the male anther to the female stigma.',
          },
        ],
      },
      {
        number: 10,
        title: 'Genetic Engineering and DNA Splicing',
        notes: [
          'DNA splicing (genetic engineering) means cutting a gene out of one organism and joining it into the DNA of another.',
          'A restriction enzyme cuts DNA at a specific base sequence and leaves short single-stranded sticky ends.',
          'The plasmid vector is cut with the same enzyme, so its sticky ends are complementary to the gene and the two can base-pair.',
          'DNA ligase seals the sugar-phosphate backbone of the joins, forming a recombinant plasmid.',
          'The plasmid is put into a host cell such as a bacterium, which is then selected and cloned to make the product.',
          'The genetic code is universal, which is why a human insulin gene is read correctly by a bacterium.',
        ],
        facts: [
          { term: 'Restriction enzyme', definition: 'An enzyme that cuts DNA at a specific base sequence' },
          { term: 'Sticky end', definition: 'A short single-stranded overhang that can base-pair with a complementary end' },
          { term: 'DNA ligase', definition: 'The enzyme that joins the sugar-phosphate backbones of DNA fragments' },
          { term: 'Plasmid', definition: 'A small circular DNA molecule used as a vector in bacteria' },
          { term: 'Vector', definition: 'A carrier that transfers a gene into a host cell' },
          { term: 'Recombinant DNA', definition: 'DNA made by joining together fragments from two different organisms' },
          { term: 'Transgenic organism', definition: 'An organism containing a gene that has been transferred from another species' },
          { term: 'Marker gene', definition: 'A gene that shows which cells have taken up the plasmid' },
          { term: 'Gene therapy', definition: 'Treating a genetic disorder by inserting a working copy of the faulty gene' },
          { term: 'CRISPR-Cas9', definition: 'A gene-editing tool that cuts DNA at a chosen target sequence' },
        ],
        mcqs: [
          {
            q: 'Which enzyme cuts DNA at a specific base sequence to make sticky ends?',
            options: ['A restriction enzyme', 'DNA ligase', 'DNA polymerase', 'A protease'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A restriction enzyme recognises a specific sequence and cuts there, leaving sticky ends.',
          },
          {
            q: 'Why can a bacterium make human insulin once the human gene is inserted?',
            options: ['The genetic code is universal', 'Bacteria use different bases', 'Bacteria have a nucleus', 'Bacterial DNA is smaller'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The same bases code for the same amino acids in almost all organisms, so the bacterial ribosomes translate the human gene correctly.',
          },
          {
            q: 'Which enzyme joins the gene into the plasmid?',
            options: ['DNA ligase', 'A restriction enzyme', 'DNA helicase', 'Amylase'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'DNA ligase seals the sugar-phosphate backbone once the matching sticky ends have base-paired.',
          },
        ],
      },
    ],
  },
  {
    title: 'Ecology and Environment',
    overview:
      'Organisms and their surroundings. Energy flow, photosynthesis and human impact are the three big exam themes.',
    objectives: [
      'Interpret food chains and energy pyramids.',
      'Describe photosynthesis and its limiting factors.',
      'Explain the effects of human activity on ecosystems.',
    ],
    examTip:
      'Remember energy is lost as heat at every trophic level, so biomass pyramids narrow upwards.',
    chapters: [
      {
        number: 11,
        title: 'Ecosystems and Food Chains',
        notes: [
          'Producers make their own food and start every food chain.',
          'Energy is lost as heat at each trophic level.',
          'Decomposers break down dead material and recycle nutrients.',
        ],
        facts: [
          { term: 'Producer', definition: 'An organism that makes its own food by photosynthesis' },
          { term: 'Consumer', definition: 'An organism that obtains energy by eating other organisms' },
          { term: 'Decomposer', definition: 'An organism that breaks down dead material and recycles nutrients' },
          { term: 'Food chain', definition: 'A sequence showing energy transfer between organisms' },
          { term: 'Trophic level', definition: 'A feeding position in a food chain' },
          { term: 'Biomass', definition: 'The mass of living material at each trophic level' },
          { term: 'Habitat', definition: 'The place where an organism lives' },
        ],
        mcqs: [
          {
            q: 'What is a producer in a food chain?',
            options: ['An organism that makes its own food', 'An animal that eats plants', 'A fungus that decomposes waste', 'A top predator'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Producers such as plants photosynthesise and start the chain.',
          },
          {
            q: 'In a food chain, energy is:',
            options: ['Lost as heat at each level', 'Gained at each level', 'Constant between levels', 'Unlimited'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Energy is transferred to the surroundings as heat, so less is available higher up.',
          },
        ],
      },
      {
        number: 12,
        title: 'Photosynthesis and Plant Transport',
        notes: [
          'Photosynthesis: carbon dioxide + water \u2192 glucose + oxygen.',
          'Chlorophyll absorbs light energy in the chloroplasts.',
          'Light intensity, carbon dioxide and temperature can limit the rate.',
        ],
        facts: [
          { term: 'Photosynthesis', definition: 'Making glucose from carbon dioxide and water using light energy' },
          { term: 'Chlorophyll', definition: 'The green pigment that absorbs light for photosynthesis' },
          { term: 'Limiting factor', definition: 'The factor in shortest supply that limits the rate of photosynthesis' },
          { term: 'Stomata', definition: 'Pores in leaves that allow gases to diffuse in and out' },
          { term: 'Xylem', definition: 'Vessels that carry water and minerals up the plant' },
          { term: 'Phloem', definition: 'Vessels that carry dissolved sugars around the plant' },
          { term: 'Transpiration', definition: 'Loss of water vapour from leaves through the stomata' },
        ],
        mcqs: [
          {
            q: 'Which gas is released during photosynthesis?',
            options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Methane'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Carbon dioxide and water make glucose and oxygen.',
          },
          {
            q: 'Which vessel carries water up a plant?',
            options: ['Xylem', 'Phloem', 'Stomata', 'Root hair'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Xylem transports water and dissolved minerals upwards.',
          },
        ],
      },
      {
        number: 13,
        title: 'Human Impact and Cycles',
        notes: [
          'Burning fossil fuels increases atmospheric carbon dioxide.',
          'The carbon cycle moves carbon between organisms, the air, soil and water.',
          'Deforestation reduces carbon absorption and destroys habitats.',
        ],
        facts: [
          { term: 'Carbon cycle', definition: 'The movement of carbon between living things, the air, soil and water' },
          { term: 'Greenhouse effect', definition: 'Trapping of infrared radiation by atmospheric gases' },
          { term: 'Deforestation', definition: 'Removal of forests, reducing carbon dioxide absorption' },
          { term: 'Biodiversity', definition: 'The variety of species in an ecosystem' },
          { term: 'Sustainability', definition: 'Meeting present needs without harming future generations' },
          { term: 'Eutrophication', definition: 'Nutrient pollution causing excessive plant growth and oxygen loss in water' },
          { term: 'Conservation', definition: 'Protecting habitats and species to maintain biodiversity' },
        ],
        mcqs: [
          {
            q: 'Which activity increases atmospheric carbon dioxide most directly?',
            options: ['Burning fossil fuels', 'Planting trees', 'Recycling glass', 'Building wind turbines'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Combustion of fossil fuels releases stored carbon as carbon dioxide.',
          },
          {
            q: 'Why is deforestation harmful to the carbon cycle?',
            options: ['Fewer trees absorb carbon dioxide', 'It increases photosynthesis', 'It adds oxygen', 'It cools the atmosphere'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Trees remove carbon dioxide, so losing forests leaves more in the atmosphere.',
          },
        ],
      },
    ],
  },
];