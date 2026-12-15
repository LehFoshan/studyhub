import { businessUnitExams } from './businessExamBank';
import { mathSectionExams } from './mathEdexcel';
import { mandarinExams } from './mandarin';
import { scienceExams } from './science';
import { appliedExams } from './applied';

export type ExamQuestion = {
  question: string;
  marks: number;
  scheme: string[];
};

// Exam-style questions with mark schemes, keyed by subject code.
// Each array is ordered to match the topic order in src/data/questions.ts,
// so index 0 = first topic, index 1 = second topic, and so on.
export const examQuestions: Record<string, ExamQuestion[]> = {
  english: [
    {
      question:
        'Rewrite the following sentence so that it is grammatically correct: "The group of students were late because they had forget their books."',
      marks: 3,
      scheme: [
        'Correct subject-verb agreement: "was" (the group ... was).',
        'Correct past participle: "forgotten" not "forget".',
        'Sentence reads fluently with all errors corrected.',
      ],
    },
    {
      question:
        'Read a passage in which a character returns to a childhood home. Explain how the writer creates a sense of nostalgia. Refer to language in your answer.',
      marks: 5,
      scheme: [
        'Identifies a technique (e.g. sensory imagery, personification, contrasting tenses).',
        'Supports each point with a short quotation from the passage.',
        'Explains the effect on the reader rather than just naming the technique.',
        'Comments on more than one example to show range.',
        'Uses subject terminology accurately (e.g. "semantic field", "asyndeton").',
      ],
    },
    {
      question:
        'Write a letter to your local council arguing for better recycling facilities in your area. Aim for around 250 words.',
      marks: 6,
      scheme: [
        'Correct letter format: greeting, sign-off, appropriate register.',
        'Clear argument with at least three developed points.',
        'Persuasive devices used effectively (rhetorical questions, statistics, direct address).',
        'Paragraphs are logically organised and linked.',
        'Varied sentence structures for effect.',
        'Accurate spelling, punctuation, and grammar throughout.',
      ],
    },
  ],
  mandarin: [
    {
      question: 'Write the pinyin with correct tone marks for: 你好、谢谢、学生.',
      marks: 3,
      scheme: [
        '你好 = nǐ hǎo (both third tone, correct marks).',
        '谢谢 = xiè xie (correct tone marks).',
        '学生 = xué sheng (second tone then neutral tone).',
      ],
    },
    {
      question:
        'Translate into Chinese: "I have two books and three pens." Use the correct measure words.',
      marks: 4,
      scheme: [
        'Uses 我有 to mean "I have".',
        'Correct measure word 本 for books (两本书).',
        'Correct measure word 支 for pens (三支笔).',
        'Character accuracy and correct word order.',
      ],
    },
    {
      question:
        'Describe your daily routine in about 100 Chinese characters. Include times of day and at least three activities.',
      marks: 6,
      scheme: [
        'Uses time expressions correctly (早上、下午、晚上).',
        'Correct use of 我 + verb structure.',
        'At least three clearly stated activities.',
        'Characters mostly accurate with correct stroke order knowledge.',
        'Uses at least two connectives (然后、以后).',
        'Coherent and appropriate length.',
      ],
    },
  ],
  math: [
    // Number & Arithmetic
    {
      question:
        'A length is measured as 9 cm correct to the nearest centimetre. (a) Write down the lower bound. (b) Write down the upper bound. (c) A box weighs 120 g correct to 2 significant figures — write down the upper bound of the weight.',
      marks: 4,
      scheme: [
        'Lower bound = 9 − 0.5 = 8.5 cm.',
        'Upper bound = 9 + 0.5 = 9.5 cm.',
        '120 g to 2 s.f.: half a unit of the last significant figure = 5 g.',
        'Upper bound = 125 g.',
      ],
    },
    // Ratio & Proportion
    {
      question:
        'Pau, Sam and Tia share £240 in the ratio 3 : 4 : 5. Sam and Tia each give £10 of their share to Pau. Work out the new ratio of their amounts in its simplest form.',
      marks: 4,
      scheme: [
        'One part = 240 ÷ 12 = £20, so originally Pau £60, Sam £80, Tia £100.',
        'Pau receives £20: £80. Sam: £70. Tia: £90.',
        'New ratio 80 : 70 : 90.',
        'Simplified to 8 : 7 : 9.',
      ],
    },
    // Percentages & Finance
    {
      question:
        'A bracelet costs 4000 Swiss francs. Its value increases by 7% each year. Work out its value at the end of 3 years, correct to the nearest franc.',
      marks: 3,
      scheme: [
        'Uses the multiplier 1.07 for a 7% increase.',
        '4000 × 1.07³.',
        '= 4900 francs (to the nearest franc).',
      ],
    },
    // Algebraic Expressions & Factorisation
    {
      question: 'Expand and simplify 3x(2x + 5)(7x − 4).',
      marks: 3,
      scheme: [
        'Expands (2x + 5)(7x − 4) = 14x² + 27x − 20.',
        'Multiplies the result by 3x.',
        '= 42x³ + 81x² − 60x.',
      ],
    },
    // Simultaneous Equations
    {
      question:
        'Solve the simultaneous equations 3x + 5y = 8 and 4x + y = −3.5. Show clear algebraic working.',
      marks: 4,
      scheme: [
        'Rearranges one equation to make y (or x) the subject.',
        'Substitutes to form a single equation in one variable.',
        'Obtains x = −1.5.',
        'Obtains y = 2.5.',
      ],
    },
    // Quadratic Equations & Graphs
    {
      question:
        'The curve y = x² + 2x + 3 has a minimum point. (a) Complete the square to write it in the form (x + p)² + q. (b) Write down the coordinates of the minimum point.',
      marks: 4,
      scheme: [
        'Completes the square: (x + 1)² + 2.',
        'Identifies p = 1 and q = 2.',
        'Minimum occurs when (x + 1)² = 0, i.e. x = −1.',
        'Minimum point (−1, 2).',
      ],
    },
    // Inequalities & Calculus
    {
      question: 'Solve the inequality 7 − 3t < 2t + 15.',
      marks: 3,
      scheme: [
        'Rearranges to −8 < 5t.',
        'Divides both sides by 5.',
        't > −1.6.',
      ],
    },
    // Pythagoras, Trigonometry & Geometry
    {
      question:
        'In triangle ABC, AB = 7 cm, AC = 9 cm and angle BAC = 40°. (a) Calculate BC correct to 3 significant figures. (b) Calculate the area of the triangle.',
      marks: 5,
      scheme: [
        'Uses the cosine rule: BC² = 7² + 9² − 2(7)(9)cos40°.',
        'BC² ≈ 33.5, so BC ≈ 5.79 cm (3 s.f.).',
        'Uses area = ½ × 7 × 9 × sin40°.',
        'Area ≈ 20.2 cm².',
        'Correct rounding and units.',
      ],
    },
    // Circles, Sectors & Volume
    {
      question:
        'A sector of a circle has radius 16 cm and angle 140°. Calculate the area of the sector, correct to 3 significant figures.',
      marks: 2,
      scheme: [
        'Uses area = (140/360) × π × 16².',
        '= 313 cm² (3 s.f.).',
      ],
    },
    // Statistics & Probability
    {
      question:
        'A bag contains 5 red, 3 blue and 2 green counters. Two counters are taken at random without replacement. Find the probability that both counters are red.',
      marks: 4,
      scheme: [
        'Probability the first is red = 5/10.',
        'Recognises the second draw is without replacement: 4/9.',
        'Multiplies: 5/10 × 4/9.',
        'Final answer = 2/9.',
      ],
    },
    // Transformations, Vectors & Sequences
    {
      question:
        'An arithmetic series has 20th term 123 and the sum of the first 30 terms is 2880. Work out the first term a and the common difference d.',
      marks: 5,
      scheme: [
        'Uses a + 19d = 123.',
        'Uses (30/2)(2a + 29d) = 2880, i.e. 2a + 29d = 192.',
        'Solves the pair of simultaneous equations.',
        'd = 6.',
        'a = 9.',
      ],
    },
  ],
  physics: [
    {
      question:
        'A cyclist accelerates uniformly from rest to 8 m/s in 4 seconds. The total mass of cyclist and bike is 90 kg. Calculate the acceleration and the resultant force.',
      marks: 5,
      scheme: [
        'Uses a = (v − u) / t.',
        'Acceleration = 2 m/s².',
        'States F = ma.',
        'Correct substitution (90 × 2).',
        'Force = 180 N with correct unit.',
      ],
    },
    {
      question:
        'Explain, in terms of energy transfer, why a bouncing ball never returns to its original height. Include the relevant energy forms.',
      marks: 5,
      scheme: [
        'States gravitational potential energy at the top.',
        'Identifies energy converted to kinetic energy on falling.',
        'Recognises energy is transferred to thermal energy (and sound).',
        'States that total energy is conserved but not all is returned to GPE.',
        'Concludes each bounce is lower due to energy dissipation.',
      ],
    },
    {
      question:
        'A 12 V battery is connected to two resistors of 4 Ω and 6 Ω in series. Calculate the total resistance, the current, and the potential difference across each resistor.',
      marks: 6,
      scheme: [
        'Total resistance = 4 + 6 = 10 Ω (series adds).',
        'Uses V = IR to find current.',
        'Current = 12 / 10 = 1.2 A.',
        'States current is the same through both series resistors.',
        'P.d. across 4 Ω = 4.8 V.',
        'P.d. across 6 Ω = 7.2 V, and they sum to 12 V.',
      ],
    },
  ],
  chemistry: [
    {
      question:
        'Describe the structure of an atom of sodium (Na, atomic number 11) including the number of protons, neutrons, and electrons and their arrangement.',
      marks: 5,
      scheme: [
        'Identifies nucleus contains 11 protons.',
        'Neutrons = 12 (mass number 23 − 11).',
        'Electrons = 11, equal to protons in a neutral atom.',
        'Electron arrangement 2, 8, 1.',
        'States one electron is in the outer shell (explaining reactivity).',
      ],
    },
    {
      question:
        'Zinc reacts with dilute hydrochloric acid. Write a word equation and a balanced symbol equation, and describe a test for the gas produced.',
      marks: 6,
      scheme: [
        'Word equation: zinc + hydrochloric acid → zinc chloride + hydrogen.',
        'Correct symbols: Zn + 2HCl → ZnCl₂ + H₂.',
        'Equation balanced (atoms equal both sides).',
        'Identifies the gas as hydrogen.',
        'Test: lighted splint gives a squeaky pop.',
        'Clear, accurate scientific vocabulary.',
      ],
    },
    {
      question:
        'Explain the difference between alkanes and alkenes using their structures and a chemical test to distinguish them.',
      marks: 5,
      scheme: [
        'Alkanes are saturated (single C–C bonds).',
        'Alkenes are unsaturated (contain a C=C double bond).',
        'General formulae: CₙH₂ₙ₊₂ vs CₙH₂ₙ.',
        'Test: add bromine water.',
        'Alkene decolourises bromine water; alkane does not.',
      ],
    },
  ],
  biology: [
    {
      question:
        'Compare the structure of a plant cell and an animal cell, naming three structures found in plant cells but not animal cells.',
      marks: 5,
      scheme: [
        'Identifies cell wall (only plant).',
        'Identifies chloroplasts (only plant).',
        'Identifies a large permanent vacuole (only plant).',
        'Notes shared structures (nucleus, cytoplasm, membrane, mitochondria).',
        'Links each plant-only structure to a function.',
      ],
    },
    {
      question:
        'Explain how the structure of the small intestine is adapted for the absorption of digested food.',
      marks: 5,
      scheme: [
        'Names villi (small finger-like projections).',
        'Villi increase surface area for absorption.',
        'Thin walls / single-cell epithelium shorten diffusion distance.',
        'Rich blood supply maintains a concentration gradient.',
        'Links structure to efficient diffusion of glucose and amino acids.',
      ],
    },
    {
      question:
        'Describe the process of photosynthesis, including the word equation and the factors that limit its rate.',
      marks: 6,
      scheme: [
        'Word equation: carbon dioxide + water → glucose + oxygen.',
        'States light energy is absorbed by chlorophyll.',
        'Identifies limiting factors: light intensity, CO₂ concentration, temperature.',
        'Explains that the slowest factor limits the rate.',
        'Links the products (glucose and oxygen) to their uses.',
        'Accurate use of scientific terms.',
      ],
    },
  ],
  business: businessUnitExams,
  business_legacy: [
    {
      question:
        'Explain the four factors of production and give a real-world example of each.',
      marks: 5,
      scheme: [
        'Land — natural resources (e.g. farmland).',
        'Labour — human effort/workforce (e.g. factory workers).',
        'Capital — man-made resources (e.g. machinery, tools).',
        'Enterprise — risk-taking and organisation (e.g. the entrepreneur).',
        'Clear examples for each factor.',
      ],
    },
    {
      question:
        'A business is deciding how to promote a new snack aimed at teenagers. Evaluate two suitable promotional methods.',
      marks: 6,
      scheme: [
        'Identifies relevant methods (e.g. social media, influencers, TV).',
        'Explains how each suits the teenage target market.',
        'Discusses cost against audience reach.',
        'Considers potential disadvantages of each method.',
        'Reaches a justified recommendation.',
        'Uses business terminology accurately.',
      ],
    },
    {
      question:
        'A firm sells 5,000 units at $12 each. Fixed costs are $30,000 and variable costs are $5 per unit. Calculate the profit and explain what the break-even point shows.',
      marks: 6,
      scheme: [
        'Revenue = 5,000 × $12 = $60,000.',
        'Variable costs = 5,000 × $5 = $25,000.',
        'Total costs = $30,000 + $25,000 = $55,000.',
        'Profit = $5,000.',
        'Defines break-even as revenue = total costs.',
        'Explains break-even indicates the minimum sales to avoid a loss.',
      ],
    },
  ],
  economics: [
    {
      question:
        'Explain the concept of opportunity cost using an example of a government choosing between spending on healthcare or defence.',
      marks: 5,
      scheme: [
        'Defines opportunity cost as the next best alternative forgone.',
        'Applies it to the government spending choice.',
        'Explains that choosing healthcare means forgoing defence (or vice versa).',
        'Links to scarcity of resources.',
        'Uses an example to illustrate the trade-off.',
      ],
    },
    {
      question:
        'Using a demand and supply diagram (described in words), explain the effect of a rise in the price of a substitute good on the market for tea.',
      marks: 6,
      scheme: [
        'Identifies a substitute (e.g. coffee) rising in price.',
        'States consumers switch away from the substitute.',
        'Demand for tea increases (curve shifts right).',
        'Equilibrium price rises.',
        'Equilibrium quantity rises.',
        'Clear chain of reasoning with correct terminology.',
      ],
    },
    {
      question:
        'Explain two policies a government could use to reduce inflation and discuss a possible drawback of each.',
      marks: 6,
      scheme: [
        'Identifies monetary policy (raising interest rates).',
        'Explains how higher rates reduce spending and demand.',
        'Identifies fiscal policy (cutting spending/raising tax).',
        'Explains how this reduces aggregate demand.',
        'Drawback: may slow growth or raise unemployment.',
        'Balanced evaluation of the trade-off.',
      ],
    },
  ],
  dt: [
    {
      question:
        'Compare a thermoplastic and a thermoset plastic, and give one suitable product for each.',
      marks: 5,
      scheme: [
        'Thermoplastic can be reheated and reshaped.',
        'Thermoset cannot be reheated (cross-linked structure).',
        'Correct product for thermoplastic (e.g. drinks bottle, PVC pipe).',
        'Correct product for thermoset (e.g. plug, kettle handle).',
        'Links properties to the product choice.',
      ],
    },
    {
      question:
        'Describe the stages of the design process from identifying a problem to evaluating the final product.',
      marks: 6,
      scheme: [
        'Identifies the problem and writes a design brief/specification.',
        'Performs research into existing products and users.',
        'Generates a range of initial ideas.',
        'Develops ideas with sketches/models and selects the best.',
        'Plans manufacture and produces the product.',
        'Evaluates against the specification and suggests improvements.',
      ],
    },
    {
      question:
        'Explain the difference between job, batch, and mass production, and state when each is most suitable.',
      marks: 5,
      scheme: [
        'Job production — one-off, bespoke items.',
        'Batch production — groups of identical items.',
        'Mass production — continuous, high volume.',
        'Correct suitability examples for each.',
        'Links method to scale of demand and cost.',
      ],
    },
  ],
  cs: [
    {
      question:
        'Convert the binary number 110110 into denary and hexadecimal. Show your working.',
      marks: 5,
      scheme: [
        'Correct place values: 32 + 16 + 4 + 2.',
        'Denary = 54.',
        'Splits into nibbles: 0011 and 0110.',
        'Correct hex digits 3 and 6.',
        'Hexadecimal = 36.',
      ],
    },
    {
      question:
        'Describe the difference between a stack and a queue, and give one practical use of each.',
      marks: 5,
      scheme: [
        'Stack is Last-In-First-Out (LIFO).',
        'Queue is First-In-First-Out (FIFO).',
        'Correct use of a stack (e.g. undo function, function calls).',
        'Correct use of a queue (e.g. printer queue, task scheduling).',
        'Accurate terminology.',
      ],
    },
    {
      question:
        'Explain how the CPU uses the fetch-decode-execute cycle to run instructions.',
      marks: 5,
      scheme: [
        'Fetch: instruction retrieved from memory using the program counter.',
        'Decode: control unit interprets the instruction.',
        'Execute: the instruction is carried out (ALU/registers).',
        'Program counter is incremented.',
        'Cycle repeats with each instruction.',
      ],
    },
  ],
  accounting: [
    {
      question:
        'State the accounting equation and explain, with an example, how a transaction keeps it balanced.',
      marks: 5,
      scheme: [
        'States Assets = Liabilities + Equity.',
        'Correctly defines each element.',
        'Gives a valid transaction (e.g. buying equipment with cash).',
        'Explains one asset increases while another decreases.',
        'Confirms the equation stays balanced.',
      ],
    },
    {
      question:
        'Explain the difference between the income statement and the statement of financial position.',
      marks: 5,
      scheme: [
        'Income statement shows revenue and expenses over a period.',
        'It calculates profit or loss.',
        'Statement of financial position shows assets, liabilities, and equity.',
        'It is a snapshot at a specific date.',
        'Clear comparison of the two statements.',
      ],
    },
    {
      question:
        'A business has current assets of $40,000 and current liabilities of $25,000. Calculate the current ratio and comment on what it shows.',
      marks: 4,
      scheme: [
        'Uses current ratio = current assets / current liabilities.',
        'Correct substitution: 40,000 / 25,000.',
        'Ratio = 1.6.',
        'Interprets: the business can cover short-term debts comfortably.',
      ],
    },
  ],
  geography: [
    {
      question:
        'Explain the processes of erosion and deposition that shape a river as it flows from source to mouth.',
      marks: 5,
      scheme: [
        'Names erosion processes (hydraulic action, abrasion, attrition, solution).',
        'Describes how the valley becomes wider and flatter downstream.',
        'Explains that the river loses energy on the lower course.',
        'Links reduced energy to deposition.',
        'Accurate use of landform terms.',
      ],
    },
    {
      question:
        'Discuss the push and pull factors that cause rural-to-urban migration in a named developing country.',
      marks: 6,
      scheme: [
        'Names a suitable country.',
        'Identifies push factors (e.g. lack of jobs, poor services).',
        'Identifies pull factors (e.g. employment, healthcare).',
        'Explains how these factors interact.',
        'Considers both positive and negative consequences.',
        'Balanced conclusion.',
      ],
    },
    {
      question:
        'Explain the factors that influence the distribution of population in a country you have studied.',
      marks: 5,
      scheme: [
        'Identifies physical factors (climate, relief, water supply).',
        'Identifies human factors (jobs, transport, safety).',
        'Explains how these create dense and sparse areas.',
        'Uses a specific example.',
        'Clear, accurate explanation.',
      ],
    },
  ],
  history: [
    {
      question:
        'Explain the long-term causes of World War I and identify the event that triggered its outbreak.',
      marks: 6,
      scheme: [
        'Identifies militarism and the arms race.',
        'Identifies the alliance system.',
        'Identifies imperialism and nationalism.',
        'Explains how these built tension.',
        'Identifies the assassination of Archduke Franz Ferdinand as the trigger.',
        'Clear causal explanation.',
      ],
    },
    {
      question:
        'Why did appeasement fail to prevent the outbreak of World War II? Use specific examples.',
      marks: 6,
      scheme: [
        'Defines appeasement (giving in to demands to avoid war).',
        'Gives examples (Remilitarisation of the Rhineland, Munich Agreement).',
        'Explains Hitler was encouraged to take greater risks.',
        'Notes the failure of the League of Nations.',
        'Links appeasement directly to the invasion of Poland.',
        'Justified judgement.',
      ],
    },
    {
      question:
        'Explain the significance of the Berlin Wall during the Cold War and its fall in 1989.',
      marks: 5,
      scheme: [
        'States the Wall divided East and West Berlin (1961).',
        'It symbolised the division between capitalism and communism.',
        'Explains its role in preventing East Germans fleeing west.',
        'Notes the Wall fell in 1989 amid reforms.',
        'Links the fall to the end of the Cold War.',
      ],
    },
  ],
  art: [
    {
      question:
        'Explain how the artist uses colour and composition to create mood in a piece you have studied.',
      marks: 5,
      scheme: [
        'Identifies the artwork and artist.',
        'Describes the colour palette used.',
        'Explains how contrast or harmony affects mood.',
        'Comments on composition (rule of thirds, balance, focal point).',
        'Links choices to the overall effect.',
      ],
    },
    {
      question:
        'Compare the styles of Impressionism and Cubism, referring to the techniques each movement used.',
      marks: 6,
      scheme: [
        'Impressionism: visible brushstrokes capturing light.',
        'Cubism: geometric fragmentation and multiple viewpoints.',
        'Names relevant artists for each.',
        'Contrasts the aims of the two movements.',
        'Discusses the effect on the viewer.',
        'Accurate art vocabulary.',
      ],
    },
    {
      question:
        'Describe the process of creating a sculpture using the modelling method and evaluate when it is best used.',
      marks: 5,
      scheme: [
        'Modelling is an additive process (building up material).',
        'Uses a pliable material (clay, wax).',
        'Describes shaping by hand or tools.',
        'States it suits organic, detailed forms.',
        'Evaluates the advantage of easy alteration vs. fragility.',
      ],
    },
  ],
  add_math: [
    {
      question:
        'Differentiate y = 3x² + 4x − 7 and find the coordinates of the stationary point.',
      marks: 6,
      scheme: [
        'Differentiates term by term: dy/dx = 6x + 4.',
        'Sets dy/dx = 0.',
        'Solves 6x + 4 = 0 giving x = −2/3.',
        'Substitutes x back into the original equation.',
        'Correct y value.',
        'States the coordinates of the stationary point.',
      ],
    },
    {
      question:
        'Solve the equation sin²θ + sinθ = 0 for 0° ≤ θ ≤ 360°.',
      marks: 5,
      scheme: [
        'Factorises as sinθ(sinθ + 1) = 0.',
        'First solution: sinθ = 0 gives θ = 0°, 180°, 360°.',
        'Second solution: sinθ = −1.',
        'Gives θ = 270°.',
        'All solutions within the range listed.',
      ],
    },
    {
      question:
        'A particle moves so that its displacement s = t³ − 6t² + 9t. Find its velocity and acceleration at t = 2.',
      marks: 6,
      scheme: [
        'Differentiates displacement to get velocity: v = 3t² − 12t + 9.',
        'Substitutes t = 2.',
        'Velocity = 12 − 24 + 9 = −3 m/s.',
        'Differentiates velocity to get acceleration: a = 6t − 12.',
        'Substitutes t = 2.',
        'Acceleration = 0 m/s².',
      ],
    },
  ],
  further_math: [
    {
      question: 'Express (3 + 4i)(2 − i) in the form a + bi.',
      marks: 5,
      scheme: [
        'Expands using FOIL correctly.',
        '6 − 3i + 8i − 4i².',
        'Uses i² = −1 to get −4i² = +4.',
        'Combines real parts: 6 + 4 = 10.',
        'Combines imaginary parts: 5i, giving 10 + 5i.',
      ],
    },
    {
      question:
        'Find the determinant and inverse of the matrix [[3, 1], [2, 4]] where they exist.',
      marks: 5,
      scheme: [
        'Determinant = (3 × 4) − (1 × 2).',
        'Determinant = 10.',
        'States the matrix is non-singular.',
        'Inverse = 1/det × [[4, −1], [−2, 3]].',
        'Correct final inverse = [[0.4, −0.1], [−0.2, 0.3]].',
      ],
    },
    {
      question:
        'Use mathematical induction to prove that the sum of the first n natural numbers is n(n+1)/2.',
      marks: 6,
      scheme: [
        'Base case: n = 1 works (1 = 1).',
        'Assumes the result is true for n = k.',
        'Considers the sum up to n = k + 1.',
        'Adds (k+1) to the assumed result.',
        'Simplifies to (k+1)(k+2)/2.',
        'Concludes the result holds for all n by induction.',
      ],
    },
  ],
  psychology: [
    {
      question:
        'Design a laboratory experiment to investigate the effect of noise on memory recall. Identify your independent and dependent variables.',
      marks: 6,
      scheme: [
        'States a clear, testable hypothesis.',
        'Identifies the IV (level of noise).',
        'Identifies the DV (number of items recalled).',
        'Describes experimental and control conditions.',
        'Controls extraneous variables.',
        'Considers ethical issues (consent, no harm).',
      ],
    },
    {
      question:
        'Explain how the structure and function of a neuron allow communication across a synapse.',
      marks: 5,
      scheme: [
        'Identifies dendrites receiving signals.',
        'Axon carries the electrical impulse.',
        'Synaptic gap between neurons.',
        'Neurotransmitters released across the gap.',
        'Links to transmission of the signal to the next neuron.',
      ],
    },
    {
      question:
        'Explain the difference between classical and operant conditioning, using a named study for each.',
      marks: 6,
      scheme: [
        'Classical conditioning: association of two stimuli.',
        'Correct example (Pavlov and the bell).',
        'Operant conditioning: learning through reinforcement.',
        'Correct example (Skinner and reinforcement).',
        'Contrasts the mechanisms clearly.',
        'Accurate use of psychological terminology.',
      ],
    },
  ],
  sociology: [
    {
      question:
        'Compare functionalist and conflict theories of society, referring to a named sociologist for each.',
      marks: 6,
      scheme: [
        'Functionalism: society as interrelated parts (Durkheim).',
        'Conflict theory: society divided by inequality (Marx).',
        'Explains how each views institutions like education.',
        'Discusses strengths of each perspective.',
        'Discusses limitations of each perspective.',
        'Balanced comparison.',
      ],
    },
    {
      question:
        'Explain how social class can affect educational achievement, using sociological evidence.',
      marks: 5,
      scheme: [
        'Identifies material factors (income, housing).',
        'Identifies cultural factors (language, values).',
        'Gives a relevant example or study.',
        'Explains how these affect attainment.',
        'Clear link between class and outcomes.',
      ],
    },
    {
      question:
        'Evaluate the role of the family as an agent of socialisation in modern society.',
      marks: 6,
      scheme: [
        'Defines socialisation.',
        'Explains primary socialisation in the family.',
        'Discusses functions (norms, values, identity).',
        'Considers changes in family structures.',
        'Weighs the family against other agents (education, media).',
        'Evidence-based conclusion.',
      ],
    },
  ],
  eng_lit: [
    {
      question:
        'Analyse how a poet uses form and language to convey a sense of loss in a poem you have studied.',
      marks: 6,
      scheme: [
        'Names the poem and poet.',
        'Identifies language techniques (imagery, metaphor).',
        'Explains the effect on the reader.',
        'Comments on form and structure (rhyme, line length).',
        'Uses embedded quotations.',
        'Links language choices to the theme of loss.',
      ],
    },
    {
      question:
        'How does the writer present the theme of power in a prose text you have studied?',
      marks: 6,
      scheme: [
        'Names the text and author.',
        'Identifies a clear thesis about power.',
        'Uses quotations to support points.',
        'Analyses language and structure.',
        'Refers to context where relevant.',
        'Sustained and focused argument.',
      ],
    },
    {
      question:
        'Explain how a playwright creates dramatic tension in a key scene, referring to stagecraft and dialogue.',
      marks: 6,
      scheme: [
        'Names the play and scene.',
        'Refers to stage directions/blocking.',
        'Analyses dialogue and language choices.',
        'Identifies dramatic devices (irony, pacing).',
        'Explains the effect on the audience.',
        'Uses subject terminology accurately.',
      ],
    },
  ],
  global_perspectives: [
    {
      question:
        'Choose a global issue and explain why it requires international cooperation to solve.',
      marks: 5,
      scheme: [
        'Names a clear global issue (e.g. climate change).',
        'Explains its multi-country impact.',
        'Identifies why one nation cannot solve it alone.',
        'Gives evidence or examples.',
        'Links to the need for cooperation.',
      ],
    },
    {
      question:
        'Evaluate the argument that renewable energy can fully replace fossil fuels. Consider different perspectives.',
      marks: 6,
      scheme: [
        'Outlines the case for renewables.',
        'Outlines the case for retaining fossil fuels.',
        'Considers economic and technical barriers.',
        'Weighs evidence from different viewpoints.',
        'Acknowledges bias in sources.',
        'Reaches a justified conclusion.',
      ],
    },
    {
      question:
        'Explain how you would assess the reliability of two sources about a global issue you have studied.',
      marks: 5,
      scheme: [
        'Considers the origin/author of each source.',
        'Considers the purpose and audience.',
        'Checks for bias or one-sidedness.',
        'Compares the two sources with each other.',
        'Reaches a reasoned judgement on reliability.',
      ],
    },
  ],
};

