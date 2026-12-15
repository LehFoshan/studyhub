import type { ScienceUnit } from './science/types';

// Sociology — follows the Cambridge A Level 9699 structure: Paper 1 socialisation,
// identity and methods of research; Paper 2 the family; Paper 3 education;
// Paper 4 globalisation, media and religion. Four units, twelve chapters.
export const sociologyUnits: ScienceUnit[] = [
  {
    title: 'Socialisation, Identity and Research Methods',
    overview:
      'Sociology begins with a question: how does society get inside us? This unit covers how identity is learned, how society secures conformity, and how sociologists gather evidence that can be trusted.',
    objectives: [
      'Explain primary and secondary socialisation and the formation of identity.',
      'Distinguish formal and informal social control.',
      'Evaluate sociological research methods.',
    ],
    examTip:
      'Name sociologists and their concepts together. "Becker showed labelling creates a self-fulfilling prophecy" earns more than either the name or the concept alone.',
    chapters: [
      {
        number: 1,
        title: 'Socialisation and the Creation of Identity',
        notes: [
          'Primary socialisation happens in the family during early childhood.',
          'Secondary socialisation continues through school, peers, media and religion.',
          'Identity is formed through the interaction of socialisation and individual agency.',
        ],
        facts: [
          { term: 'Socialisation', definition: 'The lifelong process of learning the norms and values of society' },
          { term: 'Primary socialisation', definition: 'Early learning of basic norms and values within the family' },
          { term: 'Secondary socialisation', definition: 'Later socialisation through school, peers, media and religion' },
          { term: 'Agent of socialisation', definition: 'A group or institution that transmits norms and values' },
          { term: 'Resocialisation', definition: 'Learning new norms when entering a different social setting' },
          { term: 'Identity', definition: 'A person\u2019s sense of self, shaped by social interaction' },
        ],
        mcqs: [
          {
            q: 'The family is the main agent of:',
            options: ['Primary socialisation', 'Secondary socialisation', 'Formal social control', 'Social mobility'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Early childhood learning of basic norms occurs mainly within the family.',
          },
          {
            q: 'Resocialisation occurs when a person:',
            options: ['Learns new norms on entering a new setting', 'Rejects all social norms', 'Is born into a family', 'Moves between social classes only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Resocialisation involves adapting to new norms, for example on starting a new job or entering prison.',
          },
          {
            q: 'Agents of socialisation include:',
            options: ['Family, peers, schools and media', 'Only the family', 'Only schools', 'Only the government'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Socialisation operates through several institutions working in different stages of life.',
          },
        ],
      },
      {
        number: 2,
        title: 'Social Control, Conformity and Resistance',
        notes: [
          'Formal social control is enforced by institutions such as the police and courts through written rules.',
          'Informal social control works through family, peers and community reactions.',
          'Deviance is behaviour that breaks social norms, and what counts as deviant varies between societies.',
        ],
        facts: [
          { term: 'Social control', definition: 'The processes by which society persuades or forces people to conform' },
          { term: 'Formal social control', definition: 'Control enforced by official bodies through laws and codified sanctions' },
          { term: 'Informal social control', definition: 'Control through the reactions of family, peers and community' },
          { term: 'Sanction', definition: 'A reward or punishment used to encourage conformity' },
          { term: 'Deviance', definition: 'Behaviour that breaks social norms' },
          { term: 'Anomie', definition: 'A state of normlessness where social guidance is unclear' },
        ],
        mcqs: [
          {
            q: 'A prison sentence is an example of:',
            options: ['Formal social control', 'Informal social control', 'Primary socialisation', 'Social mobility'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Courts and prisons are official agencies applying codified sanctions.',
          },
          {
            q: 'Anomie refers to:',
            options: ['A state of normlessness', 'Strong social cohesion', 'Upward mobility', 'Cultural diversity'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Durkheim used anomie to describe normlessness that weakens social regulation.',
          },
          {
            q: 'Disapproving looks from a family member are:',
            options: ['Informal social control', 'Formal social control', 'A legal sanction', 'Resocialisation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Informal control works through everyday social reactions rather than official sanctions.',
          },
        ],
      },
      {
        number: 3,
        title: 'Methods of Research',
        notes: [
          'Primary data is collected first-hand; secondary data already exists.',
          'Quantitative data supports comparison and generalisation; qualitative data captures meaning.',
          'Validity, reliability and representativeness are the criteria for judging research.',
        ],
        facts: [
          { term: 'Primary data', definition: 'Data collected first-hand by the researcher' },
          { term: 'Secondary data', definition: 'Data that already exists and is reused by the researcher' },
          { term: 'Validity', definition: 'How accurately a method measures what it claims to measure' },
          { term: 'Reliability', definition: 'The likelihood that repeating the study produces similar results' },
          { term: 'Representativeness', definition: 'How far a sample reflects the wider population' },
          { term: 'Triangulation', definition: 'Using more than one method to check findings' },
        ],
        mcqs: [
          {
            q: 'Triangulation means:',
            options: ['Using more than one method to check findings', 'Using one large sample', 'Ignoring contradictory data', 'Analysing statistics only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Combining methods allows their weaknesses to offset each other.',
          },
          {
            q: 'Reliability refers to:',
            options: ['Consistency on repetition', 'Accuracy of measurement', 'Sample size', 'Ethical approval'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A reliable method gives similar results if the study is repeated.',
          },
          {
            q: 'Qualitative data is strongest for:',
            options: ['Understanding meaning and experience', 'Statistical generalisation', 'Large-scale comparison', 'Predicting numbers'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Qualitative methods capture depth and meaning, not statistical patterns.',
          },
        ],
      },
    ],
  },
  {
    title: 'The Family',
    overview:
      'The family is the institution every other one depends on. Here you examine competing theories of its functions, the diversity of family forms today, and how gender and age shape roles inside the household.',
    objectives: [
      'Compare functionalist, Marxist and feminist views of the family.',
      'Describe patterns of family diversity.',
      'Explain gender and age inequalities within families.',
    ],
    examTip:
      'For "assess" questions, present the strongest version of each perspective before you criticise it. Caricaturing functionalism weakens your evaluation.',
    chapters: [
      {
        number: 4,
        title: 'Theories of the Family and Social Change',
        notes: [
          'Functionalists see the family as performing essential functions for society.',
          'Marxists argue the family reproduces inequality and serves capitalism.',
          'Feminists focus on patriarchy and the unequal domestic division of labour.',
        ],
        facts: [
          { term: 'Functionalism', definition: 'The perspective that society is made of interdependent parts that maintain order' },
          { term: 'Nuclear family', definition: 'Two parents and their dependent children living together' },
          { term: 'Extended family', definition: 'Relatives beyond the nuclear unit living together or in close contact' },
          { term: 'Patriarchy', definition: 'A system in which men hold dominant power in society and the family' },
          { term: 'Domestic division of labour', definition: 'The way household tasks are shared between partners' },
          { term: 'Symmetrical family', definition: 'A family in which partners\u2019 roles become more equal, described by Young and Willmott' },
        ],
        mcqs: [
          {
            q: 'Functionalists argue the family mainly provides:',
            options: ['Socialisation and emotional support', 'Economic exploitation', 'Political revolution', 'Social conflict'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Functionalism stresses the family\u2019s role in stabilising adults and socialising children.',
          },
          {
            q: 'The symmetrical family was described by:',
            options: ['Young and Willmott', 'Marx and Engels', 'Durkheim', 'Becker'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Young and Willmott argued roles in the home were becoming more shared.',
          },
          {
            q: 'Patriarchy refers to:',
            options: ['Male dominance in society and the family', 'Equal sharing of domestic work', 'The decline of marriage', 'Government control of families'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Feminists use patriarchy to describe systematic male power.',
          },
        ],
      },
      {
        number: 5,
        title: 'Family Diversity',
        notes: [
          'The Rapoports identified five types of family diversity: organisational, cultural, class, life course and cohort.',
          'Lone-parent, reconstituted, cohabiting and same-sex families are increasingly common.',
          'The beanpole family is long and thin, with more generations but fewer members in each.',
        ],
        facts: [
          { term: 'Family diversity', definition: 'The range of family forms and arrangements in society' },
          { term: 'Lone-parent family', definition: 'One parent living with dependent children' },
          { term: 'Reconstituted family', definition: 'A step-family formed after divorce or separation' },
          { term: 'Cohabitation', definition: 'Living together as a couple without being married' },
          { term: 'Beanpole family', definition: 'A family with several generations but few members in each' },
          { term: 'Rapoport\u2019s five types', definition: 'Organisational, cultural, class, life course and cohort diversity' },
        ],
        mcqs: [
          {
            q: 'A beanpole family is characterised by:',
            options: ['Many generations with few members in each', 'Large numbers of children', 'Only two generations', 'Extended kin networks only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Longer lifespans and smaller families produce a long, thin family structure.',
          },
          {
            q: 'A reconstituted family is formed by:',
            options: ['Adults forming a new household with children from previous relationships', 'Two parents and their biological children only', 'Living alone', 'Adopting a child abroad'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Step-families bring together children from earlier relationships.',
          },
          {
            q: 'How many types of family diversity did the Rapoports identify?',
            options: ['Five', 'Three', 'Seven', 'Two'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'They identified organisational, cultural, class, life course and cohort diversity.',
          },
        ],
      },
      {
        number: 6,
        title: 'Gender, Age and Family Roles',
        notes: [
          'Feminist research identifies a dual burden of paid work and domestic labour.',
          'The triple shift adds emotional work to housework and paid work.',
          'Age patriarchy describes adult control over children\u2019s time, space and bodies.',
        ],
        facts: [
          { term: 'Dual burden', definition: 'The combination of paid work and unpaid domestic labour' },
          { term: 'Triple shift', definition: 'Paid work, domestic work and emotional work combined' },
          { term: 'Age patriarchy', definition: 'Adult control over children in family life' },
          { term: 'Cereal packet family', definition: 'The idealised nuclear family image used in advertising' },
          { term: 'Child-centredness', definition: 'Organising family life around the needs of children' },
          { term: 'Domestic abuse', definition: 'Physical, emotional or financial harm within a family relationship' },
        ],
        mcqs: [
          {
            q: 'The triple shift combines paid work, housework and:',
            options: ['Emotional work', 'Voluntary work', 'Education', 'Migration'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Duncombe and Marsden added emotional labour to the double burden.',
          },
          {
            q: 'The "cereal packet family" is:',
            options: ['An idealised image of the nuclear family', 'A family that eats together', 'A large extended family', 'A family in poverty'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The image was used in advertising and reflects a narrow, traditional ideal.',
          },
          {
            q: 'Age patriarchy refers to:',
            options: ['Adult control over children', 'Elderly people holding power', 'Equal treatment of generations', 'The decline of childhood'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The concept describes how adults restrict children\u2019s independence and autonomy.',
          },
        ],
      },
    ],
  },
  {
    title: 'Education',
    overview:
      'Schools transmit knowledge, but they also sort people. This unit examines what education does for society, why attainment varies so sharply by class, gender and ethnicity, and whether policy has made a difference.',
    objectives: [
      'Compare perspectives on the role of education.',
      'Explain material and cultural explanations of achievement.',
      'Evaluate education policy and social mobility.',
    ],
    examTip:
      'Use the item if one is provided. Referring to the material in the source prevents the generic answer examiners penalise most often.',
    chapters: [
      {
        number: 7,
        title: 'The Role of Education in Society',
        notes: [
          'Functionalists argue education creates social solidarity and transmits universal values.',
          'Marxists argue schooling reproduces class inequality through the hidden curriculum and the correspondence principle.',
          'Bourdieu argues schools reward the cultural capital of the dominant class.',
        ],
        facts: [
          { term: 'Hidden curriculum', definition: 'The informal norms and values learned at school' },
          { term: 'Meritocracy', definition: 'A system in which rewards are based on ability and effort' },
          { term: 'Universalistic standards', definition: 'Rules applied equally to everyone, as in schools' },
          { term: 'Particularistic standards', definition: 'Rules applied according to personal relationships, as in families' },
          { term: 'Correspondence principle', definition: 'The idea that school structures mirror workplace hierarchies' },
          { term: 'Cultural capital', definition: 'Knowledge, tastes and skills valued by the dominant culture' },
        ],
        mcqs: [
          {
            q: 'The hidden curriculum refers to:',
            options: ['Informal norms and values learned at school', 'The official syllabus', 'Examination boards', 'Homework policy'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'It covers what pupils learn from the routines and structures of schooling rather than the formal subjects.',
          },
          {
            q: 'The correspondence principle was developed by:',
            options: ['Bowles and Gintis', 'Durkheim', 'Becker', 'Bourdieu'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Bowles and Gintis argued school mirrors the hierarchy and discipline of work.',
          },
          {
            q: 'Cultural capital refers to:',
            options: ['Knowledge and tastes valued by the dominant culture', 'Money saved for university', 'Exam grades only', 'School buildings'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Bourdieu argued that schools reward middle-class cultural resources.',
          },
        ],
      },
      {
        number: 8,
        title: 'Educational Achievement and Inequality',
        notes: [
          'Material deprivation restricts housing, diet, resources and study space.',
          'Cultural deprivation theories point to language and parental attitudes, but risk blaming the victim.',
          'Labelling and the self-fulfilling prophecy show how teacher expectations shape attainment.',
        ],
        facts: [
          { term: 'Material deprivation', definition: 'Lack of money and resources that harms educational achievement' },
          { term: 'Cultural deprivation', definition: 'A claimed lack of the values and language schools reward' },
          { term: 'Labelling', definition: 'Attaching a definition to a pupil that shapes how they are treated' },
          { term: 'Self-fulfilling prophecy', definition: 'Behaving in line with a label until it becomes true' },
          { term: 'Setting and streaming', definition: 'Grouping pupils by perceived ability' },
          { term: 'Anti-school subculture', definition: 'A group whose values oppose academic work' },
        ],
        mcqs: [
          {
            q: 'The self-fulfilling prophecy occurs when a pupil:',
            options: ['Behaves in line with a label until it becomes true', 'Ignores all labels', 'Changes schools', 'Repeats a year'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Expectations shape treatment, which shapes behaviour, which confirms the original label.',
          },
          {
            q: 'Material deprivation focuses on:',
            options: ['Lack of money and resources', 'Language codes only', 'Teacher expectations', 'School ethos'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'It explains underachievement through poverty, housing and lack of study resources.',
          },
          {
            q: 'An anti-school subculture is a group that:',
            options: ['Rejects academic values and status', 'Studies harder than others', 'Supports school rules', 'Focuses on sport only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Such subcultures gain status by rejecting the school\u2019s academic values.',
          },
        ],
      },
      {
        number: 9,
        title: 'Education Policy and Social Mobility',
        notes: [
          'The tripartite system divided pupils by an eleven-plus examination.',
          'Comprehensive schooling aimed to remove selection, while marketisation introduced competition between schools.',
          'Social mobility measures movement between classes, and policy aims to weaken the link between birth and destination.',
        ],
        facts: [
          { term: 'Tripartite system', definition: 'The division of secondary schooling into grammar, technical and secondary modern schools' },
          { term: 'Comprehensive school', definition: 'A non-selective secondary school for all abilities in an area' },
          { term: 'Marketisation', definition: 'Introducing competition between schools, as if in a market' },
          { term: 'League table', definition: 'A published ranking of schools by results' },
          { term: 'Social mobility', definition: 'Movement between social classes' },
          { term: 'Compensatory education', definition: 'Extra support aimed at pupils from disadvantaged backgrounds' },
        ],
        mcqs: [
          {
            q: 'Marketisation in education introduced:',
            options: ['Competition between schools', 'Abolition of exams', 'Free university tuition', 'End of league tables'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Schools competed for pupils, with funding linked to numbers admitted.',
          },
          {
            q: 'Social mobility means:',
            options: ['Movement between social classes', 'Moving house', 'Changing schools', 'Migration between countries'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Mobility describes movement up or down the class structure.',
          },
          {
            q: 'The tripartite system selected pupils using:',
            options: ['The eleven-plus examination', 'Teacher interviews only', 'A lottery', 'Parental income'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The eleven-plus determined which type of secondary school a pupil attended.',
          },
        ],
      },
    ],
  },
  {
    title: 'Globalisation and Development',
    overview:
      'No society can be understood in isolation. This unit covers how global economic and cultural links reshape development, why poverty and migration persist, and how media and religion carry global culture.',
    objectives: [
      'Explain competing theories of global development.',
      'Analyse poverty, inequality and migration in a global context.',
      'Evaluate the globalisation of culture through media and religion.',
    ],
    examTip:
      'Use named examples from different countries. A theory illustrated with a specific nation is worth more than three theories without evidence.',
    chapters: [
      {
        number: 10,
        title: 'Globalisation and Global Development',
        notes: [
          'Globalisation is the intensification of worldwide social, economic and cultural connections.',
          'Transnational corporations spread production and shape labour markets across countries.',
          'Modernisation and dependency theory offer opposing accounts of why some countries remain poor.',
        ],
        facts: [
          { term: 'Globalisation', definition: 'The growing interconnection of economies, societies and cultures worldwide' },
          { term: 'Transnational corporation', definition: 'A company operating production or sales in several countries' },
          { term: 'Modernisation theory', definition: 'The theory that development follows industrialisation and value change' },
          { term: 'Dependency theory', definition: 'The theory that poor countries are exploited by rich ones' },
          { term: 'Neoliberalism', definition: 'The view that free markets and reduced state intervention produce growth' },
          { term: 'Global city', definition: 'A city that is a major hub for global finance and services' },
        ],
        mcqs: [
          {
            q: 'Dependency theory argues that poorer countries are:',
            options: ['Exploited by richer countries', 'Developing rapidly', 'Unaffected by trade', 'Always industrial'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Dependency theorists claim core economies extract surplus from the periphery.',
          },
          {
            q: 'A transnational corporation is one that:',
            options: ['Operates in several countries', 'Trades only locally', 'Is state-owned', 'Has no employees'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'TNCs organise production and sales across national borders.',
          },
          {
            q: 'Neoliberalism recommends:',
            options: ['Free markets and less state intervention', 'State ownership of industry', 'Trade barriers', 'Central planning'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Neoliberal policy favours deregulation, privatisation and open markets.',
          },
        ],
      },
      {
        number: 11,
        title: 'Poverty, Inequality and Migration',
        notes: [
          'Absolute poverty is a lack of basic necessities; relative poverty is measured against the rest of society.',
          'Social exclusion describes being shut out of normal participation in society.',
          'Migration produces diasporas and remittances that reshape both sending and receiving countries.',
        ],
        facts: [
          { term: 'Absolute poverty', definition: 'A lack of the basic necessities for survival' },
          { term: 'Relative poverty', definition: 'Falling below the living standards of the surrounding society' },
          { term: 'Social exclusion', definition: 'Being shut out of normal social and economic participation' },
          { term: 'Migration', definition: 'Movement of people to live in a new place or country' },
          { term: 'Diaspora', definition: 'A community dispersed from its original homeland' },
          { term: 'Remittances', definition: 'Money sent home by migrants to their families' },
        ],
        mcqs: [
          {
            q: 'Relative poverty is measured against:',
            options: ['The living standards of the surrounding society', 'Only food intake', 'Universal absolute minimums', 'National GDP alone'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Relative poverty depends on comparison with others in the same society.',
          },
          {
            q: 'Remittances are:',
            options: ['Money sent home by migrants', 'Government aid', 'Trade tariffs', 'Tax refunds'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Remittances are transfers from migrant workers to families in their home country.',
          },
          {
            q: 'A diaspora is:',
            options: ['A community dispersed from its homeland', 'A type of government', 'A trade agreement', 'A form of poverty'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Diasporas maintain ties to a homeland while living elsewhere.',
          },
        ],
      },
      {
        number: 12,
        title: 'Media, Religion and Global Culture',
        notes: [
          'Global media spread images and values, raising questions about cultural imperialism.',
          'Glocalisation describes global products adapted to local cultures.',
          'Secularisation and religious fundamentalism are competing responses to global modernity.',
        ],
        facts: [
          { term: 'Global culture', definition: 'Shared cultural products and values spread across the world' },
          { term: 'Cultural imperialism', definition: 'The domination of one culture\u2019s values over others' },
          { term: 'Glocalisation', definition: 'Adapting global products to local markets and tastes' },
          { term: 'Media convergence', definition: 'The combining of media forms through digital technology' },
          { term: 'Secularisation', definition: 'The decline of religious influence in society' },
          { term: 'Fundamentalism', definition: 'A strict return to core religious beliefs in reaction to change' },
        ],
        mcqs: [
          {
            q: 'Glocalisation means:',
            options: ['Adapting global products to local tastes', 'Banning foreign media', 'Only local product sales', 'Religious revival'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Global brands adapt to local culture rather than imposing one uniform product.',
          },
          {
            q: 'Media convergence refers to:',
            options: ['The combining of media forms through digital technology', 'The end of broadcasting', 'Government control of media', 'A decline in internet use'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'One device now delivers text, audio and video, merging formerly separate media.',
          },
          {
            q: 'Secularisation describes:',
            options: ['The declining influence of religion in society', 'The growth of fundamentalism', 'Religious control of schools', 'The spread of global culture only'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Secularisation involves religion losing its social and political authority.',
          },
        ],
      },
    ],
  },
];