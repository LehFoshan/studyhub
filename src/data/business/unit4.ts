import type { UnitSeed } from './types';

export const businessUnit4: UnitSeed = {
  unit: 4,
  title: 'Unit 4 · Operations Management',
  overview:
    'Producing goods and services efficiently and sustainably: production methods, technology, costs, break-even, quality and location.',
  objectives: [
    'Select and justify production methods, including lean and technology-led approaches.',
    'Calculate break-even and interpret costs, scale and margin of safety.',
    'Evaluate quality systems, sustainable production and location decisions.',
  ],
  examTip:
    'Show the formula, substitute, then interpret. The interpretation sentence is where the higher marks sit.',
  chapters: [
    {
      number: 17,
      title: 'Production of Goods and Services',
      notes: [
        'Production methods are job (one-off bespoke items), batch (groups of identical items) and flow (continuous mass production).',
        'Productivity = output ÷ input; it measures efficiency, not total output.',
        'Lean production cuts waste through Kaizen, just-in-time stock control and cell production.',
        'Capital-intensive production uses machinery; labour-intensive uses workers; the choice depends on costs, volume and flexibility.',
        'Just-in-time lowers stock-holding costs but leaves the business exposed to supply delays.',
      ],
      teach: {
        concept:
          'The production method follows from the product and the volume. Each method has its own cost, flexibility and quality profile, and productivity is the measure used to compare them.',
        steps: [
          'Classify the method and justify it from volume and customisation.',
          'Calculate productivity as output per unit of input.',
          'For lean production, name the technique and the waste it removes.',
          'Balance labour- and capital-intensive methods on cost, flexibility and quality.',
        ],
        example:
          'A bespoke wedding cake is job production, 500 identical tables are batch, and bottled water is flow production. Each choice changes unit cost and flexibility.',
        mistake:
          'Calling increased output higher productivity. If output doubles while the workforce triples, productivity has fallen.',
      },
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
            "Job production makes one unique item at a time to the customer's specification.",
        },
        {
          q: 'Just-in-time production means:',
          options: [
            'Holding large buffer stocks of materials',
            'Ordering materials only as they are needed in production',
            'Producing goods only when customers order online',
            'Keeping machinery running 24 hours a day',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'JIT cuts stock-holding costs but is vulnerable to supply delays.',
        },
        {
          q: 'A factory produces 2,000 units with 50 workers. Its productivity per worker is:',
          options: ['25 units', '40 units', '50 units', '100 units'],
          answer: 1,
          difficulty: 'medium',
          explanation: '2,000 ÷ 50 = 40 units per worker.',
        },
        {
          q: 'Which is an advantage of batch production over job production?',
          options: [
            'Each item is completely unique',
            'Machinery and set-up costs are spread over more units',
            'No stock needs to be held',
            'Workers require no training',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Producing identical items in batches lowers unit cost compared with one-off production.',
        },
      ],
    },
    {
      number: 18,
      title: 'Technology and the Production of Goods and Services',
      notes: [
        'CAD designs products digitally; CAM uses computer-controlled machines to manufacture them.',
        'Automation and robotics raise speed, consistency and accuracy, and reduce unit labour costs at high volume.',
        'Technology can cut waste and improve quality, but needs heavy capital investment and maintenance.',
        'Automation may reduce low-skilled jobs while creating technical roles, affecting motivation and unions.',
        'The investment only pays back if output volume is high enough to spread the cost.',
      ],
      teach: {
        concept:
          'Technology trades fixed cost for variable cost: expensive machinery replaces labour, which only pays off when volumes are high enough.',
        steps: [
          'Name the technology and the task it performs.',
          'State the benefit in cost, speed, accuracy or quality.',
          'State the drawback in investment, maintenance, flexibility or jobs.',
          'Judge whether the volume justifies the investment.',
        ],
        example:
          'A furniture workshop using CNC cutting gets identical, accurate parts at speed, but the machine must run near full capacity to repay its cost.',
        mistake:
          'Assuming technology always reduces costs. At low volumes the fixed investment can raise unit cost.',
      },
      mcqs: [
        {
          q: 'CAD stands for:',
          options: [
            'Computer-Aided Design',
            'Computer-Automated Distribution',
            'Central Assembly Department',
            'Commercial Analysis Data',
          ],
          answer: 0,
          difficulty: 'easy',
          explanation:
            'CAD is design work carried out using computer software, allowing fast changes and testing.',
        },
        {
          q: 'A main benefit of automation is that it:',
          options: [
            'Removes the need for any workers',
            'Raises speed and consistency while lowering unit labour cost at high volume',
            'Reduces the initial investment needed',
            'Eliminates maintenance costs',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Machines work at a consistent pace and quality, which is valuable once volumes are large.',
        },
        {
          q: 'A drawback of heavy investment in capital equipment is:',
          options: [
            'Lower output per hour',
            'High fixed costs and reduced flexibility',
            'Higher unit labour costs',
            'Guaranteed overproduction',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Machinery must be paid for whether or not it is used, and it is hard to adapt quickly.',
        },
        {
          q: 'Automation most commonly affects employees by:',
          options: [
            'Reducing the need for technical skills',
            'Removing some low-skilled roles while creating technical jobs',
            'Increasing the number of manual tasks',
            'Removing the need for training entirely',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'Routine roles decline while maintenance and programming roles appear.',
        },
      ],
    },
    {
      number: 19,
      title: 'Sustainable Production of Goods and Services',
      notes: [
        'Sustainable production meets present needs without compromising the ability of future generations to meet theirs.',
        'It reduces waste, energy use, emissions and packaging through recycling, reuse and lean processes.',
        'Sustainability can cut long-run costs through lower energy and material use and reduce the risk of fines or boycotts.',
        'Sustainable inputs and processes often raise short-term costs and require new suppliers or certification.',
        'Environmental legislation and consumer pressure increasingly make sustainability a condition of trading.',
      ],
      teach: {
        concept:
          'Sustainability is a cost now against a benefit later: lower running costs, legal compliance and reputation. Strong answers show both sides of that trade-off.',
        steps: [
          'Name the specific sustainable practice, not just "being green".',
          'Explain the short-term cost implication.',
          'Explain the benefit in cost saving, reputation or legal compliance.',
          "Evaluate it against the business's market position.",
        ],
        example:
          'Switching to recycled packaging costs more per box but protects an ethical brand and avoids packaging levies, which suits a sustainability-led meal-kit business.',
        mistake:
          'Treating sustainability as pure cost. Energy and waste reductions usually lower running costs over time.',
      },
      mcqs: [
        {
          q: 'Sustainable production means producing goods in a way that:',
          options: [
            'Maximises output regardless of impact',
            'Meets present needs without harming future generations',
            'Avoids all use of technology',
            'Uses only local materials',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'Sustainability balances present output against the resources and environment left for the future.',
        },
        {
          q: 'A likely short-term effect of sustainable production is:',
          options: [
            'Lower immediate production costs',
            'Higher costs for sustainable materials and certification',
            'Reduced need for any management',
            'Guaranteed higher sales',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Sustainable inputs and auditing usually cost more before the savings and reputational gains appear.',
        },
        {
          q: 'Which is a business benefit of reducing waste in production?',
          options: [
            'Higher material costs',
            'Lower costs from using fewer raw materials',
            'Increased packaging requirements',
            'A larger carbon footprint',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Waste is purchased material that is never sold, so cutting it lowers cost directly.',
        },
        {
          q: 'Environmental legislation mainly affects businesses by:',
          options: [
            'Removing the need for sustainability',
            'Setting standards they must meet, with penalties for non-compliance',
            'Guaranteeing lower costs',
            'Banning all manufacturing',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Legislation creates mandatory standards, and failure brings fines and reputational damage.',
        },
      ],
    },
    {
      number: 20,
      title: 'Costs, Scale of Production and Break-even Analysis',
      notes: [
        'Fixed costs do not vary with output; variable costs change directly with output; total cost = fixed + variable.',
        'Average cost = total cost ÷ output, which usually falls as output rises because fixed costs are spread.',
        'Economies of scale (purchasing, technical, financial, marketing, managerial) lower unit cost as the firm grows.',
        'Diseconomies of scale (poor communication, low morale, coordination problems) raise unit cost when a firm becomes too large.',
        'Break-even output = fixed costs ÷ (selling price − variable cost per unit); margin of safety = actual output − break-even output.',
      ],
      teach: {
        concept:
          'Break-even is the point where contribution covers fixed costs. Every calculation question really asks how much each unit contributes toward paying those fixed costs.',
        steps: [
          'Separate fixed costs from variable costs before calculating.',
          'Calculate contribution = selling price − variable cost per unit.',
          'Divide fixed costs by contribution, rounding up to whole units.',
          'Use the new contribution to show how a cost change moves break-even.',
        ],
        example:
          'Fixed costs $18,000, price $600 and variable cost $240 give contribution $360 and break-even 50 tables. If variable cost falls to $210, contribution is $390 and break-even drops to 46.',
        mistake:
          'Dividing fixed costs by the selling price. You must divide by contribution, not revenue per unit.',
      },
      mcqs: [
        {
          q: 'Which of these is a fixed cost for a factory?',
          options: ['Raw materials', 'Packaging', 'Factory rent', 'Piece-rate wages'],
          answer: 2,
          difficulty: 'easy',
          explanation: 'Rent is paid whatever the output level, so it is fixed in the short term.',
        },
        {
          q: 'Fixed costs are $6,000, selling price is $20 and variable cost per unit is $8. What is the break-even output?',
          options: ['300 units', '500 units', '750 units', '1,000 units'],
          answer: 1,
          difficulty: 'medium',
          explanation: 'Break-even = 6,000 ÷ (20 − 8) = 6,000 ÷ 12 = 500 units.',
        },
        {
          q: 'Which is an example of an economy of scale?',
          options: [
            'Poor communication in a very large firm',
            'Bulk buying discounts lowering unit cost',
            'Low morale among workers',
            'Coordinating many departments',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Purchasing in bulk lowers the cost of materials per unit as output grows.',
        },
        {
          q: 'Margin of safety is:',
          options: [
            'Fixed costs divided by contribution',
            'Actual sales minus break-even sales',
            'Total revenue minus total cost',
            'The selling price minus variable cost',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'It measures how far sales can fall before the business makes a loss.',
        },
      ],
    },
    {
      number: 21,
      title: 'Quality of Goods and Services',
      notes: [
        'Quality means meeting customer expectations consistently; poor quality brings returns, complaints, recalls and lost reputation.',
        'Quality control inspects finished output and rejects faults at the end of production.',
        'Quality assurance builds standards into every stage, preventing faults rather than detecting them.',
        'Total Quality Management (TQM) makes every worker responsible for zero defects and continuous improvement.',
        'Quality systems raise costs but reduce waste, returns and warranty claims, and support premium pricing.',
      ],
      teach: {
        concept:
          'The difference between control and assurance is where the check sits: at the end, or in every step. Prevention is usually cheaper than correction.',
        steps: [
          'Identify the quality problem in the case — faults, returns or complaints.',
          'Choose control, assurance or TQM and say where the check happens.',
          'Explain the effect on cost, reputation or price.',
          'Evaluate the training and time cost against the savings from fewer faults.',
        ],
        example:
          'Scratched furniture reaching customers suggests quality control is too late, so building checks into assembly would catch faults before delivery.',
        mistake:
          'Claiming quality control improves quality. It only finds and rejects defects that already exist.',
      },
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
            'TQM creates a culture of continuous improvement and zero defects across the workforce.',
        },
        {
          q: 'Poor quality is costly to a business because it leads to:',
          options: [
            'Higher prices charged to customers',
            'Returns, warranty claims and damage to reputation',
            'Lower staff training needs',
            'Reduced need for quality systems',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Faulty goods must be replaced or refunded, and repeat customers are lost.',
        },
        {
          q: 'The main cost of a comprehensive quality system is:',
          options: [
            'Lower selling prices',
            'Time and money spent on training, checks and standards',
            'Reduced customer satisfaction',
            'Higher rates of waste',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'Quality requires investment, but it usually repays itself through fewer failures.',
        },
      ],
    },
    {
      number: 22,
      title: 'Location Decisions',
      notes: [
        'Manufacturers weigh proximity to raw materials, labour costs and skills, transport links, power and land cost.',
        'Retailers prioritise footfall, parking, competition and rent; service firms value customer proximity and good infrastructure.',
        'International location considers labour costs, tariffs, exchange rates, government grants and political stability.',
        'Relocation can cut costs but risks losing skilled staff, customers and local reputation.',
        'A cheap site with no customers is a false economy; location must be judged on revenue as well as cost.',
      ],
      teach: {
        concept:
          'Location is a revenue decision as much as a cost decision. Every factor should be linked either to what the site costs or to what it can sell.',
        steps: [
          'Group factors into cost factors and revenue factors.',
          'Apply the relevant ones to the sector: manufacturer, retailer or service.',
          'Explain the consequence of each factor for cost or sales.',
          'Recommend with a judgement that weighs rent against footfall or access.',
        ],
        example:
          'An out-of-town industrial unit is cheap and has space for machinery, but loses passing trade — acceptable only if online or contract sales replace it.',
        mistake:
          'Choosing the cheapest site without checking where the customers are. Rent saved can be smaller than sales lost.',
      },
      mcqs: [
        {
          q: 'Which factor matters most to a retailer choosing a shop location?',
          options: [
            'Proximity to raw materials',
            'Customer footfall',
            'Access to a port',
            'Space for heavy machinery',
          ],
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
        {
          q: 'A main risk of relocating far from current premises is:',
          options: [
            'Cheaper rent',
            'Loss of skilled staff who cannot travel',
            'A larger customer base automatically',
            'Lower transport costs',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Existing employees may be unwilling or unable to travel, so skills and experience are lost.',
        },
        {
          q: 'A cheap location with poor transport links is a false economy because:',
          options: [
            'Rent always rises over time',
            'Lost sales and higher delivery costs may exceed the rent saved',
            'It increases the number of customers',
            'It always breaks employment law',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'Location must be judged on total cost and revenue, not rent alone.',
        },
      ],
    },
  ],
};