// Mathematics uses one exam question per Edexcel strand (see ./mathEdexcel.ts).
examQuestions.math = mathSectionExams;

// Chinese (Mandarin) uses one exam question per skill topic (see ./mandarin).
examQuestions.mandarin = mandarinExams;

// Science subjects use one exam question per unit (see ./science).
examQuestions.physics = scienceExams('physics');
examQuestions.chemistry = scienceExams('chemistry');
examQuestions.biology = scienceExams('biology');

// Design & Technology, Economics and Computer Science use one exam question per
// unit (see ./dt, ./economics, ./computerScience).
examQuestions.dt = appliedExams('dt');
examQuestions.economics = appliedExams('economics');
examQuestions.cs = appliedExams('cs');

// English Language and English Literature use one exam question per unit.
examQuestions.english = appliedExams('english');
examQuestions.eng_lit = appliedExams('eng_lit');

// Accounting and Geography use one exam question per unit
// (see ./accounting, ./geography).
examQuestions.accounting = appliedExams('accounting');
examQuestions.geography = appliedExams('geography');

// History, Art & Design, Additional Mathematics, Further Mathematics, Psychology,
// Sociology and Global Perspectives use one exam question per unit.
[
  'history',
  'art',
  'add_math',
  'further_math',
  'psychology',
  'sociology',
  'global_perspectives',
].forEach((code) => {
  examQuestions[code] = appliedExams(code);
});

export function getExamQuestions(code: string): ExamQuestion[] {
  return examQuestions[code] ?? [];
}