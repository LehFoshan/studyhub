import type { ScienceUnit } from './science/types';

// Economics — four units, twelve chapters. Each chapter carries a fact bank that
// expands into a full 15-question quiz in ./science/drills.
export const economicsUnits: ScienceUnit[] = [
  {
    title: 'The Basic Economic Problem',
    overview:
      'Scarcity forces choice, and every choice has a cost. This unit supplies the vocabulary used in almost every other economics question.',
    objectives: [
      'Explain scarcity and opportunity cost.',
      'Describe the four factors of production and the three sectors.',
      'Use the production possibility frontier to illustrate choice.',
    ],
    examTip:
      'Define the term, then apply it to the case. A definition alone rarely earns the application mark.',
    chapters: [
      {
        number: 1,
        title: 'Scarcity, Choice and Opportunity Cost',
        notes: [
          'Scarcity means resources are limited but wants are unlimited.',
          'Because of scarcity, every choice means giving something else up.',
          'Opportunity cost is the next best alternative forgone.',
        ],
        facts: [
          { term: 'Scarcity', definition: 'Limited resources against unlimited wants, which forces choice' },
          { term: 'Want', definition: 'A desire for a good or service that is not essential for survival' },
          { term: 'Need', definition: 'Something essential for survival, such as food or shelter' },
          { term: 'Opportunity cost', definition: 'The next best alternative given up when a choice is made' },
          { term: 'Economic good', definition: 'A good that is scarce and therefore has an opportunity cost' },
          { term: 'Free good', definition: 'A good with no opportunity cost because it is not scarce' },
          { term: 'Resource allocation', definition: 'Deciding how scarce resources are shared among competing uses' },
        ],
        mcqs: [
          {
            q: 'Opportunity cost is best defined as:',
            options: ['The next best alternative forgone', 'The money paid for a good', 'The total cost of production', 'The tax on a purchase'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Choosing one option means losing the next best alternative, which is the opportunity cost.',
          },
          {
            q: 'Why does scarcity force choices?',
            options: ['Because wants exceed available resources', 'Because prices are always falling', 'Because governments set all prices', 'Because money does not exist'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Resources are limited while wants are unlimited, so choices must be made.',
          },
        ],
      },
      {
        number: 2,
        title: 'Factors of Production and Sectors',
        notes: [
          'The four factors are land, labour, capital and enterprise.',
          'Primary extracts, secondary manufactures and tertiary provides services.',
          'Each factor of production earns a different reward, such as wages for labour.',
        ],
        facts: [
          { term: 'Land', definition: 'Natural resources used in production, earning rent as a reward' },
          { term: 'Labour', definition: 'Human effort used in production, earning wages as a reward' },
          { term: 'Capital', definition: 'Man-made resources used to produce other goods, earning interest' },
          { term: 'Enterprise', definition: 'The risk-taking and organising of production, earning profit' },
          { term: 'Primary sector', definition: 'Activities that extract raw materials, such as farming and mining' },
          { term: 'Secondary sector', definition: 'Activities that manufacture or process raw materials into goods' },
          { term: 'Tertiary sector', definition: 'Activities that provide services, such as retail and banking' },
        ],
        mcqs: [
          {
            q: 'Which factor of production earns profit?',
            options: ['Enterprise', 'Land', 'Labour', 'Capital'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The entrepreneur takes the risk and is rewarded with profit.',
          },
          {
            q: 'A factory that turns cotton into shirts operates in the:',
            options: ['Secondary sector', 'Primary sector', 'Tertiary sector', 'Quaternary sector'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Manufacturing processed raw materials into goods is secondary sector activity.',
          },
        ],
      },
      {
        number: 3,
        title: 'Specialisation and Production Possibility',
        notes: [
          'Specialisation means concentrating on one task or product where a producer is most efficient.',
          'Division of labour splits a job into tasks, raising output per worker.',
          'The production possibility frontier shows the trade-off between two goods.',
        ],
        facts: [
          { term: 'Specialisation', definition: 'Concentrating production on the goods or tasks a producer does best' },
          { term: 'Division of labour', definition: 'Splitting production into separate tasks done by different workers' },
          { term: 'Production possibility frontier', definition: 'A curve showing the maximum combinations of two goods an economy can produce' },
          { term: 'Efficiency', definition: 'Producing the maximum output from a given set of resources' },
          { term: 'Trade', definition: 'The exchange of goods and services between parties' },
          { term: 'Exchange', definition: 'Giving one good or service in return for another' },
          { term: 'Productivity', definition: 'Output produced per unit of input, such as per worker hour' },
        ],
        mcqs: [
          {
            q: 'A point inside the production possibility frontier means:',
            options: ['Resources are not fully used', 'The economy is fully efficient', 'Production is impossible', 'There is no scarcity'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Points inside the curve show unemployed resources, so output could be increased.',
          },
          {
            q: 'Division of labour usually increases productivity because:',
            options: ['Workers repeat tasks and become quicker', 'It removes the need for capital', 'It lowers all prices', 'It reduces total output'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Repeating a single task builds skill and speed, raising output per worker.',
          },
        ],
      },
    ],
  },
  {
    title: 'Markets and Prices',
    overview:
      'Demand, supply and the price the two settle on. Learn the shift factors, not just the shape of the curves.',
    objectives: [
      'Explain the law of demand and the law of supply.',
      'Distinguish a movement along a curve from a shift of the curve.',
      'Identify equilibrium price and interpret elasticity.',
    ],
    examTip:
      'Say whether demand or supply changes and whether that is a shift or a movement. Mixing the two loses the analysis mark.',
    chapters: [
      {
        number: 4,
        title: 'Demand',
        notes: [
          'Demand is the quantity consumers are willing and able to buy at a given price.',
          'The law of demand: as price rises, quantity demanded falls.',
          'Income, tastes, population and substitute prices shift the demand curve.',
        ],
        facts: [
          { term: 'Demand', definition: 'The quantity consumers will buy at a given price' },
          { term: 'Law of demand', definition: 'As price rises, quantity demanded falls, other things equal' },
          { term: 'Demand curve', definition: 'A downward-sloping line showing quantity demanded at each price' },
          { term: 'Substitute', definition: 'An alternative good a consumer can switch to' },
          { term: 'Complement', definition: 'A good used together with another, such as printer and ink' },
          { term: 'Normal good', definition: 'A good whose demand rises when consumers’ income rises' },
          { term: 'Inferior good', definition: 'A good whose demand falls when consumers’ income rises' },
        ],
        mcqs: [
          {
            q: 'An increase in consumers\' income would most likely:',
            options: ['Shift demand for a normal good to the right', 'Shift demand for a normal good to the left', 'Cause a movement along the curve', 'Have no effect on demand'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Higher income raises demand for normal goods, shifting the curve right.',
          },
          {
            q: 'A fall in the price of a substitute good will:',
            options: ['Reduce demand for the original good', 'Increase demand for the original good', 'Increase its supply', 'Leave demand unchanged'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Consumers switch to the cheaper substitute, so demand for the original falls.',
          },
        ],
      },
      {
        number: 5,
        title: 'Supply',
        notes: [
          'Supply is the quantity producers are willing to sell at a given price.',
          'The law of supply: as price rises, quantity supplied increases.',
          'Production costs, technology, taxes and subsidies shift the supply curve.',
        ],
        facts: [
          { term: 'Supply', definition: 'The quantity producers will sell at a given price' },
          { term: 'Law of supply', definition: 'As price rises, quantity supplied increases, other things equal' },
          { term: 'Supply curve', definition: 'An upward-sloping line showing quantity supplied at each price' },
          { term: 'Cost of production', definition: 'The expenses of making a good, which affect supply' },
          { term: 'Subsidy', definition: 'A government payment to producers that lowers their costs' },
          { term: 'Indirect tax', definition: 'A tax on spending, such as on fuel, that raises production costs' },
          { term: 'Producer surplus', definition: 'The difference between the price received and the lowest acceptable price' },
        ],
        mcqs: [
          {
            q: 'A government subsidy to producers will:',
            options: ['Shift supply to the right', 'Shift supply to the left', 'Raise the tax on the good', 'Reduce quantity supplied'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A subsidy lowers production costs, so producers supply more at each price.',
          },
          {
            q: 'An increase in the cost of raw materials would:',
            options: ['Reduce supply', 'Increase supply', 'Increase demand', 'Leave supply unchanged'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Higher costs reduce profitability, so less is supplied at each price.',
          },
        ],
      },
      {
        number: 6,
        title: 'Equilibrium and Elasticity',
        notes: [
          'Equilibrium price is where quantity demanded equals quantity supplied.',
          'Above equilibrium there is excess supply; below it there is excess demand.',
          'Price elasticity of demand measures how responsive demand is to a price change.',
        ],
        facts: [
          { term: 'Equilibrium price', definition: 'The price where quantity demanded equals quantity supplied' },
          { term: 'Excess demand', definition: 'A shortage where quantity demanded exceeds quantity supplied' },
          { term: 'Excess supply', definition: 'A surplus where quantity supplied exceeds quantity demanded' },
          { term: 'Price elasticity of demand', definition: 'The responsiveness of quantity demanded to a change in price' },
          { term: 'Elastic demand', definition: 'Demand that changes proportionally more than the price' },
          { term: 'Inelastic demand', definition: 'Demand that changes proportionally less than the price' },
          { term: 'Market clearing', definition: 'Prices adjusting until all goods produced are sold' },
        ],
        mcqs: [
          {
            q: 'If the price is set above equilibrium there will be:',
            options: ['Excess supply', 'Excess demand', 'Market clearing', 'No change'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'At a high price, quantity supplied exceeds quantity demanded, creating a surplus.',
          },
          {
            q: 'Demand for a necessity such as tap water is usually:',
            options: ['Price inelastic', 'Price elastic', 'Perfectly elastic', 'Unrelated to price'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'People buy necessary goods regardless of price changes, so demand is inelastic.',
          },
        ],
      },
    ],
  },
  {
    title: 'Market Failure and Government',
    overview:
      'When markets produce the wrong amount, or the wrong people get the goods. Then what a government can do about it.',
    objectives: [
      'Explain externalities and public goods.',
      'Describe how taxes, subsidies and regulation correct market failure.',
      'State the main macroeconomic objectives.',
    ],
    examTip:
      'Always say who bears the cost or receives the benefit. Externalities are about third parties, not the buyer and seller.',
    chapters: [
      {
        number: 7,
        title: 'Market Failure and Externalities',
        notes: [
          'Market failure occurs when the market produces an inefficient allocation of resources.',
          'An externality is a cost or benefit falling on a third party.',
          'Public goods are non-excludable and non-rival, so markets under-provide them.',
        ],
        facts: [
          { term: 'Market failure', definition: 'When the market produces an inefficient allocation of resources' },
          { term: 'Externality', definition: 'A cost or benefit of production or consumption falling on a third party' },
          { term: 'Negative externality', definition: 'A harmful side effect, such as pollution from a factory' },
          { term: 'Positive externality', definition: 'A beneficial side effect, such as vaccination protecting others' },
          { term: 'Merit good', definition: 'A good whose benefits society undervalues, so it is under-consumed' },
          { term: 'Demerit good', definition: 'A good whose harms society underestimates, so it is over-consumed' },
          { term: 'Public good', definition: 'A good that is non-excludable and non-rival, such as street lighting' },
        ],
        mcqs: [
          {
            q: 'A factory polluting a river is an example of:',
            options: ['A negative externality', 'A positive externality', 'A merit good', 'A public good'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The pollution harms third parties who are not part of the transaction.',
          },
          {
            q: 'Public goods are under-provided by markets because they are:',
            options: ['Non-excludable and non-rival', 'Too expensive to make', 'Always illegal', 'Only sold abroad'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Because non-payers cannot be excluded, firms cannot charge, so they under-provide.',
          },
        ],
      },
      {
        number: 8,
        title: 'Government Intervention',
        notes: [
          'Taxes raise costs and reduce consumption of demerit goods.',
          'Subsidies lower costs and increase provision of merit goods.',
          'Maximum and minimum prices deliberately move the market away from equilibrium.',
        ],
        facts: [
          { term: 'Taxation', definition: 'A compulsory charge on income, goods or profits that raises revenue' },
          { term: 'Subsidy', definition: 'A government payment to producers to lower costs and increase supply' },
          { term: 'Regulation', definition: 'Rules and laws controlling how markets behave' },
          { term: 'Maximum price', definition: 'A price ceiling set below equilibrium to protect consumers' },
          { term: 'Minimum price', definition: 'A price floor set above equilibrium to protect producers' },
          { term: 'Nationalisation', definition: 'Government ownership of an industry' },
          { term: 'Privatisation', definition: 'Selling government-owned assets to the private sector' },
        ],
        mcqs: [
          {
            q: 'A tax on cigarettes is intended mainly to:',
            options: ['Reduce consumption of a demerit good', 'Increase supply of cigarettes', 'Lower producer costs', 'Subsidise smokers'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The tax raises the price, discouraging consumption of a demerit good.',
          },
          {
            q: 'A maximum price set below equilibrium will cause:',
            options: ['Excess demand', 'Excess supply', 'No effect', 'Market clearing'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A price ceiling below equilibrium means demand exceeds supply, creating a shortage.',
          },
        ],
      },
      {
        number: 9,
        title: 'Macroeconomic Objectives',
        notes: [
          'Governments aim for growth, full employment, stable prices and a balanced balance of payments.',
          'Fiscal policy uses taxation and government spending.',
          'Monetary policy uses interest rates and the money supply.',
        ],
        facts: [
          { term: 'Economic growth', definition: 'An increase in the output of an economy over time' },
          { term: 'Full employment', definition: 'A situation where almost everyone willing and able to work has a job' },
          { term: 'Price stability', definition: 'Keeping inflation low and predictable' },
          { term: 'Balance of payments', definition: 'A record of a country’s transactions with the rest of the world' },
          { term: 'Fiscal policy', definition: 'Using taxation and government spending to influence the economy' },
          { term: 'Monetary policy', definition: 'Using interest rates and money supply to influence the economy' },
          { term: 'Redistribution of income', definition: 'Using taxes and benefits to reduce inequality' },
        ],
        mcqs: [
          {
            q: 'Raising interest rates is an example of:',
            options: ['Monetary policy', 'Fiscal policy', 'Supply-side policy', 'Trade policy'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Interest rates are controlled by the central bank, so this is monetary policy.',
          },
          {
            q: 'Which of these is a main macroeconomic objective?',
            options: ['Low unemployment', 'Maximum imports', 'High inflation', 'Reducing output'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Governments aim for low unemployment among other objectives.',
          },
        ],
      },
    ],
  },
  {
    title: 'The Wider Economy',
    overview:
      'Inflation, growth, living standards and trade. These topics carry the longest mark questions, so build clear chains of reasoning.',
    objectives: [
      'Distinguish types of inflation and unemployment.',
      'Interpret GDP and living standards measures.',
      'Explain the effects of trade and globalisation.',
    ],
    examTip:
      'Build a chain: cause, then effect, then consequence. Three linked steps score far better than three separate statements.',
    chapters: [
      {
        number: 10,
        title: 'Inflation and Unemployment',
        notes: [
          'Inflation is a sustained rise in the general price level.',
          'Demand-pull inflation comes from excess demand; cost-push from rising costs.',
          'Unemployment is the share of the labour force without work but actively seeking it.',
        ],
        facts: [
          { term: 'Inflation', definition: 'A sustained rise in the general price level' },
          { term: 'Deflation', definition: 'A sustained fall in the general price level' },
          { term: 'Demand-pull inflation', definition: 'Inflation caused by total demand exceeding total supply' },
          { term: 'Cost-push inflation', definition: 'Inflation caused by rising costs of production' },
          { term: 'Unemployment', definition: 'People without work who are actively seeking it' },
          { term: 'Cyclical unemployment', definition: 'Joblessness caused by a downturn in the economic cycle' },
          { term: 'Structural unemployment', definition: 'Joblessness caused by a permanent change in the structure of an industry' },
        ],
        mcqs: [
          {
            q: 'Inflation caused by rising wages and raw material costs is:',
            options: ['Cost-push inflation', 'Demand-pull inflation', 'Deflation', 'Disinflation'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Higher production costs push up prices, which is cost-push inflation.',
          },
          {
            q: 'Workers losing jobs because a factory closes permanently is best described as:',
            options: ['Structural unemployment', 'Cyclical unemployment', 'Voluntary unemployment', 'Seasonal unemployment'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A permanent change in the industry’s structure causes structural unemployment.',
          },
        ],
      },
      {
        number: 11,
        title: 'Growth and Living Standards',
        notes: [
          'GDP is the total value of goods and services produced in an economy.',
          'GDP per capita divides GDP by population for a rough living standard measure.',
          'Two quarters of falling GDP signals a recession.',
        ],
        facts: [
          { term: 'GDP', definition: 'The total value of goods and services produced in an economy in a period' },
          { term: 'GDP per capita', definition: 'GDP divided by population, a rough measure of living standards' },
          { term: 'Recession', definition: 'Two consecutive quarters of falling GDP' },
          { term: 'Standard of living', definition: 'The level of wealth, comfort and goods available to people' },
          { term: 'Human Development Index', definition: 'A measure combining income, education and life expectancy' },
          { term: 'Productivity', definition: 'Output per unit of input, a key driver of growth' },
          { term: 'Sustainable growth', definition: 'Growth achieved without depleting resources for future generations' },
        ],
        mcqs: [
          {
            q: 'GDP per capita is calculated as:',
            options: ['GDP divided by population', 'GDP multiplied by population', 'Population divided by GDP', 'GDP minus exports'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Dividing national output by population gives output per person.',
          },
          {
            q: 'A recession is usually defined as:',
            options: ['Two consecutive quarters of falling GDP', 'Rising inflation', 'A rise in exports', 'An increase in population'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Two quarters of negative growth is the standard definition of a recession.',
          },
        ],
      },
      {
        number: 12,
        title: 'International Trade and Globalisation',
        notes: [
          'Exports are sold abroad; imports are bought from abroad.',
          'A tariff is a tax on imports; a quota limits the quantity imported.',
          'Globalisation increases the connection between national economies.',
        ],
        facts: [
          { term: 'Exports', definition: 'Goods and services sold to other countries' },
          { term: 'Imports', definition: 'Goods and services bought from other countries' },
          { term: 'Balance of trade', definition: 'The difference between the value of exports and imports' },
          { term: 'Tariff', definition: 'A tax charged on imported goods' },
          { term: 'Quota', definition: 'A limit on the quantity of a good that can be imported' },
          { term: 'Exchange rate', definition: 'The value of one currency expressed in another currency' },
          { term: 'Globalisation', definition: 'The growing interconnection of world economies and markets' },
        ],
        mcqs: [
          {
            q: 'A tariff is best described as:',
            options: ['A tax on imports', 'A limit on imports', 'A payment to exporters', 'An exchange rate'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A tariff raises the price of imported goods by taxing them.',
          },
          {
            q: 'A country\'s balance of trade is the difference between:',
            options: ['Export value and import value', 'Tax revenue and spending', 'Income and consumption', 'GDP and population'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The balance of trade compares the value of exports with the value of imports.',
          },
        ],
      },
    ],
  },
];