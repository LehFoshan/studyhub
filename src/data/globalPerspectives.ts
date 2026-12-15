import type { ScienceUnit } from './science/types';

// Global Perspectives — follows the Cambridge IGCSE 0457 structure: the skills of
// research and critical thinking, the Written Paper, the Individual Report and the
// Team Project, applied to the syllabus global topics. Four units, twelve chapters.
export const globalPerspectivesUnits: ScienceUnit[] = [
  {
    title: 'Research and Critical Thinking',
    overview:
      'Global Perspectives is assessed on how you think, not what you memorise. This unit covers what makes an issue global, how to research it properly, and how to analyse the perspectives different people hold.',
    objectives: [
      'Identify and justify a global issue.',
      'Select and use appropriate sources of information.',
      'Analyse arguments and identify the perspectives behind them.',
    ],
    examTip:
      'Write in the present and be specific. "Water scarcity affects agriculture in the Sahel, where rainfall has fallen" is examined; "water is a big problem" is not.',
    chapters: [
      {
        number: 1,
        title: 'What Makes a Global Issue',
        notes: [
          'A global issue affects several countries and requires cooperation beyond one government.',
          'Every issue has local, national and global dimensions that interact.',
          'Different stakeholders experience the same issue very differently.',
        ],
        facts: [
          { term: 'Global issue', definition: 'A problem affecting multiple countries that needs international cooperation' },
          { term: 'Interconnectedness', definition: 'The way events in one place affect people elsewhere' },
          { term: 'Stakeholder', definition: 'A person or group with an interest in an issue' },
          { term: 'Perspective', definition: 'A viewpoint shaped by someone\u2019s circumstances and values' },
          { term: 'Sustainable development', definition: 'Development meeting present needs without harming future generations' },
          { term: 'Inequality', definition: 'An uneven distribution of resources, opportunities or power' },
        ],
        mcqs: [
          {
            q: 'A global issue must:',
            options: ['Affect several countries and need cooperation', 'Exist in one country only', 'Be a personal problem', 'Be solved by one government'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The defining features are international impact and the need for cooperation.',
          },
          {
            q: 'A stakeholder is:',
            options: ['Someone with an interest in an issue', 'A type of source', 'A research method', 'A statistical measure'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Stakeholders are affected by, or have a stake in, the outcome of an issue.',
          },
          {
            q: 'Sustainable development balances present needs with:',
            options: ['The needs of future generations', 'Maximum short-term profit', 'Rapid resource use', 'National isolation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The Brundtland definition balances present needs against those of the future.',
          },
        ],
      },
      {
        number: 2,
        title: 'Research Skills and Sources',
        notes: [
          'Primary sources are collected first-hand; secondary sources are produced by others.',
          'Good research uses a range of source types and records where each fact came from.',
          'Quantitative data shows scale; qualitative data shows experience and reason.',
        ],
        facts: [
          { term: 'Primary source', definition: 'Data collected first-hand by the researcher' },
          { term: 'Secondary source', definition: 'Information produced by someone else, such as a report' },
          { term: 'Quantitative data', definition: 'Numerical data showing amounts and scale' },
          { term: 'Qualitative data', definition: 'Descriptive data capturing experience and opinion' },
          { term: 'Sampling', definition: 'Selecting a smaller group to represent a larger population' },
          { term: 'Reference', definition: 'A record of where information was obtained' },
        ],
        mcqs: [
          {
            q: 'A newspaper article written years after an event is:',
            options: ['A secondary source', 'A primary source', 'A statistical test', 'A sample'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'It interprets events rather than recording them first-hand.',
          },
          {
            q: 'Quantitative data is:',
            options: ['Numerical', 'Descriptive', 'Always biased', 'Always unreliable'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Quantitative data measures amounts, allowing comparison and graphing.',
          },
          {
            q: 'Why does sampling matter in research?',
            options: ['It determines how far findings represent the population', 'It removes the need for sources', 'It guarantees accuracy', 'It replaces analysis'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A poorly chosen sample makes generalisation unsafe.',
          },
        ],
      },
      {
        number: 3,
        title: 'Analysing Perspectives and Arguments',
        notes: [
          'An argument consists of a claim supported by evidence and reasoning.',
          'Identifying the assumption behind an argument exposes its weaknesses.',
          'A counter-argument must be described fairly before it is answered.',
        ],
        facts: [
          { term: 'Argument', definition: 'A claim supported by evidence and reasoning' },
          { term: 'Claim', definition: 'A statement asserted to be true' },
          { term: 'Evidence', definition: 'Information used to support a claim' },
          { term: 'Assumption', definition: 'A belief taken for granted in an argument' },
          { term: 'Counter-argument', definition: 'A reasoned objection to a claim' },
          { term: 'Fallacy', definition: 'A flaw in reasoning that weakens an argument' },
        ],
        mcqs: [
          {
            q: 'An assumption in an argument is:',
            options: ['A belief taken for granted without proof', 'A proven fact', 'The conclusion', 'A statistic'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Assumptions are unstated premises that must hold for the argument to work.',
          },
          {
            q: 'A fallacy is:',
            options: ['A flaw in reasoning', 'A reliable source', 'A type of graph', 'A research method'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Fallacies are errors in logic that make conclusions unreliable.',
          },
          {
            q: 'The evidence in an argument should be:',
            options: ['Relevant and reliable', 'Emotional only', 'Anonymous', 'As long as possible'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Evidence must actually support the claim, not merely appear alongside it.',
          },
        ],
      },
    ],
  },
  {
    title: 'The Written Paper',
    overview:
      'The written paper tests whether you can evaluate material and build a reasoned response under time pressure. This unit covers judging evidence, structuring an answer, and reaching a conclusion that is actually justified.',
    objectives: [
      'Evaluate the credibility and bias of sources.',
      'Structure a reasoned written response.',
      'Reach and justify a clear conclusion.',
    ],
    examTip:
      'Budget your time by mark value. A 10-mark evaluation needs a judgement, not just a list of strengths and weaknesses.',
    chapters: [
      {
        number: 4,
        title: 'Evaluating Evidence and Bias',
        notes: [
          'Credibility depends on the origin, purpose and audience of a source.',
          'Bias is not the same as falsehood: a biased source may still contain useful evidence.',
          'Correlation does not prove causation, even when the statistics look persuasive.',
        ],
        facts: [
          { term: 'Credibility', definition: 'How believable and trustworthy a source is' },
          { term: 'Provenance', definition: 'The origin and history of a source' },
          { term: 'Bias', definition: 'A one-sided perspective that favours a particular outcome' },
          { term: 'Misinformation', definition: 'False information spread without intent to deceive' },
          { term: 'Correlation', definition: 'A relationship between two variables that need not be causal' },
          { term: 'Selection bias', definition: 'Distortion caused by choosing unrepresentative cases' },
        ],
        mcqs: [
          {
            q: 'Provenance of a source refers to:',
            options: ['Its origin and history', 'Its length', 'Its language', 'Its headline'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Knowing who produced a source and when helps judge its reliability.',
          },
          {
            q: 'A correlation between two variables shows:',
            options: ['A relationship, not necessarily causation', 'That one causes the other', 'That both are false', 'That the data are biased'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A third factor may explain the relationship, so causation needs more evidence.',
          },
          {
            q: 'A biased source should be:',
            options: ['Used critically, with awareness of its purpose', 'Ignored completely', 'Accepted in full', 'Treated as neutral'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Bias affects interpretation, but the source can still provide useful evidence if read critically.',
          },
        ],
      },
      {
        number: 5,
        title: 'Structuring a Reasoned Response',
        notes: [
          'A thesis states your overall position and should be visible in the introduction.',
          'Each paragraph should make one point, support it with evidence and explain it.',
          'Signposting words guide the reader through your reasoning.',
        ],
        facts: [
          { term: 'Thesis', definition: 'The overall position argued in a piece of writing' },
          { term: 'Point\u2013evidence\u2013explanation', definition: 'A paragraph structure that states a point, supports it and explains it' },
          { term: 'Signposting', definition: 'Words that show how ideas connect, such as "however"' },
          { term: 'Synthesis', definition: 'Combining different points into a coherent whole' },
          { term: 'Cohesion', definition: 'The way sentences and paragraphs hold together' },
          { term: 'Discourse marker', definition: 'A linking word or phrase that guides the reader' },
        ],
        mcqs: [
          {
            q: 'A thesis statement gives:',
            options: ['The overall position you will argue', 'A list of sources', 'A conclusion only', 'A definition'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The thesis makes your position clear and governs the whole response.',
          },
          {
            q: 'Signposting words help a reader to:',
            options: ['Follow how ideas connect', 'Skip the evidence', 'Find the title', 'Count paragraphs'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'They signal contrast, addition or consequence, making the argument easier to follow.',
          },
          {
            q: 'Synthesis means:',
            options: ['Combining points into a coherent whole', 'Repeating the introduction', 'Listing statistics', 'Quoting at length'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Synthesis integrates ideas rather than simply stacking them.',
          },
        ],
      },
      {
        number: 6,
        title: 'Reaching a Justified Conclusion',
        notes: [
          'A judgement must state what you conclude and why, referring to evidence.',
          'Weighing evidence means comparing strength, not counting points.',
          'Acknowledging the limits of your conclusion makes it more credible, not weaker.',
        ],
        facts: [
          { term: 'Judgement', definition: 'A conclusion reached by weighing evidence' },
          { term: 'Weighing evidence', definition: 'Comparing the strength of competing evidence' },
          { term: 'Justification', definition: 'A reason showing why a conclusion is reasonable' },
          { term: 'Nuance', definition: 'Recognition that an issue has more than one valid side' },
          { term: 'Limitation', definition: 'A constraint that reduces how far a conclusion holds' },
          { term: 'Objectivity', definition: 'Judging without letting personal preference dominate' },
        ],
        mcqs: [
          {
            q: 'A justified conclusion must:',
            options: ['State the judgement and the evidence behind it', 'Repeat the question', 'List every source used', 'Avoid any judgement'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The conclusion needs a clear position supported by the evidence discussed.',
          },
          {
            q: 'Weighing evidence means:',
            options: ['Comparing the strength of different evidence', 'Counting how many sources exist', 'Ignoring weaker sources entirely', 'Choosing the longest source'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Quality and relevance matter more than the number of sources.',
          },
          {
            q: 'Acknowledging a limitation makes a conclusion:',
            options: ['More credible', 'Weaker', 'Irrelevant', 'Biased'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Recognising limits shows judgement and prevents overclaiming.',
          },
        ],
      },
    ],
  },
  {
    title: 'The Individual Report',
    overview:
      'The Individual Report is your extended piece of independent research. You choose an approved topic, frame a research question, examine local, national and global perspectives, and write it up with proper referencing.',
    objectives: [
      'Choose and frame a researchable global topic.',
      'Analyse local, national and global perspectives on it.',
      'Write and reference an extended report.',
    ],
    examTip:
      'Frame the question so it can be answered with evidence. "To what extent should the UK ban single-use plastics?" is researchable; "Is plastic bad?" is not.',
    chapters: [
      {
        number: 7,
        title: 'Choosing a Topic and Framing a Question',
        notes: [
          'The topic must come from the syllabus list of approved global topics.',
          'A good research question is focused, answerable and arguable.',
          'A hypothesis or key question gives the report a clear direction.',
        ],
        facts: [
          { term: 'Research question', definition: 'A focused question that directs a piece of research' },
          { term: 'Approved topic', definition: 'A topic from the syllabus list permitted for the report' },
          { term: 'Scope', definition: 'The boundaries of what a report will and will not cover' },
          { term: 'Hypothesis', definition: 'A testable statement that research will examine' },
          { term: 'Focus', definition: 'The specific aspect of a topic being investigated' },
          { term: 'Feasibility', definition: 'Whether research can realistically be completed with available time and sources' },
        ],
        mcqs: [
          {
            q: 'A strong research question is:',
            options: ['Focused, answerable and arguable', 'As broad as possible', 'Answerable with yes or no only', 'Based on opinion alone'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A focused and arguable question allows evidence-based analysis instead of description.',
          },
          {
            q: 'Scope in a report refers to:',
            options: ['What the report will and will not cover', 'The word count', 'The bibliography', 'The font size'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Defining scope prevents the report from drifting into unrelated material.',
          },
          {
            q: 'Feasibility asks whether the research:',
            options: ['Can realistically be completed', 'Is interesting', 'Is popular', 'Uses only books'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Time, access to sources and ethics determine whether a study can be done.',
          },
        ],
      },
      {
        number: 8,
        title: 'Local, National and Global Perspectives',
        notes: [
          'The report must analyse the issue at local, national and global scales.',
          'Each scale may reveal different causes, stakeholders and solutions.',
          'Comparing the scales produces the analysis that carries the highest marks.',
        ],
        facts: [
          { term: 'Local perspective', definition: 'How an issue is experienced in a specific community' },
          { term: 'National perspective', definition: 'How a country\u2019s government or public responds to an issue' },
          { term: 'Global perspective', definition: 'How an issue affects and is addressed across countries' },
          { term: 'Case study', definition: 'A specific example examined in depth to illustrate a wider issue' },
          { term: 'Scale', definition: 'The level at which an issue is examined, from local to global' },
          { term: 'Comparative analysis', definition: 'Examining similarities and differences between cases' },
        ],
        mcqs: [
          {
            q: 'A local perspective focuses on:',
            options: ['How an issue is experienced in a specific community', 'International treaties', 'Global statistics only', 'National law only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The local scale shows the lived effect of a global issue in one place.',
          },
          {
            q: 'Comparative analysis involves:',
            options: ['Examining similarities and differences between cases', 'Describing one case only', 'Listing sources', 'Repeating statistics'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Comparison generates analysis rather than description.',
          },
          {
            q: 'Why does the report require all three scales?',
            options: ['Each scale reveals different causes and responses', 'To increase the word count', 'Because local is most important', 'Because global data is unreliable'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Moving between scales shows how causes and solutions differ by context.',
          },
        ],
      },
      {
        number: 9,
        title: 'Writing and Referencing the Report',
        notes: [
          'A report needs a clear structure: introduction, analysis, conclusion, references.',
          'Every factual claim should be referenced to a source.',
          'Plagiarism, including unattributed paraphrase, is penalised heavily.',
        ],
        facts: [
          { term: 'Bibliography', definition: 'A list of all sources used in a report' },
          { term: 'Citation', definition: 'A reference within the text showing where information came from' },
          { term: 'Plagiarism', definition: 'Presenting someone else\u2019s work or ideas as your own' },
          { term: 'Paraphrase', definition: 'Restating a source\u2019s meaning in your own words, still referenced' },
          { term: 'Appendix', definition: 'Additional material placed after the main report' },
          { term: 'Academic integrity', definition: 'Honesty in producing and crediting your own work' },
        ],
        mcqs: [
          {
            q: 'Paraphrasing a source without referencing it is:',
            options: ['Plagiarism', 'Good practice', 'A citation', 'A bibliography'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Unattributed paraphrase still presents another person\u2019s ideas as your own.',
          },
          {
            q: 'A bibliography lists:',
            options: ['All sources used', 'Only the sources quoted directly', 'The research questions', 'The word count'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'It records every source consulted and cited in the report.',
          },
          {
            q: 'Academic integrity means:',
            options: ['Crediting sources honestly and doing your own work', 'Using only primary data', 'Avoiding all sources', 'Writing without a conclusion'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Integrity covers honesty in research, writing and referencing.',
          },
        ],
      },
    ],
  },
  {
    title: 'The Team Project and Global Topics',
    overview:
      'The Team Project assesses collaboration and action on a real issue, while the written paper draws on the syllabus global topics. This unit covers teamwork, sustainability, and the poverty and human rights themes that appear most often.',
    objectives: [
      'Plan and evaluate a collaborative team project.',
      'Analyse sustainability and environmental issues.',
      'Discuss poverty, inequality and human rights from multiple perspectives.',
    ],
    examTip:
      'For the team project, evidence the process as well as the outcome. Minutes of meetings and records of individual contributions earn marks.',
    chapters: [
      {
        number: 10,
        title: 'The Team Project and Collaboration',
        notes: [
          'The team project requires a clear shared aim and defined individual roles.',
          'Effective collaboration needs planning, communication and evidence of contribution.',
          'Evaluation must consider what the team achieved and how it worked together.',
        ],
        facts: [
          { term: 'Collaboration', definition: 'Working jointly towards a shared outcome' },
          { term: 'Team charter', definition: 'An agreed statement of a team\u2019s aim and roles' },
          { term: 'Action plan', definition: 'A schedule of tasks, responsibilities and deadlines' },
          { term: 'Individual contribution', definition: 'The specific work one member is responsible for' },
          { term: 'Stakeholder engagement', definition: 'Involving affected people in a project' },
          { term: 'Project evaluation', definition: 'Judging what a project achieved and how it was run' },
        ],
        mcqs: [
          {
            q: 'An action plan should set out:',
            options: ['Tasks, responsibilities and deadlines', 'Only the final outcome', 'The team\u2019s favourite ideas', 'A list of sources'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Planning tasks with owners and dates makes the project manageable.',
          },
          {
            q: 'Individual contribution in a team project must be:',
            options: ['Evidenced and identifiable', 'Hidden from the assessor', 'Identical for all members', 'Optional'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Assessment requires evidence of what each member actually did.',
          },
          {
            q: 'Project evaluation should consider:',
            options: ['Both the outcome and how the team worked', 'Only the outcome', 'Only the budget', 'Only the presentation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Process and product are both part of collaborative assessment.',
          },
        ],
      },
      {
        number: 11,
        title: 'Sustainability, Environment and Resources',
        notes: [
          'Biodiversity loss, climate change and water scarcity are interconnected global topics.',
          'Individuals, governments and businesses have different capacity to act.',
          'Solutions are usually contested because costs and benefits fall unevenly.',
        ],
        facts: [
          { term: 'Biodiversity', definition: 'The variety of living species in an ecosystem' },
          { term: 'Ecosystem loss', definition: 'The decline of a habitat\u2019s ability to support life' },
          { term: 'Renewable energy', definition: 'Energy from sources that are naturally replenished' },
          { term: 'Carbon footprint', definition: 'The total greenhouse gases produced by an activity' },
          { term: 'Water scarcity', definition: 'A shortage of fresh water for basic needs and agriculture' },
          { term: 'Conservation', definition: 'Protecting and managing natural environments' },
        ],
        mcqs: [
          {
            q: 'Biodiversity refers to:',
            options: ['The variety of living species', 'The number of people', 'The amount of rainfall', 'The size of a country'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Biodiversity measures variety at genetic, species and ecosystem level.',
          },
          {
            q: 'Renewable energy comes from:',
            options: ['Naturally replenished sources', 'Fossil fuel reserves', 'Imported oil only', 'Nuclear waste'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Solar, wind and hydro sources are naturally replaced.',
          },
          {
            q: 'Why are environmental solutions contested?',
            options: ['Costs and benefits fall unevenly on different groups', 'Everyone always agrees', 'The science is always wrong', 'They need no cooperation'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Groups bear different costs, so solutions create genuine disagreement.',
          },
        ],
      },
      {
        number: 12,
        title: 'Poverty, Inequality and Human Rights',
        notes: [
          'Poverty and inequality limit access to education, health and justice.',
          'Human rights instruments set standards, but enforcement depends on states.',
          'Migration and conflict often follow from poverty and rights violations.',
        ],
        facts: [
          { term: 'Absolute poverty', definition: 'A lack of the basic necessities for survival' },
          { term: 'Human rights', definition: 'Basic entitlements held by all people' },
          { term: 'Universal Declaration of Human Rights', definition: 'The 1948 statement of rights adopted by the United Nations' },
          { term: 'Inequality', definition: 'An uneven distribution of resources, opportunities or power' },
          { term: 'Refugee', definition: 'A person forced to flee their country to escape danger' },
          { term: 'Aid', definition: 'Assistance given to another country to support development' },
        ],
        mcqs: [
          {
            q: 'The Universal Declaration of Human Rights was adopted in:',
            options: ['1948', '1919', '1965', '1989'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The United Nations adopted the UDHR in 1948 after the Second World War.',
          },
          {
            q: 'A refugee is someone who:',
            options: ['Is forced to flee to escape danger', 'Moves abroad for study', 'Works overseas temporarily', 'Travels for tourism'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Refugees are forced migrants fleeing conflict or persecution.',
          },
          {
            q: 'Enforcement of human rights depends mainly on:',
            options: ['States agreeing to act', 'The weather', 'Individual opinion', 'Sporting bodies'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'International instruments rely on states to enforce and respect them.',
          },
        ],
      },
    ],
  },
];