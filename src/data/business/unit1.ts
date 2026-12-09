import type { UnitSeed } from './types';

export const businessUnit1: UnitSeed = {
  unit: 1,
  title: 'Unit 1 · Understanding Business Activity',
  overview:
    'How businesses combine scarce resources into goods and services, the sectors they work in, how they grow, the structures they choose and whose interests they must balance.',
  objectives: [
    'Explain scarcity, opportunity cost and added value in a real business.',
    'Classify business activity by sector and by type of organisation.',
    'Weigh the costs and benefits of growth and of different ownership structures.',
  ],
  examTip:
    'Every answer needs a hook into the case study. A technically correct point with no applied detail usually earns half the marks.',
  chapters: [
    {
      number: 1,
      title: 'Business Activity and Economic Sectors',
      notes: [
        'Scarcity means unlimited wants exceed the limited factors of production — land, labour, capital and enterprise — so every choice has an opportunity cost.',
        'Added value = selling price minus the cost of bought-in materials and components; branding, convenience, quality and design all raise it.',
        'The primary sector extracts raw materials, the secondary sector manufactures goods and the tertiary sector provides services.',
        'Developing economies industrialise as activity shifts from primary to secondary; developed economies de-industrialise as the tertiary sector grows.',
        'A mixed economy combines a profit-seeking private sector with a government-owned public sector providing services.',
      ],
      teach: {
        concept:
          'Businesses exist to turn scarce resources into goods and services that customers value. Two ideas sit under almost every answer: opportunity cost (what is given up) and added value (the gap between the selling price and the cost of bought-in inputs).',
        steps: [
          'Name the factor of production being used, then say what it could otherwise have produced.',
          'For added value, subtract bought-in materials and components from the selling price — never subtract wages or rent.',
          'Classify the activity as primary, secondary or tertiary before explaining it.',
          'Link the sector pattern to the country: developing economies industrialise, developed economies de-industrialise.',
        ],
        example:
          'A bakery selling a cake for $20 that uses $8 of flour, sugar and packaging has added value of $12. If the oven is used for celebration cakes, the loaves turned away are the opportunity cost.',
        mistake:
          'Describing added value as profit. Added value ignores wages and overheads; profit does not.',
      },
      mcqs: [
        {
          q: 'What is the basic economic problem facing every business?',
          options: [
            'Too many customers and too few products',
            'Unlimited wants but limited resources',
            'Governments setting prices',
            'Having too much capital',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'Scarcity means wants are unlimited while land, labour, capital and enterprise are limited, so choices must be made.',
        },
        {
          q: 'A bakery sells a cake for $20. Ingredients cost $6 and packaging costs $2. What is the added value?',
          options: ['$20', '$14', '$12', '$8'],
          answer: 2,
          difficulty: 'medium',
          explanation:
            'Added value = selling price minus bought-in materials = 20 minus (6 + 2) = $12. Wages and rent are not deducted.',
        },
        {
          q: 'Which business operates in the tertiary sector?',
          options: ['A coal mine', 'A car factory', 'A high-street bank', 'A fishing fleet'],
          answer: 2,
          difficulty: 'easy',
          explanation:
            'A bank provides a service. Mining, manufacturing and fishing produce physical output in the primary or secondary sector.',
        },
        {
          q: 'De-industrialisation describes:',
          options: [
            'The decline of manufacturing and growth of services',
            'The growth of factory production',
            'A ban on imported goods',
            'Government ownership of factories',
          ],
          answer: 0,
          difficulty: 'medium',
          explanation:
            'Developed economies typically lose manufacturing to lower-cost countries while their tertiary sector expands.',
        },
      ],
    },
    {
      number: 2,
      title: 'Enterprise, Business Growth and Size',
      notes: [
        'An entrepreneur organises the factors of production and bears the financial risk of the venture.',
        'A business plan sets out the idea, market research and finance needed; it reduces risk and helps raise funding.',
        'Size is measured by workforce, output, capital employed or market share — not profit, because a small firm can be highly profitable.',
        'Growth is internal (organic) or external through integration: horizontal, forward vertical, backward vertical or conglomerate.',
        'Growth brings risks: cash-flow pressure, stretched communication and diseconomies of scale.',
      ],
      teach: {
        concept:
          'Enterprise is the fourth factor of production: someone must take the risk of combining the other three. Once a business exists, growth can be organic or through integration, and each route changes both size and risk.',
        steps: [
          'Measure size with a named indicator (workforce, output, capital employed or market share) rather than saying "big".',
          'For integration, name the direction: same industry stage is horizontal, towards the customer is forward, towards the supplier is backward, unrelated is conglomerate.',
          'Balance every growth benefit with a cost, usually communication, control or cash flow.',
          'Judge whether the growth actually delivers economies of scale.',
        ],
        example:
          'A bakery buying the flour mill that supplies it has integrated backwards. Output rises, but it now carries the mill wage bill before selling a single loaf.',
        mistake: 'Calling profit a measure of size. A one-person consultancy can out-earn a factory.',
      },
      mcqs: [
        {
          q: 'Which is NOT normally used to measure the size of a business?',
          options: ['Number of employees', 'Value of output', 'Market share', 'Level of profit'],
          answer: 3,
          difficulty: 'medium',
          explanation:
            'Profit varies year to year and small firms can be very profitable, so it is a poor measure of size.',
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
        {
          q: 'Why does a business plan reduce the risk of failure?',
          options: [
            'It guarantees that customers will buy',
            'It forces the owner to research the market and plan finance before starting',
            'It removes the need for capital',
            'It sets the selling price for competitors',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Planning exposes weak assumptions early and gives lenders evidence that the idea has been thought through.',
        },
        {
          q: 'A car manufacturer merging with a chain of hotels is an example of:',
          options: [
            'Horizontal integration',
            'Forward vertical integration',
            'Conglomerate integration',
            'Backward vertical integration',
          ],
          answer: 2,
          difficulty: 'medium',
          explanation: 'A conglomerate merger joins businesses in unrelated industries.',
        },
      ],
    },
    {
      number: 3,
      title: 'Types of Business Organisation',
      notes: [
        'Sole traders keep all profit and full control but have unlimited liability and limited access to capital.',
        'Partnerships pool capital and skills, but partners usually face unlimited liability for the debts of the business.',
        'Private (Ltd) and public (plc) limited companies are incorporated, giving shareholders limited liability.',
        'A plc can raise large sums by selling shares publicly, but this creates divorce of ownership and control.',
        'Other forms are franchises, joint ventures and public corporations; the choice depends on capital, control and risk.',
      ],
      teach: {
        concept:
          'Choosing a structure is a trade-off between capital, control and liability. Incorporation protects personal assets and widens finance, at the price of paperwork and shared decisions.',
        steps: [
          "State whether liability is limited or unlimited and what that means for the owner's personal assets.",
          'Say where finance comes from: the owner, partners, private investors or the stock exchange.',
          "Weigh control: a plc answers to shareholders, a franchisee must follow the franchisor's model.",
          "Recommend a structure only after linking it to the capital needed and the owner's priorities.",
        ],
        example:
          'Maya needs capital for two branches but will not risk her house or her recipes. A private limited company gives limited liability and private share sales while she keeps majority control.',
        mistake: 'Saying a plc has unlimited liability because it is large. Size and liability are unrelated.',
      },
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
            "Personal assets such as the owner's house can be used to repay business debts.",
        },
        {
          q: 'Which feature is unique to a public limited company?',
          options: [
            'Limited liability for shareholders',
            'Shares can be advertised and traded on the stock exchange',
            'It must have at least two owners',
            'It pays corporation tax',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'Only a plc may offer shares to the general public through a stock exchange.',
        },
        {
          q: 'Which is an advantage of a sole trader?',
          options: [
            'Limited liability',
            'Full control and all profit kept by the owner',
            'Easy access to large-scale finance',
            'Shares can be sold to investors',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'A sole trader makes every decision and keeps every profit, but carries unlimited liability.',
        },
        {
          q: 'A franchisee mainly gains:',
          options: [
            'Complete freedom over pricing and branding',
            'A proven business model and brand recognition',
            'Limited liability for all debts',
            'No need to pay fees to the franchisor',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            "The franchisee buys a proven model and brand, but must follow the franchisor's rules and pay fees.",
        },
      ],
    },
    {
      number: 4,
      title: 'Business Objectives and Stakeholder Objectives',
      notes: [
        'Typical objectives are survival, profit, growth, market share and corporate social responsibility (CSR).',
        'A social enterprise pursues social or environmental aims alongside a financial surplus.',
        'Stakeholders include owners, employees, managers, customers, suppliers, government and the local community.',
        'Objectives conflict: higher wages reduce dividends, and higher prices protect margins but anger customers.',
        'CSR raises short-term costs but can protect reputation, justify premium prices and reduce legal risk.',
      ],
      teach: {
        concept:
          'Objectives explain business decisions; stakeholders explain why those decisions are contested. Every group wants something different from the same limited profit.',
        steps: [
          'Name the objective precisely and link it to an action the business would actually take.',
          'For stakeholder questions, identify the group, then give one positive and one negative effect.',
          'Explain the conflict explicitly — wages paid out are profit not paid as dividends.',
          'For evaluation, judge which stakeholder matters most for this decision.',
        ],
        example:
          'Expansion gives employees promotion chances, but the local community faces extra deliveries and noise. Neither side is complete without the other.',
        mistake:
          'Listing stakeholders without explaining what each wants. Marks come from the effect, not the list.',
      },
      mcqs: [
        {
          q: 'Corporate social responsibility means a business:',
          options: [
            'Maximises profit for shareholders',
            'Acts ethically towards society and the environment',
            'Avoids paying tax',
            'Only employs local workers',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'CSR accepts a duty beyond profit, such as reducing pollution and treating workers fairly.',
        },
        {
          q: 'Which is a likely conflict between stakeholders?',
          options: [
            'Customers want low prices while owners want high profits',
            'Workers want safe conditions while managers want safe conditions',
            'Suppliers want payment while owners want to pay suppliers',
            'Government wants tax while owners want to pay tax',
          ],
          answer: 0,
          difficulty: 'medium',
          explanation:
            "Low prices reduce revenue, which conflicts directly with owners' aim of higher profit.",
        },
        {
          q: 'A social enterprise is best described as a business that:',
          options: [
            'Ignores financial results completely',
            'Pursues social or environmental aims alongside earning a surplus',
            'Is owned by the government',
            'Only sells to charities',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Social enterprises trade to fund a mission; surplus is a means, not the only end.',
        },
        {
          q: 'Which objective is most likely for a new business in its first year?',
          options: [
            'Market dominance',
            'Survival',
            'Maximising dividends',
            'International expansion',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'New firms typically aim to survive, build a customer base and manage cash before pursuing growth.',
        },
      ],
    },
  ],
};