// Cambridge IGCSE Business Studies (0450) — complete syllabus map.
// Six units, thirty-one chapters. Each chapter carries condensed revision notes
// and knowledge-check questions. Unit titles are used as the "topic" for the
// learning hub, and each chapter becomes a subtopic so quizzes stay focused.

export type BusinessMcq = {
  topic: string;
  q: string;
  options: string[];
  answer: number;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
};

type ChapterSeed = {
  number: number;
  title: string;
  notes: string[];
  mcqs: {
    q: string;
    options: string[];
    answer: number;
    difficulty: 'easy' | 'medium' | 'hard';
    explanation: string;
  }[];
};

type UnitSeed = {
  unit: number;
  title: string;
  overview: string;
  chapters: ChapterSeed[];
};

export const businessUnits: UnitSeed[] = [
  {
    unit: 1,
    title: 'Unit 1 · Understanding Business Activity',
    overview:
      'How businesses combine scarce resources to create goods and services, the sectors they operate in, how they grow, the structures they choose and whose interests they serve.',
    chapters: [
      {
        number: 1,
        title: 'Business Activity',
        notes: [
          'Scarcity exists because unlimited wants exceed limited resources — land, labour, capital and enterprise.',
          'Opportunity cost is the next best alternative forgone when a choice is made.',
          'Added value = selling price minus the cost of bought-in materials and components.',
          'Businesses add value through branding, convenience, quality and design, and gain efficiency through specialisation.',
        ],
        mcqs: [
          {
            q: 'What is the basic economic problem faced by all businesses?',
            options: [
              'Too many customers and not enough products',
              'Unlimited wants but limited resources',
              'Governments setting prices',
              'Having too much capital',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Scarcity means wants are unlimited while the factors of production are limited, so choices must be made.',
          },
          {
            q: 'A bakery sells a cake for $20. Ingredients cost $6 and packaging costs $2. What is the added value?',
            options: ['$20', '$14', '$12', '$8'],
            answer: 2,
            difficulty: 'medium',
            explanation:
              'Added value = selling price minus cost of bought-in materials = 20 − (6 + 2) = $12.',
          },
        ],
      },
      {
        number: 2,
        title: 'Classification of Businesses',
        notes: [
          'Primary sector extracts raw materials; secondary manufactures goods; tertiary provides services.',
          'Developing economies often industrialise, moving from primary to secondary activity.',
          'Developed economies experience de-industrialisation, with growth in the tertiary sector.',
          'A mixed economy combines a profit-driven private sector with a government-owned public sector.',
        ],
        mcqs: [
          {
            q: 'Which of these businesses operates in the tertiary sector?',
            options: ['A coal mine', 'A car factory', 'A high-street bank', 'A fishing fleet'],
            answer: 2,
            difficulty: 'easy',
            explanation:
              'Banks provide a service rather than extracting or manufacturing a physical product.',
          },
          {
            q: 'De-industrialisation means:',
            options: [
              'The decline of manufacturing and growth of services',
              'The growth of factory production',
              'A ban on imported goods',
              'Government ownership of factories',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Developed economies typically lose manufacturing jobs to other countries while their tertiary sector expands.',
          },
        ],
      },
      {
        number: 3,
        title: 'Enterprise, Business Growth and Size',
        notes: [
          'An entrepreneur organises the factors of production and takes the financial risk.',
          'A business plan helps to raise finance and reduces the risk of failure.',
          'Size is measured by workforce, output, capital employed or market share — not by profit.',
          'Growth can be internal (organic) or external through horizontal, vertical or conglomerate integration.',
          'Growth brings risks: stretched communication, cash-flow pressure and diseconomies of scale.',
        ],
        mcqs: [
          {
            q: 'Which of these is NOT normally used to measure the size of a business?',
            options: ['Number of employees', 'Value of output', 'Market share', 'Level of profit'],
            answer: 3,
            difficulty: 'medium',
            explanation:
              'Profit varies year to year and a small firm can be very profitable, so it is a poor measure of size.',
          },
          {
            q: 'A bakery buys the flour mill that supplies it. This is:',
            options: [
              'A horizontal merger',
              'Backward vertical integration',
              'A conglomerate merger',
              'Forward vertical integration',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Moving towards the supplier of raw materials is backward (upstream) vertical integration.',
          },
        ],
      },
      {
        number: 4,
        title: 'Types of Business Organisation',
        notes: [
          'Sole traders and partnerships have unlimited liability — owners risk personal assets for business debts.',
          'Private (Ltd) and public (plc) limited companies are incorporated and give owners limited liability.',
          'A plc can sell shares on the stock exchange but faces divorce of ownership and control.',
          'Other forms include franchises, joint ventures and public corporations.',
        ],
        mcqs: [
          {
            q: 'Unlimited liability means the owner:',
            options: [
              'Can only lose the money invested in the business',
              'Is personally responsible for all business debts',
              'Cannot be sued',
              'Must sell shares to the public',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'With unlimited liability, personal assets such as the owner\u2019s house can be used to repay business debts.',
          },
          {
            q: 'Which feature is unique to a public limited company (plc)?',
            options: [
              'Limited liability for shareholders',
              'Shares can be advertised and sold on the stock exchange',
              'It must have at least two owners',
              'It pays corporation tax',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Only a plc may offer its shares to the general public through a stock exchange.',
          },
        ],
      },
      {
        number: 5,
        title: 'Business Objectives and Stakeholder Objectives',
        notes: [
          'Common objectives: survival, profit, growth, market share and corporate social responsibility (CSR).',
          'Social enterprises pursue social and environmental aims alongside financial ones.',
          'Stakeholders include owners, workers, managers, customers, suppliers, government and the local community.',
          'Stakeholder objectives often conflict, e.g. higher wages for workers versus higher dividends for owners.',
        ],
        mcqs: [
          {
            q: 'Corporate social responsibility (CSR) means a business:',
            options: [
              'Maximises profit for shareholders',
              'Acts ethically towards society and the environment',
              'Avoids paying tax',
              'Only employs local workers',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'CSR is about accepting a duty beyond profit — reducing pollution, treating workers fairly and supporting communities.',
          },
          {
            q: 'Which is a likely conflict between stakeholders?',
            options: [
              'Customers want low prices; owners want high profits',
              'Workers want safe conditions; managers want safe conditions',
              'Suppliers want payment; owners want to pay suppliers',
              'Government wants tax; owners want to pay tax',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Low prices for customers reduce revenue, which conflicts with owners\u2019 aim of higher profit.',
          },
        ],
      },
    ],
  },
  {
    unit: 2,
    title: 'Unit 2 · People in Business',
    overview:
      'Why motivation matters, how organisations are structured and led, how staff are recruited and trained, and how communication succeeds or fails.',
    chapters: [
      {
        number: 6,
        title: 'Motivating Employees',
        notes: [
          'Motivated staff raise productivity and lower labour turnover and absenteeism.',
          'Taylor: scientific management — pay closely linked to output.',
          'Maslow: a hierarchy of needs, from physiological needs up to self-actualisation.',
          'Herzberg: hygiene factors prevent dissatisfaction, motivators create real effort.',
          'Financial rewards include wages, salary, bonus, commission and profit sharing; non-financial include job rotation, enlargement, enrichment and teamwork.',
        ],
        mcqs: [
          {
            q: 'According to Herzberg, which of these is a hygiene factor?',
            options: ['Recognition', 'Responsibility', 'Working conditions', 'Achievement'],
            answer: 2,
            difficulty: 'medium',
            explanation:
              'Hygiene factors such as pay and conditions do not motivate on their own, but poor ones cause dissatisfaction.',
          },
          {
            q: 'In Maslow\u2019s hierarchy, the highest level of need is:',
            options: ['Safety', 'Belonging', 'Esteem', 'Self-actualisation'],
            answer: 3,
            difficulty: 'easy',
            explanation:
              'Self-actualisation — reaching full potential — sits at the top of Maslow\u2019s hierarchy.',
          },
        ],
      },
      {
        number: 7,
        title: 'Organisation and Management',
        notes: [
          'Organisational charts show hierarchy, chain of command and span of control.',
          'Tall structures have narrow spans of control and slow communication; flat structures have wide spans and more delegation.',
          'Managers plan, organise, coordinate, command and control.',
          'Leadership styles: autocratic, democratic and laissez-faire.',
          'Trade unions protect members\u2019 pay and working conditions through collective bargaining.',
        ],
        mcqs: [
          {
            q: 'Span of control refers to:',
            options: [
              'The number of levels in a hierarchy',
              'The number of subordinates a manager directly supervises',
              'The length of the chain of command',
              'The number of directors on the board',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'A wide span means many staff per manager; a narrow span means few, which allows closer supervision.',
          },
          {
            q: 'A laissez-faire leader is most likely to:',
            options: [
              'Make all decisions without consulting staff',
              'Ask staff to vote on every decision',
              'Set broad objectives and let staff decide how to work',
              'Set strict daily targets for each worker',
            ],
            answer: 2,
            difficulty: 'medium',
            explanation:
              'Laissez-faire leadership gives employees freedom, which suits creative and highly skilled teams.',
          },
        ],
      },
      {
        number: 8,
        title: 'Recruitment, Selection and Training',
        notes: [
          'Recruitment follows job analysis, then a job description and a person specification.',
          'Vacancies can be advertised internally (cheaper, motivating) or externally (wider choice, fresh ideas).',
          'Selection uses CVs, application forms, interviews and tests.',
          'Training includes induction, on-the-job and off-the-job training.',
          'Redundancy is when a job is no longer needed; dismissal follows misconduct or poor performance.',
        ],
        mcqs: [
          {
            q: 'A person specification describes:',
            options: [
              'The duties and tasks of the job',
              'The qualities, skills and experience needed by the applicant',
              'The pay and conditions offered',
              'The structure of the department',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'The job description covers the role; the person specification covers the ideal candidate.',
          },
          {
            q: 'Which is an advantage of on-the-job training?',
            options: [
              'It uses the normal workplace and equipment at low cost',
              'It exposes staff to outside expertise',
              'It avoids the risk of damaging machinery',
              'It always leads to a recognised qualification',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'On-the-job training is cheap and relevant, though mistakes can be costly and the trainer may be distracted.',
          },
        ],
      },
      {
        number: 9,
        title: 'Internal and External Communication',
        notes: [
          'The communication process needs a sender, a clear message, a suitable medium, a receiver and feedback.',
          'Media can be verbal, written or visual — each suits different messages and audiences.',
          'Two-way communication confirms understanding and improves motivation.',
          'Barriers include jargon, long chains of command, the wrong medium, and cultural or language differences.',
        ],
        mcqs: [
          {
            q: 'Which of these is a common barrier to effective communication?',
            options: [
              'Using clear, simple language',
              'A short chain of command',
              'Technical jargon understood only by specialists',
              'Giving feedback to the sender',
            ],
            answer: 2,
            difficulty: 'easy',
            explanation:
              'Jargon and unclear language distort the message so the receiver cannot understand it.',
          },
          {
            q: 'Two-way communication differs from one-way communication because:',
            options: [
              'It is always written',
              'The receiver can respond and give feedback',
              'It travels faster',
              'It avoids using a medium',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Feedback allows the sender to check the message has been understood correctly.',
          },
        ],
      },
    ],
  },
  {
    unit: 3,
    title: 'Unit 3 · Marketing',
    overview:
      'Identifying and satisfying customer needs profitably: research, the 4Ps, product life cycles, digital marketing and building a consistent marketing strategy.',
    chapters: [
      {
        number: 10,
        title: 'Marketing, Competition and the Customer',
        notes: [
          'Marketing identifies and satisfies customer needs profitably.',
          'A mass market targets large numbers of buyers, giving high volume and lower unit costs.',
          'A niche market targets a small specialised segment with less competition and higher margins.',
          'Segmentation divides customers by age, income, gender, lifestyle or region.',
        ],
        mcqs: [
          {
            q: 'A business targeting a niche market is most likely to:',
            options: [
              'Sell high volumes at low prices',
              'Focus on a small segment and charge higher prices',
              'Avoid market research',
              'Compete only on price',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Niche firms serve a specialised group, so they face less competition and can charge a premium.',
          },
          {
            q: 'Market segmentation means:',
            options: [
              'Dividing a market into groups of customers with similar needs',
              'Selling to everyone in the same way',
              'Reducing the price of a product',
              'Advertising on television',
            ],
            answer: 0,
            difficulty: 'easy',
            explanation:
              'Segmentation lets a business tailor its marketing mix to a group with shared characteristics.',
          },
        ],
      },
      {
        number: 11,
        title: 'Market Research',
        notes: [
          'Market-oriented businesses research demand before producing; product-oriented businesses design first and sell later.',
          'Primary research gathers original data: questionnaires, interviews, focus groups and observation.',
          'Secondary research uses existing internal or external data — quicker and cheaper but may be dated.',
          'Accuracy depends on sample size and the sampling method (random versus quota).',
        ],
        mcqs: [
          {
            q: 'Which of these is primary market research?',
            options: [
              'Using government population statistics',
              'Reading a competitor\u2019s annual report',
              'Interviewing customers about a new product',
              'Searching the internet for market data',
            ],
            answer: 2,
            difficulty: 'easy',
            explanation:
              'Primary research collects new data directly from respondents for the specific purpose.',
          },
          {
            q: 'A key disadvantage of secondary research is that the data:',
            options: [
              'Is expensive and slow to collect',
              'May be outdated or not specific to the business',
              'Always requires a large sample',
              'Cannot be analysed numerically',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Secondary data already exists, so it may not answer the exact question or may be out of date.',
          },
        ],
      },
      {
        number: 12,
        title: 'The Marketing Mix: Product',
        notes: [
          'Product decisions cover design, brand image and packaging.',
          'A strong brand builds loyalty and allows premium pricing.',
          'The product life cycle runs: development, introduction, growth, maturity, decline.',
          'Extension strategies — new markets, rebranding, new features — delay decline.',
        ],
        mcqs: [
          {
            q: 'Which stage of the product life cycle usually has the highest sales?',
            options: ['Development', 'Introduction', 'Maturity', 'Decline'],
            answer: 2,
            difficulty: 'easy',
            explanation:
              'At maturity sales peak and competition is strongest, so promotion focuses on differentiation.',
          },
          {
            q: 'An extension strategy for a product in decline would be:',
            options: [
              'Withdrawing it immediately',
              'Finding new overseas markets for it',
              'Raising the price sharply',
              'Cutting all promotion',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Extension strategies such as new markets or updated features lengthen the life cycle.',
          },
        ],
      },
      {
        number: 13,
        title: 'The Marketing Mix: Price',
        notes: [
          'Pricing strategies: cost-plus, competitive, penetration, price skimming, promotional and dynamic.',
          'Penetration pricing sets a low initial price to win market share.',
          'Price skimming sets a high initial price for innovative products.',
          'Price elasticity of demand (PED) determines how a price change affects total revenue.',
        ],
        mcqs: [
          {
            q: 'Penetration pricing involves:',
            options: [
              'A high price to recover development costs',
              'A low price to attract customers and build share',
              'Matching the market leader\u2019s price',
              'Adding a fixed mark-up to costs',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Penetration pricing sacrifices short-term margin to gain customers quickly.',
          },
          {
            q: 'If demand is price inelastic, raising the price will:',
            options: [
              'Reduce total revenue',
              'Increase total revenue',
              'Leave total revenue unchanged',
              'Reduce the quantity sold to zero',
            ],
            answer: 1,
            difficulty: 'hard',
            explanation:
              'With inelastic demand, quantity falls proportionally less than the price rises, so revenue increases.',
          },
        ],
      },
      {
        number: 14,
        title: 'The Marketing Mix: Place',
        notes: [
          'Distribution channels move goods from producer to consumer.',
          'Options include direct (producer to consumer), via a retailer, or via a wholesaler and retailer.',
          'Channel choice depends on perishability, technical complexity, cost and target market reach.',
        ],
        mcqs: [
          {
            q: 'A direct distribution channel means:',
            options: [
              'Producer to wholesaler to consumer',
              'Producer to consumer with no intermediary',
              'Producer to retailer to consumer',
              'Retailer to consumer only',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Selling directly — for example through the producer\u2019s own shop or website — removes intermediaries.',
          },
          {
            q: 'Which product is most likely to need a short distribution channel?',
            options: [
              'Fresh bread',
              'Packaged biscuits',
              'Canned beans',
              'Bottled water',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Perishable goods must reach the consumer quickly, so long channels with wholesalers are unsuitable.',
          },
        ],
      },
      {
        number: 15,
        title: 'The Marketing Mix: Promotion',
        notes: [
          'Promotion aims to inform, persuade and build brand awareness.',
          'Above-the-line promotion is paid advertising through media such as TV, print and online.',
          'Below-the-line promotion includes sales promotions, sponsorship and public relations.',
          'Buy-one-get-one-free and loyalty cards are sales promotions.',
        ],
        mcqs: [
          {
            q: 'Which of these is above-the-line promotion?',
            options: [
              'A buy-one-get-one-free offer',
              'A television advertising campaign',
              'Sponsoring a local football team',
              'A press release',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Above-the-line promotion pays for space or airtime in the media.',
          },
          {
            q: 'Public relations mainly aims to:',
            options: [
              'Cut production costs',
              'Build a positive image and reputation',
              'Reduce the price of a product',
              'Shorten the distribution channel',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'PR manages the business\u2019s reputation through publicity, events and media coverage.',
          },
        ],
      },
      {
        number: 16,
        title: 'Technology and the Marketing Mix',
        notes: [
          'E-commerce widens market reach 24/7 and lowers the cost of physical stores.',
          'Online selling increases price competition and adds delivery logistics costs.',
          'Social media and viral marketing give low-cost, targeted promotion and two-way engagement.',
        ],
        mcqs: [
          {
            q: 'A key advantage of e-commerce for a small retailer is:',
            options: [
              'It removes all competition',
              'It can reach customers nationally or globally at any time',
              'It eliminates delivery costs',
              'It removes the need for branding',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'An online shop is not limited by location or opening hours, so potential demand is much larger.',
          },
          {
            q: 'Viral marketing works by:',
            options: [
              'Encouraging customers to share content with others',
              'Posting printed leaflets door to door',
              'Paying for prime-time television slots',
              'Reducing prices for a limited period',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Content spreads from person to person, giving wide exposure at very low cost.',
          },
        ],
      },
      {
        number: 17,
        title: 'Marketing Strategy',
        notes: [
          'A marketing strategy combines all 4Ps consistently to match customer needs and business objectives.',
          'Consumer protection law requires accurate descriptions and safe goods.',
          'Foreign markets can be entered through joint ventures, licensing or franchising.',
        ],
        mcqs: [
          {
            q: 'A consistent marketing strategy requires the 4Ps to:',
            options: [
              'Be decided independently by different departments',
              'Work together to support the same target market and objectives',
              'Always use the lowest possible price',
              'Focus only on promotion',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'For example, a premium brand needs high quality, high price, selective outlets and aspirational promotion.',
          },
          {
            q: 'Which law protects consumers most directly?',
            options: [
              'Laws requiring goods to be accurately described and safe',
              'Laws limiting the number of employees',
              'Laws setting interest rates',
              'Laws controlling imports',
            ],
            answer: 0,
            difficulty: 'easy',
            explanation:
              'Consumer protection covers accurate labelling, safety standards and truthful advertising.',
          },
        ],
      },
    ],
  },
  {
    unit: 4,
    title: 'Unit 4 · Operations Management',
    overview:
      'Producing goods and services efficiently: methods of production, costs and break-even, quality systems and where to locate.',
    chapters: [
      {
        number: 18,
        title: 'Production of Goods and Services',
        notes: [
          'Productivity measures output per unit of input, such as output per worker.',
          'Lean production reduces waste through Kaizen, just-in-time inventory and cell production.',
          'Production methods are job (one-off), batch (groups of identical items) and flow (continuous).',
          'CAD, CAM and automation raise accuracy and speed.',
        ],
        mcqs: [
          {
            q: 'Job production is best suited to:',
            options: [
              'Mass-produced soft drinks',
              'A bespoke wedding cake',
              'Newspaper printing',
              'Packaged breakfast cereal',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Job production makes one unique item at a time to the customer\u2019s specification.',
          },
          {
            q: 'Just-in-time (JIT) production means:',
            options: [
              'Holding large buffer stocks of materials',
              'Ordering materials only as they are needed in production',
              'Producing goods only when customers order them online',
              'Keeping machinery running 24 hours a day',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'JIT cuts stock-holding costs but is vulnerable to supply delays.',
          },
        ],
      },
      {
        number: 19,
        title: 'Costs, Scale of Production and Break-Even Analysis',
        notes: [
          'Fixed costs do not vary with output; variable costs change directly with output.',
          'Total cost = fixed cost + variable cost.',
          'Break-even output = fixed costs ÷ (selling price − variable cost per unit).',
          'Economies of scale (purchasing, marketing, financial, managerial, technical) lower unit costs.',
          'Diseconomies of scale (poor communication, low morale) raise unit costs as a firm grows.',
        ],
        mcqs: [
          {
            q: 'Which of these is a fixed cost for a factory?',
            options: ['Raw materials', 'Packaging', 'Factory rent', 'Piece-rate wages'],
            answer: 2,
            difficulty: 'easy',
            explanation:
              'Rent is paid whatever the output level, so it is fixed in the short term.',
          },
          {
            q: 'Fixed costs are $6,000, selling price is $20 and variable cost per unit is $8. What is the break-even output?',
            options: ['300 units', '500 units', '750 units', '1,000 units'],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Break-even = 6,000 ÷ (20 − 8) = 6,000 ÷ 12 = 500 units.',
          },
          {
            q: 'Which is an example of a diseconomy of scale?',
            options: [
              'Bulk buying discounts',
              'Cheaper finance for large firms',
              'Poor communication in a very large firm',
              'Specialised machinery raising efficiency',
            ],
            answer: 2,
            difficulty: 'medium',
            explanation:
              'As firms grow, coordination and communication can deteriorate, raising average costs.',
          },
        ],
      },
      {
        number: 20,
        title: 'Achieving Quality Production',
        notes: [
          'Quality reduces returns, waste and complaints, and builds reputation.',
          'Quality control inspects finished goods at the end of production.',
          'Quality assurance builds standards into every stage of production.',
          'Total Quality Management (TQM) makes every worker responsible for zero defects.',
        ],
        mcqs: [
          {
            q: 'Quality assurance differs from quality control because it:',
            options: [
              'Checks only finished products',
              'Builds quality standards into every stage of production',
              'Uses cheaper materials',
              'Replaces all inspection with advertising',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Quality assurance prevents faults happening; quality control detects faults after production.',
          },
          {
            q: 'A key feature of TQM is that:',
            options: [
              'Only the quality manager checks products',
              'Every employee is responsible for quality',
              'Quality checks happen once a year',
              'Products are inspected by the customer',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'TQM creates a culture of continuous improvement and zero defects across the whole workforce.',
          },
        ],
      },
      {
        number: 21,
        title: 'Location Decisions',
        notes: [
          'Manufacturers weigh raw material proximity, labour costs, transport links and power.',
          'Retailers prioritise footfall, parking and rent.',
          'Service firms value proximity to customers and good broadband infrastructure.',
          'Global location considers tariffs, exchange rates and government grants.',
        ],
        mcqs: [
          {
            q: 'Which factor matters most to a retailer choosing a shop location?',
            options: ['Proximity to raw materials', 'Customer footfall', 'Access to a port', 'Space for heavy machinery'],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Retailers need passing trade, so footfall and accessibility dominate the decision.',
          },
          {
            q: 'A manufacturer locating abroad mainly to avoid import taxes is responding to:',
            options: ['Tariffs', 'Interest rates', 'Inflation', 'Exchange controls'],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Producing inside a trade bloc or target market avoids paying tariffs on finished goods.',
          },
        ],
      },
    ],
  },
  {
    unit: 5,
    title: 'Unit 5 · Financial Information',
    overview:
      'Where finance comes from, why cash matters more than profit, and how the income statement, statement of financial position and ratios reveal business performance.',
    chapters: [
      {
        number: 22,
        title: 'Business Finance: Needs and Sources',
        notes: [
          'Finance is needed for start-up, working capital and expansion.',
          'Internal sources: retained profit, sale of existing assets, reducing inventory — no interest cost.',
          'External sources: bank loans, overdrafts, trade credit, leasing, hire purchase, share issue, microfinance and crowdfunding.',
          'Short-term needs suit overdrafts and trade credit; long-term needs suit loans and share issues.',
        ],
        mcqs: [
          {
            q: 'Which of these is an internal source of finance?',
            options: ['A bank loan', 'Retained profit', 'Crowdfunding', 'An overdraft'],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Retained profit comes from within the business and carries no interest charge.',
          },
          {
            q: 'Crowdfunding raises finance by:',
            options: [
              'Borrowing from a single bank',
              'Collecting small amounts from many people, often online',
              'Selling shares on the stock exchange',
              'Delaying payment to suppliers',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Platforms let many backers fund a project in exchange for rewards, products or equity.',
          },
        ],
      },
      {
        number: 23,
        title: 'Cash-Flow Forecasting and Working Capital',
        notes: [
          'Cash is not the same as profit — a profitable firm can fail if it runs out of cash.',
          'Net cash flow = cash inflows − cash outflows.',
          'Closing balance = opening balance + net cash flow.',
          'Working capital = current assets − current liabilities, funding day-to-day operations.',
        ],
        mcqs: [
          {
            q: 'Net cash flow is calculated as:',
            options: [
              'Cash inflows minus cash outflows',
              'Revenue minus total costs',
              'Current assets minus current liabilities',
              'Opening balance plus profit',
            ],
            answer: 0,
            difficulty: 'easy',
            explanation:
              'Net cash flow shows whether more money came in than went out during the period.',
          },
          {
            q: 'A firm has current assets of $50,000 and current liabilities of $30,000. Its working capital is:',
            options: ['$20,000', '$30,000', '$50,000', '$80,000'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Working capital = 50,000 − 30,000 = $20,000.',
          },
          {
            q: 'Why can a profitable business still fail?',
            options: [
              'It pays too little tax',
              'It runs out of cash to pay its bills on time',
              'It has too many assets',
              'Its revenue is rising too quickly',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Profit is recorded when a sale is made; cash arrives later, so timing gaps can cause insolvency.',
          },
        ],
      },
      {
        number: 24,
        title: 'Income Statements',
        notes: [
          'The income statement measures financial performance over a period.',
          'Gross profit = revenue − cost of sales.',
          'Profit for the year = gross profit − expenses.',
          'Retained profit = profit for the year − dividends and tax.',
        ],
        mcqs: [
          {
            q: 'Gross profit is:',
            options: [
              'Revenue minus costs of sales',
              'Revenue minus all expenses',
              'Total assets minus liabilities',
              'Revenue plus other income',
            ],
            answer: 0,
            difficulty: 'easy',
            explanation:
              'Gross profit ignores overheads such as rent and administration, which are deducted later.',
          },
          {
            q: 'Revenue is $120,000, cost of sales $70,000 and expenses $30,000. What is profit for the year?',
            options: ['$20,000', '$50,000', '$30,000', '$10,000'],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Gross profit = 120,000 − 70,000 = $50,000. Profit = 50,000 − 30,000 = $20,000.',
          },
          {
            q: 'Retained profit is best described as:',
            options: [
              'Profit kept in the business after dividends and tax',
              'Cash held in the bank at year end',
              'The total revenue of the business',
              'Profit before expenses',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Retained profit is the portion of profit not distributed to shareholders, available for reinvestment.',
          },
        ],
      },
      {
        number: 25,
        title: 'Statement of Financial Position',
        notes: [
          'A snapshot of assets, liabilities and equity on a specific date.',
          'Non-current assets include machinery and buildings; current assets include inventory, receivables and cash.',
          'Current liabilities include trade payables and overdrafts; non-current liabilities include long-term loans.',
          'Equity (shareholders\u2019 funds) = total assets − total liabilities.',
        ],
        mcqs: [
          {
            q: 'Which is a current liability?',
            options: ['A ten-year bank loan', 'Trade payables owed to suppliers', 'Factory machinery', 'Inventory'],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Current liabilities are due within a year; supplier invoices normally must be paid in weeks.',
          },
          {
            q: 'A non-current asset is one that:',
            options: [
              'Is kept and used for more than a year',
              'Will be sold within the month',
              'Is owed to the business by customers',
              'Represents a long-term loan',
            ],
            answer: 0,
            difficulty: 'easy',
            explanation:
              'Machinery, vehicles and buildings are used in the business over several years.',
          },
        ],
      },
      {
        number: 26,
        title: 'Analysis of Accounts',
        notes: [
          'Gross profit margin = gross profit ÷ revenue × 100.',
          'Profit margin = profit for the year ÷ revenue × 100.',
          'Return on capital employed (ROCE) = net profit ÷ capital employed × 100.',
          'Current ratio = current assets ÷ current liabilities (ideal 1.5–2.0).',
          'Acid-test ratio = (current assets − inventory) ÷ current liabilities (ideal 1.0 or above).',
        ],
        mcqs: [
          {
            q: 'Gross profit is $40,000 and revenue is $100,000. The gross profit margin is:',
            options: ['25%', '40%', '60%', '140%'],
            answer: 1,
            difficulty: 'medium',
            explanation: '40,000 ÷ 100,000 × 100 = 40%.',
          },
          {
            q: 'A current ratio of 0.8 most likely means the business:',
            options: [
              'Has too much inventory',
              'May struggle to pay short-term debts',
              'Is highly profitable',
              'Has no liabilities',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'A ratio below 1 means current liabilities exceed current assets, signalling liquidity pressure.',
          },
          {
            q: 'The acid-test ratio excludes which current asset?',
            options: ['Cash', 'Trade receivables', 'Inventory', 'Short-term investments'],
            answer: 2,
            difficulty: 'medium',
            explanation:
              'Inventory is the least liquid current asset, so it is removed to give a tougher liquidity test.',
          },
        ],
      },
    ],
  },
  {
    unit: 6,
    title: 'Unit 6 · External Influences',
    overview:
      'How governments, environmental pressure, global trade, multinationals and exchange rates shape business decisions.',
    chapters: [
      {
        number: 27,
        title: 'Government Economic Objectives and Policies',
        notes: [
          'Government objectives: low inflation, low unemployment, economic growth and a stable balance of payments.',
          'The business cycle moves through growth, boom, recession and slump.',
          'Fiscal policy adjusts taxes and government spending; monetary policy adjusts interest rates.',
          'Supply-side policies improve training, competition and infrastructure.',
        ],
        mcqs: [
          {
            q: 'Fiscal policy involves changing:',
            options: ['Interest rates', 'Taxes and government spending', 'Exchange rates', 'Import quotas'],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Fiscal policy is the government\u2019s use of taxation and spending to influence demand.',
          },
          {
            q: 'A government raising interest rates is using:',
            options: ['Fiscal policy', 'Monetary policy', 'Supply-side policy', 'Trade policy'],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Interest rates are set through monetary policy, usually by the central bank.',
          },
        ],
      },
      {
        number: 28,
        title: 'Environmental and Ethical Issues',
        notes: [
          'Business activity creates externalities — social costs such as pollution and social benefits such as jobs.',
          'Sustainable development meets present needs without harming future generations.',
          'Pressure groups and environmental laws push firms to reduce damage.',
          'Ethical sourcing often raises short-term costs but builds brand reputation.',
        ],
        mcqs: [
          {
            q: 'Pollution from a factory is an example of:',
            options: [
              'A private benefit',
              'A negative externality (social cost)',
              'An economy of scale',
              'A fixed cost',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'The cost is borne by society, not by the business or its customers, so it is an external cost.',
          },
          {
            q: 'Why might a business adopt ethical sourcing?',
            options: [
              'To increase short-term costs',
              'To protect its reputation and attract ethical customers',
              'To avoid paying wages',
              'To reduce product quality',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'Ethical credentials can justify premium prices and protect the brand from negative publicity.',
          },
        ],
      },
      {
        number: 29,
        title: 'Business and the International Economy',
        notes: [
          'Globalisation increases international trade, competition and consumer choice.',
          'Protectionism uses tariffs (taxes on imports) and quotas (physical limits on imports) to shield domestic firms.',
          'Free trade lowers prices but exposes domestic producers to foreign competition.',
        ],
        mcqs: [
          {
            q: 'A tariff is:',
            options: [
              'A limit on the quantity of imports',
              'A tax on imported goods',
              'A subsidy paid to exporters',
              'A ban on all trade',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'Tariffs raise the price of imports, protecting domestic producers but raising consumer prices.',
          },
          {
            q: 'A quota differs from a tariff because it:',
            options: [
              'Sets a physical limit on the quantity imported',
              'Raises the price of imports through tax',
              'Increases exports',
              'Applies only to services',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'A quota caps volume directly; a tariff works through price.',
          },
        ],
      },
      {
        number: 30,
        title: 'Multinational Companies (MNCs)',
        notes: [
          'An MNC operates production or service facilities in more than one country.',
          'Host countries gain jobs, tax revenue and technology transfer.',
          'Host countries may lose through repatriated profits, environmental damage and closures of local firms.',
        ],
        mcqs: [
          {
            q: 'A multinational company is defined as a business that:',
            options: [
              'Exports goods to other countries',
              'Has production or service operations in more than one country',
              'Buys raw materials abroad',
              'Employs foreign workers at home',
            ],
            answer: 1,
            difficulty: 'easy',
            explanation:
              'MNCs do not merely trade internationally — they operate facilities in multiple countries.',
          },
          {
            q: 'Which is a cost to a host country of an MNC setting up?',
            options: [
              'New jobs created locally',
              'Tax revenue paid to the government',
              'Profits sent back to the MNC\u2019s home country',
              'Transfer of new technology',
            ],
            answer: 2,
            difficulty: 'medium',
            explanation:
              'Repatriated profits leave the host economy, reducing the net benefit.',
          },
        ],
      },
      {
        number: 31,
        title: 'Exchange Rates',
        notes: [
          'An exchange rate is the price of one currency in terms of another.',
          'Appreciation (a stronger currency) makes exports more expensive and imports cheaper.',
          'Depreciation (a weaker currency) makes exports cheaper and more competitive abroad, but raises the cost of imported materials.',
        ],
        mcqs: [
          {
            q: 'If a country\u2019s currency appreciates, its exports usually:',
            options: [
              'Become cheaper abroad and rise in volume',
              'Become more expensive abroad and may fall in volume',
              'Stay the same price abroad',
              'Are banned by the government',
            ],
            answer: 1,
            difficulty: 'medium',
            explanation:
              'A stronger currency means foreign buyers must pay more of their own money for the same goods.',
          },
          {
            q: 'A depreciation of the currency is most likely to help:',
            options: [
              'Exporters, whose goods become cheaper abroad',
              'Importers, who buy foreign raw materials',
              'Consumers buying imported goods',
              'Firms with large foreign currency debts',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation:
              'Weaker currency lowers export prices abroad and raises the price of imports at home.',
          },
        ],
      },
    ],
  },
];

// Flat question list, grouped by unit, ready for the curriculum builder.
export const businessQuestionBank: BusinessMcq[] = businessUnits.flatMap((unit) =>
  unit.chapters.flatMap((chapter) =>
    chapter.mcqs.map((m) => ({ ...m, topic: unit.title }))
  )
);

export type BusinessSubtopicDef = {
  title: string;
  questions: number[];
  notes: string[];
};

// Chapter-level subtopics with question indices computed from the unit order,
// so the bank can grow without hand-maintaining index lists.
export const businessSubtopics: Record<string, BusinessSubtopicDef[]> = businessUnits.reduce(
  (acc, unit) => {
    let offset = 0;
    acc[unit.title] = unit.chapters.map((chapter) => {
      const def: BusinessSubtopicDef = {
        title: `Ch ${chapter.number}: ${chapter.title}`,
        questions: chapter.mcqs.map((_, i) => offset + i),
        notes: chapter.notes,
      };
      offset += chapter.mcqs.length;
      return def;
    });
    return acc;
  },
  {} as Record<string, BusinessSubtopicDef[]>
);

export function getBusinessChapterCount(): number {
  return businessUnits.reduce((n, u) => n + u.chapters.length, 0);
}

export function getBusinessQuestionCount(): number {
  return businessQuestionBank.length;
}

// Unit-level lesson overview, consumed by the curriculum builder. Each section
// heading matches a unit title so the topics and subtopics line up exactly.
export const businessLesson = {
  code: 'business',
  title: 'Business Studies (0450)',
  intro:
    'Cambridge IGCSE Business Studies is built around four assessment objectives and six units. Knowledge and application secure the early marks; analysis and evaluation earn the higher ones. Every chapter below has focused notes, a knowledge check and exam-style questions at 2, 4, 6, 8 and 12 marks.',
  sections: businessUnits.map((unit) => ({
    heading: unit.title,
    points: unit.chapters.slice(0, 3).map(
      (chapter) => `Ch ${chapter.number} ${chapter.title}: ${chapter.notes[0]}`
    ),
  })),
};