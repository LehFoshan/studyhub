import type { ScienceUnit } from './science/types';

// Psychology — follows the Cambridge A Level 9990 structure: approaches, issues
// and debates, research methods, then the applied specialisms (clinical, health,
// organisational and consumer). Four units, twelve chapters.
export const psychologyUnits: ScienceUnit[] = [
  {
    title: 'Approaches, Issues and Debates',
    overview:
      'Psychology explains behaviour through competing approaches. This unit sets out the biological, cognitive, learning and social perspectives, then examines the debates that decide how far any explanation can be trusted.',
    objectives: [
      'Compare the assumptions and methods of the main approaches.',
      'Explain issues such as nature/nurture and determinism.',
      'Evaluate debates using evidence from named studies.',
    ],
    examTip:
      'Evaluation must be specific. "Bandura\u2019s study lacks ecological validity because it used a laboratory and an artificial doll" scores; "it is unreliable" does not.',
    chapters: [
      {
        number: 1,
        title: 'The Biological and Cognitive Approaches',
        notes: [
          'The biological approach explains behaviour through genes, brain structure, neurotransmitters and hormones.',
          'The cognitive approach models the mind as an information-processing system using schemas and memory stores.',
          'Both approaches favour objective measurement, but differ over whether behaviour is caused by biology or by mental processing.',
        ],
        facts: [
          { term: 'Biological approach', definition: 'An approach explaining behaviour through physiology, genes and brain chemistry' },
          { term: 'Cognitive approach', definition: 'An approach explaining behaviour through internal mental processes' },
          { term: 'Schema', definition: 'A mental framework that organises knowledge and guides interpretation' },
          { term: 'Neurotransmitter', definition: 'A chemical that carries signals across a synapse' },
          { term: 'Localisation of function', definition: 'The idea that specific brain areas carry out specific tasks' },
          { term: 'Cognitive bias', definition: 'A systematic pattern of deviation from rational judgement' },
        ],
        mcqs: [
          {
            q: 'The cognitive approach compares the mind to:',
            options: ['An information-processing system', 'A blank slate', 'A set of reflexes only', 'A social group'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Cognitive psychologists model input, processing and output, often using computer analogies.',
          },
          {
            q: 'A schema is best described as:',
            options: ['A mental framework for organising knowledge', 'A hormone', 'A brain region', 'A type of reinforcement'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Schemas are organised knowledge structures that shape how new information is interpreted.',
          },
          {
            q: 'Localisation of function claims that:',
            options: ['Specific brain areas perform specific tasks', 'The brain works as one undifferentiated unit', 'Behaviour is entirely learned', 'Genes have no role in behaviour'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Localisation links particular functions, such as language, to particular cortical areas.',
          },
        ],
      },
      {
        number: 2,
        title: 'The Learning and Social Approaches',
        notes: [
          'Classical conditioning learns by association; operant conditioning learns by consequence.',
          'Social learning theory adds observation, imitation and vicarious reinforcement.',
          'Social psychology explains behaviour through group membership, norms and identity.',
        ],
        facts: [
          { term: 'Classical conditioning', definition: 'Learning by associating a neutral stimulus with an unconditioned stimulus' },
          { term: 'Operant conditioning', definition: 'Learning through reinforcement and punishment' },
          { term: 'Vicarious reinforcement', definition: 'Learning by observing another person being rewarded' },
          { term: 'Social learning theory', definition: 'The theory that behaviour is learned by observation and imitation' },
          { term: 'Social identity', definition: 'The part of the self derived from group membership' },
          { term: 'Conformity', definition: 'Changing behaviour or belief to match a group' },
        ],
        mcqs: [
          {
            q: 'Learning by observing another person being rewarded is called:',
            options: ['Vicarious reinforcement', 'Classical conditioning', 'Negative reinforcement', 'Extinction'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Seeing someone else reinforced increases the chance the observer imitates the behaviour.',
          },
          {
            q: 'Operant conditioning is based on:',
            options: ['Consequences of behaviour', 'Association of two stimuli', 'Unconscious conflict', 'Brain localisation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Reinforcement and punishment shape whether a behaviour is repeated.',
          },
          {
            q: 'Social identity theory suggests people gain self-esteem from:',
            options: ['Belonging to positively valued groups', 'Avoiding all groups', 'Classical conditioning', 'Genetic inheritance'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Group membership contributes to self-concept, especially when the group compares favourably.',
          },
        ],
      },
      {
        number: 3,
        title: 'Issues and Debates',
        notes: [
          'The nature/nurture debate asks how far behaviour is inherited rather than learned.',
          'Free will and determinism question whether behaviour is chosen or caused.',
          'Ethnocentrism and cultural bias affect whether findings generalise beyond the original sample.',
        ],
        facts: [
          { term: 'Nature/nurture debate', definition: 'The argument over whether biology or experience explains behaviour' },
          { term: 'Determinism', definition: 'The view that behaviour is caused by factors outside the person\u2019s control' },
          { term: 'Free will', definition: 'The view that people can choose how they behave' },
          { term: 'Ethnocentrism', definition: 'Judging other cultures by the standards of one\u2019s own' },
          { term: 'Cultural bias', definition: 'A distortion arising from studying only one cultural group' },
          { term: 'Reductionism', definition: 'Explaining complex behaviour by breaking it into simpler components' },
        ],
        mcqs: [
          {
            q: 'Ethnocentrism means:',
            options: ['Judging other cultures by your own culture\u2019s standards', 'Studying many cultures equally', 'Ignoring genetics entirely', 'Believing behaviour is free'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Ethnocentric research assumes one culture\u2019s norms are universal.',
          },
          {
            q: 'Reductionism is criticised because it:',
            options: ['Oversimplifies complex behaviour', 'Uses too many participants', 'Ignores statistics', 'Rejects all biological evidence'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Breaking behaviour into single components can lose the interaction between factors.',
          },
          {
            q: 'Determinism holds that behaviour is:',
            options: ['Caused by factors beyond the person\u2019s control', 'Always freely chosen', 'Impossible to study', 'Purely cultural'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Determinist accounts explain behaviour through prior causes such as biology or learning history.',
          },
        ],
      },
    ],
  },
  {
    title: 'Research Methods',
    overview:
      'Psychology is a science because its claims are tested. This unit covers experiments and variables, the alternatives when experiments are impossible or unethical, and the analysis, validity and ethics that decide what the data can support.',
    objectives: [
      'Design experiments with controlled variables and appropriate designs.',
      'Describe non-experimental methods and their strengths.',
      'Evaluate validity, reliability and ethical acceptability.',
    ],
    examTip:
      'When asked to design a study, name the design, the sample, the procedure, the controls and the ethics. Marks are allocated to each of those headings.',
    chapters: [
      {
        number: 4,
        title: 'Experiments and Variables',
        notes: [
          'The independent variable is manipulated and the dependent variable measured.',
          'Independent measures use different participants per condition; repeated measures use the same participants.',
          'Demand characteristics and order effects are the main threats to experimental validity.',
        ],
        facts: [
          { term: 'Independent variable', definition: 'The variable the researcher manipulates' },
          { term: 'Dependent variable', definition: 'The variable the researcher measures' },
          { term: 'Independent measures design', definition: 'An experiment using different participants in each condition' },
          { term: 'Repeated measures design', definition: 'An experiment using the same participants in every condition' },
          { term: 'Demand characteristics', definition: 'Cues that lead participants to guess the aim and change behaviour' },
          { term: 'Random allocation', definition: 'Assigning participants to conditions by chance to reduce bias' },
        ],
        mcqs: [
          {
            q: 'In a repeated measures design, the main risk is:',
            options: ['Order effects', 'Individual differences between groups', 'Too many participants', 'No control group'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Using the same people in each condition can produce practice or fatigue effects.',
          },
          {
            q: 'The dependent variable is the one that is:',
            options: ['Measured', 'Manipulated', 'Held constant', 'Randomised'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The researcher changes the IV and measures the effect on the DV.',
          },
          {
            q: 'Random allocation helps to:',
            options: ['Reduce participant bias between conditions', 'Increase order effects', 'Remove the need for consent', 'Guarantee significant results'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Chance assignment spreads individual differences evenly across conditions.',
          },
        ],
      },
      {
        number: 5,
        title: 'Non-Experimental Methods',
        notes: [
          'Observations record behaviour directly, and can be structured or unstructured, overt or covert.',
          'Questionnaires and interviews collect self-report data but depend on honesty and memory.',
          'Case studies examine one individual or small group in depth, giving rich but ungeneralisable data.',
        ],
        facts: [
          { term: 'Naturalistic observation', definition: 'Watching behaviour in its normal setting without interference' },
          { term: 'Covert observation', definition: 'Observing participants without their knowledge' },
          { term: 'Inter-rater reliability', definition: 'Agreement between observers recording the same behaviour' },
          { term: 'Self-report', definition: 'Data given by participants about their own experience' },
          { term: 'Case study', definition: 'An in-depth study of one person or a small group' },
          { term: 'Social desirability bias', definition: 'Answering in a way that presents the self favourably' },
        ],
        mcqs: [
          {
            q: 'Inter-rater reliability concerns agreement between:',
            options: ['Observers', 'Participants', 'Conditions', 'Hypotheses'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Two observers recording the same event should produce consistent records.',
          },
          {
            q: 'Social desirability bias affects:',
            options: ['Self-report methods', 'Naturalistic observation', 'Brain scans', 'Random allocation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Participants may under-report behaviour that others would disapprove of.',
          },
          {
            q: 'The main weakness of a case study is:',
            options: ['Results are hard to generalise', 'It uses too many participants', 'It cannot use interviews', 'It has no ethical issues'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A single case provides rich detail but limited generalisability.',
          },
        ],
      },
      {
        number: 6,
        title: 'Data Analysis, Validity and Ethics',
        notes: [
          'Descriptive statistics summarise data; inferential statistics test whether a difference is significant.',
          'Internal validity concerns whether the study measured what it intended; ecological validity concerns realism.',
          'Ethical guidelines require informed consent, confidentiality, the right to withdraw and protection from harm.',
        ],
        facts: [
          { term: 'Descriptive statistics', definition: 'Measures that summarise a data set, such as the mean' },
          { term: 'Inferential statistics', definition: 'Tests that estimate whether a result is likely by chance' },
          { term: 'Ecological validity', definition: 'How far findings generalise to real-world settings' },
          { term: 'Informed consent', definition: 'Agreement to take part given with full knowledge of the study' },
          { term: 'Confidentiality', definition: 'Keeping participants\u2019 identities and data private' },
          { term: 'Standard deviation', definition: 'A measure of the spread of scores around the mean' },
        ],
        mcqs: [
          {
            q: 'Ecological validity concerns whether findings:',
            options: ['Generalise to real-world settings', 'Are statistically significant', 'Use a large sample', 'Were ethically approved'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Artificial laboratory tasks may not reflect behaviour outside the lab.',
          },
          {
            q: 'Inferential statistics are used to:',
            options: ['Estimate whether a result is likely by chance', 'Summarise the mean', 'Describe the sample', 'Record observations'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Inferential tests indicate whether a difference is statistically significant.',
          },
          {
            q: 'The right to withdraw means participants may:',
            options: ['Leave the study at any time', 'See other participants\u2019 data', 'Change the hypothesis', 'Refuse confidentiality'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Ethical guidelines require that participation remains voluntary throughout.',
          },
        ],
      },
    ],
  },
  {
    title: 'Clinical and Health Psychology',
    overview:
      'This unit applies psychology to mental illness and physical health: how schizophrenia and mood disorders are explained and treated, and how stress, pain and adherence shape medical outcomes.',
    objectives: [
      'Explain biological and psychological accounts of schizophrenia.',
      'Compare explanations and treatments for mood disorders.',
      'Apply psychological models to stress, pain and treatment adherence.',
    ],
    examTip:
      'For treatment questions, always state the mechanism. "Antipsychotics block dopamine receptors, reducing positive symptoms" is worth more than naming the drug.',
    chapters: [
      {
        number: 7,
        title: 'Schizophrenia',
        notes: [
          'Schizophrenia is characterised by positive symptoms such as hallucinations and negative symptoms such as flat affect.',
          'The dopamine hypothesis explains positive symptoms through excess dopaminergic activity.',
          'Family environment and cognitive biases are used to explain relapse and symptom maintenance.',
        ],
        facts: [
          { term: 'Positive symptom', definition: 'An addition to normal experience, such as a hallucination' },
          { term: 'Negative symptom', definition: 'A loss of normal function, such as emotional flatness' },
          { term: 'Dopamine hypothesis', definition: 'The explanation that excess dopamine activity causes psychotic symptoms' },
          { term: 'Ventricle enlargement', definition: 'A structural brain difference found in some people with schizophrenia' },
          { term: 'Expressed emotion', definition: 'Criticism and over-involvement within a family that predicts relapse' },
          { term: 'Antipsychotic', definition: 'A drug that reduces psychotic symptoms, usually by blocking dopamine' },
        ],
        mcqs: [
          {
            q: 'A hallucination is classified as a:',
            options: ['Positive symptom', 'Negative symptom', 'Cognitive symptom', 'Physical symptom'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Positive symptoms add unusual experiences such as hallucinations and delusions.',
          },
          {
            q: 'The dopamine hypothesis proposes that schizophrenia is linked to:',
            options: ['Excess dopamine activity', 'Too little serotonin', 'Reduced brain volume only', 'Childhood learning'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The hypothesis links positive symptoms to overactive dopamine pathways.',
          },
          {
            q: 'High expressed emotion in families is associated with:',
            options: ['Increased relapse rates', 'Complete recovery', 'Lower medication use', 'Fewer symptoms'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Criticism and over-involvement are linked to a higher chance of relapse.',
          },
        ],
      },
      {
        number: 8,
        title: 'Depression and Bipolar Disorder',
        notes: [
          'Depression involves persistent low mood, while bipolar disorder includes manic episodes as well.',
          'Cognitive explanations emphasise negative schemas and faulty thinking patterns.',
          'Biological treatments target neurotransmitter activity; psychological treatments change thinking and behaviour.',
        ],
        facts: [
          { term: 'Unipolar depression', definition: 'Depression without episodes of mania' },
          { term: 'Mania', definition: 'A period of elevated mood, energy and impulsive behaviour' },
          { term: 'Negative schema', definition: 'A persistent pattern of negative interpretation about the self' },
          { term: 'Cognitive behavioural therapy', definition: 'A treatment that changes unhelpful thoughts and behaviours' },
          { term: 'SSRI', definition: 'An antidepressant that increases serotonin availability' },
          { term: 'Learned helplessness', definition: 'Passivity following repeated failure to control outcomes' },
        ],
        mcqs: [
          {
            q: 'Bipolar disorder differs from unipolar depression because it includes:',
            options: ['Manic episodes', 'Only negative symptoms', 'Hallucinations', 'Memory loss'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Bipolar disorder involves both low and elevated mood states.',
          },
          {
            q: 'CBT aims primarily to:',
            options: ['Change unhelpful thoughts and behaviours', 'Block dopamine receptors', 'Increase sleep only', 'Remove childhood memories'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'CBT identifies and restructures distorted thinking while changing behaviour patterns.',
          },
          {
            q: 'Learned helplessness describes passivity after:',
            options: ['Repeated experience of uncontrollable outcomes', 'A single success', 'Genetic mutation', 'Social conformity'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Repeated failure to control events leads to giving up, a model for depression.',
          },
        ],
      },
      {
        number: 9,
        title: 'Stress, Pain and Patient Adherence',
        notes: [
          'Stress is the response to demands appraised as exceeding the person\u2019s resources.',
          'Pain perception is influenced by attention, expectation and emotional state, not tissue damage alone.',
          'Adherence to treatment is influenced by the regimen, the relationship with the practitioner and beliefs about illness.',
        ],
        facts: [
          { term: 'Stress', definition: 'A response to demands appraised as exceeding personal resources' },
          { term: 'General adaptation syndrome', definition: 'Selye\u2019s three-stage model of alarm, resistance and exhaustion' },
          { term: 'Gate control theory', definition: 'The theory that pain signals can be blocked in the spinal cord' },
          { term: 'Adherence', definition: 'The extent to which a patient follows agreed treatment' },
          { term: 'Health belief model', definition: 'A model explaining health behaviour through perceived threat and benefit' },
          { term: 'Placebo effect', definition: 'An improvement caused by expectation rather than the treatment itself' },
        ],
        mcqs: [
          {
            q: 'The gate control theory explains why:',
            options: ['Pain can be reduced by other sensory input or attention', 'Pain always matches tissue damage', 'Stress has no effect on health', 'Drugs are always necessary'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'Competing signals and psychological factors can close the "gate" to pain transmission.',
          },
          {
            q: 'Adherence means:',
            options: ['Following an agreed treatment plan', 'Refusing treatment', 'Changing medication daily', 'Attending once only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Adherence is the degree to which a patient follows the agreed regimen.',
          },
          {
            q: 'The general adaptation syndrome has three stages: alarm, resistance and:',
            options: ['Exhaustion', 'Recovery', 'Relapse', 'Adaptation'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Prolonged stress eventually depletes resources, leading to exhaustion.',
          },
        ],
      },
    ],
  },
  {
    title: 'Organisational and Consumer Psychology',
    overview:
      'Psychology shapes how people work and buy. This unit covers motivation at work, leadership and group behaviour, and the psychological processes behind consumer choice and advertising.',
    objectives: [
      'Explain theories of work motivation and job satisfaction.',
      'Evaluate leadership styles and group influences on performance.',
      'Explain how advertising and decision-making shape consumer behaviour.',
    ],
    examTip:
      'Apply theories to the scenario given. Naming Herzberg is worth one mark; explaining how pay would be a hygiene factor in this specific workplace earns the rest.',
    chapters: [
      {
        number: 10,
        title: 'Motivation to Work',
        notes: [
          'Content theories such as Maslow and Herzberg identify what motivates people.',
          'Process theories such as expectancy theory explain how motivation is formed.',
          'Job design, autonomy and feedback all affect satisfaction and performance.',
        ],
        facts: [
          { term: 'Intrinsic motivation', definition: 'Motivation arising from interest or satisfaction in the task itself' },
          { term: 'Extrinsic motivation', definition: 'Motivation arising from external rewards such as pay' },
          { term: 'Hygiene factor', definition: 'A Herzberg factor that prevents dissatisfaction without motivating' },
          { term: 'Expectancy theory', definition: 'The theory that motivation depends on expected effort, performance and outcome' },
          { term: 'Job enrichment', definition: 'Increasing responsibility and meaning in a job' },
          { term: 'Job rotation', definition: 'Moving employees between tasks to reduce monotony' },
        ],
        mcqs: [
          {
            q: 'In Herzberg\u2019s theory, pay is typically a:',
            options: ['Hygiene factor', 'Motivator', 'Reinforcer', 'Leadership style'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Pay prevents dissatisfaction but does not by itself create positive motivation.',
          },
          {
            q: 'Intrinsic motivation comes from:',
            options: ['The task itself', 'A bonus', 'Supervision', 'Job security'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Intrinsic motivation is internal, arising from interest and satisfaction in the work.',
          },
          {
            q: 'Job enrichment increases:',
            options: ['Responsibility and meaning', 'Repetition', 'Working hours', 'Supervision'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Enrichment gives employees more control and meaningful responsibility.',
          },
        ],
      },
      {
        number: 11,
        title: 'Leadership and Group Behaviour',
        notes: [
          'Leadership styles range from autocratic through democratic to laissez-faire.',
          'Group norms, roles and cohesion affect performance and conformity.',
          'Groupthink describes flawed decisions caused by pressure to agree.',
        ],
        facts: [
          { term: 'Autocratic leadership', definition: 'A style where the leader makes decisions without consulting the group' },
          { term: 'Democratic leadership', definition: 'A style that involves the group in decisions' },
          { term: 'Laissez-faire leadership', definition: 'A style giving the group freedom with little direction' },
          { term: 'Group cohesion', definition: 'The strength of attraction and commitment within a group' },
          { term: 'Groupthink', definition: 'Faulty decisions caused by pressure to agree' },
          { term: 'Social loafing', definition: 'Reduced individual effort when working in a group' },
        ],
        mcqs: [
          {
            q: 'Groupthink leads to:',
            options: ['Poor decisions because dissent is suppressed', 'Better decisions through debate', 'Higher individual effort', 'Stronger leadership'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Pressure for consensus can silence doubts and produce flawed decisions.',
          },
          {
            q: 'Social loafing means individuals:',
            options: ['Exert less effort in a group than alone', 'Work harder in groups', 'Refuse all teamwork', 'Lead the group'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'When individual contributions are hard to see, effort tends to drop.',
          },
          {
            q: 'A democratic leader:',
            options: ['Involves the group in decisions', 'Makes all decisions alone', 'Gives no direction', 'Avoids all feedback'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Democratic leadership consults the group while retaining responsibility.',
          },
        ],
      },
      {
        number: 12,
        title: 'Consumer Decision Making and Advertising',
        notes: [
          'Consumer decisions range from habitual to extensive problem solving.',
          'Advertising works through attention, emotional appeal, repetition and social proof.',
          'Heuristics such as anchoring and scarcity shorten decisions and can be exploited.',
        ],
        facts: [
          { term: 'Heuristic', definition: 'A mental shortcut used to make a quick decision' },
          { term: 'Anchoring', definition: 'Relying heavily on the first piece of information offered' },
          { term: 'Social proof', definition: 'Assuming an action is correct because others do it' },
          { term: 'Brand loyalty', definition: 'Repeated purchasing of the same brand over time' },
          { term: 'Impulse buying', definition: 'An unplanned purchase made with little deliberation' },
          { term: 'Scarcity appeal', definition: 'Persuading by suggesting limited availability' },
        ],
        mcqs: [
          {
            q: 'Anchoring describes reliance on:',
            options: ['The first piece of information given', 'The cheapest option', 'Peer pressure only', 'Long-term memory'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Initial figures set a reference point that later judgements are adjusted from.',
          },
          {
            q: 'Social proof works because people:',
            options: ['Assume others\u2019 behaviour indicates the correct choice', 'Prefer the highest price', 'Avoid all advertising', 'Read every detail'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Seeing others choose an option signals that it is safe and appropriate.',
          },
          {
            q: 'Impulse buying is characterised by:',
            options: ['Little deliberation before purchase', 'Extensive research', 'Comparing many brands', 'Waiting for a sale'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Impulse purchases are made quickly, often triggered by emotion or display.',
          },
        ],
      },
    ],
  },
];