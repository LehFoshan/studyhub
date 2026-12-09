import type { UnitSeed } from './types';

export const businessUnit6: UnitSeed = {
  unit: 6,
  title: 'Unit 6 · External Influences',
  overview:
    'How government policy, global trade, environmental pressure and ethical expectations shape business decisions.',
  objectives: [
    'Explain how economic policy and the business cycle affect costs and demand.',
    'Analyse protectionism, multinationals and exchange-rate movements.',
    'Weigh environmental and ethical responsibilities against commercial pressures.',
  ],
  examTip:
    'Trade and policy answers must identify who gains and who loses, then judge the effect for this specific business.',
  chapters: [
    {
      number: 28,
      title: 'Economic Issues',
      notes: [
        'Government objectives are low inflation, low unemployment, economic growth and a stable balance of payments.',
        'The business cycle moves through growth, boom, recession and slump, changing demand and confidence.',
        'Fiscal policy changes taxes and government spending; monetary policy changes interest rates and the money supply.',
        'Supply-side policies improve training, infrastructure and competition, raising long-term capacity.',
        "Interest rates affect both a business's borrowing costs and its customers' spending power.",
      ],
      teach: {
        concept:
          "Macroeconomic policy reaches businesses through two channels: their own cost of borrowing and their customers' ability to spend. Strong answers trace one channel precisely.",
        steps: [
          'Identify the policy or economic change in the case.',
          "Trace the effect on the business's costs OR on its customers' demand.",
          'Explain the consequence for sales, margin or investment plans.',
          'Evaluate which effect is larger for this business.',
        ],
        example:
          "A rise in interest rates makes a planned expansion loan more expensive and reduces customers' disposable income, so a luxury goods firm may delay building.",
        mistake:
          "Describing government policy in general without linking it to the business's costs, prices or demand.",
      },
      mcqs: [
        {
          q: 'Fiscal policy involves changing:',
          options: [
            'Interest rates',
            'Taxes and government spending',
            'Exchange rates',
            'Import quotas',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            "Fiscal policy is the government's use of taxation and spending to influence demand.",
        },
        {
          q: 'During a recession, businesses are most likely to face:',
          options: [
            'Rising demand and falling costs',
            'Falling demand and lower consumer confidence',
            'Guaranteed profit growth',
            'Lower unemployment',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Recessions reduce incomes and confidence, so customers spend less.',
        },
        {
          q: 'A government raising interest rates is using:',
          options: ['Fiscal policy', 'Monetary policy', 'Supply-side policy', 'Trade policy'],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'Interest rates are set through monetary policy, usually by the central bank.',
        },
        {
          q: 'Supply-side policies aim mainly to:',
          options: [
            'Reduce consumer spending',
            "Raise the economy's productive capacity through training and infrastructure",
            'Increase import tariffs',
            'Control prices directly',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'They improve the quantity and quality of factors of production over the long term.',
        },
      ],
    },
    {
      number: 29,
      title: 'Business and the International Economy',
      notes: [
        'Globalisation increases international trade, investment, competition and consumer choice.',
        'Free trade lowers prices and widens markets; protectionism shields domestic producers.',
        'Tariffs are taxes on imports; quotas are physical limits on the quantity imported.',
        'Multinational companies operate facilities in more than one country, bringing jobs and technology but also profit repatriation and pressure on local firms.',
        'Appreciation makes exports dearer and imports cheaper; depreciation makes exports cheaper but imports dearer.',
      ],
      teach: {
        concept:
          'International trade changes who a business competes with. Every question can be answered by asking who gains: domestic producers, consumers, the host country or the multinational.',
        steps: [
          'Identify the trade measure or international change.',
          'State the effect on price and quantity for imports or exports.',
          'Identify who gains and who loses — consumers, producers or government.',
          'Evaluate for this business, depending on whether it buys or sells abroad.',
        ],
        example:
          'A 15% tariff on imported panels raises their price, protecting local manufacturers and raising revenue, but consumers pay more and exporters lose volume.',
        mistake:
          'Confusing tariffs and quotas. A tariff works through price; a quota caps quantity directly.',
      },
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
          explanation: 'A quota caps volume directly; a tariff works through price.',
        },
        {
          q: 'A benefit to a host country of an MNC setting up is:',
          options: [
            'Profits sent back to the home country',
            'New jobs and technology transfer',
            'Closure of local competitors',
            'Higher import tariffs',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Jobs, tax revenue and skills transfer are the standard host-country benefits.',
        },
        {
          q: "If a country's currency appreciates, its exports usually:",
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
      ],
    },
    {
      number: 30,
      title: 'Business and the Environment',
      notes: [
        'Business activity creates externalities: social costs such as pollution and social benefits such as jobs.',
        'These costs fall on society rather than the business, so markets alone do not price them.',
        'Sustainable development meets present needs without damaging future generations.',
        'Environmental legislation and pressure groups force firms to reduce damage, raising costs but limiting fines and boycotts.',
        'Green policies can lower energy and waste costs and support premium pricing, but often increase short-term investment.',
      ],
      teach: {
        concept:
          'Environmental questions are externality questions. Explain who bears the cost, then show what the business gains and loses by reducing it.',
        steps: [
          'Name the specific externality and who bears it.',
          'Explain the business cost of reducing it.',
          'Explain the business benefit: legislation, reputation, cost saving.',
          "Evaluate against the firm's market and the strength of pressure.",
        ],
        example:
          'Chemical waste in a river is a social cost borne by residents, but for a renewable-energy brand the reputational cost of being caught is far higher than a treatment plant.',
        mistake:
          'Calling pollution a private cost. It is external because the firm does not pay for the damage by default.',
      },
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
          q: 'Sustainable development means meeting present needs:',
          options: [
            'At the lowest possible cost',
            'Without compromising the ability of future generations to meet theirs',
            'By using only renewable energy',
            'Without any government regulation',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'It balances present production against the resources left for the future.',
        },
        {
          q: 'Which is a likely cost to a business of complying with environmental law?',
          options: [
            'Lower energy bills automatically',
            'Investment in cleaner equipment and monitoring',
            'Higher sales guaranteed',
            'Reduced need for staff training',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Compliance requires capital spending and ongoing monitoring, adding to costs.',
        },
        {
          q: 'A business might invest in green production because it:',
          options: [
            'Has no effect on costs',
            'Lowers energy and waste costs and protects its reputation',
            'Removes the need for marketing',
            'Guarantees lower taxes',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Efficiency savings and brand protection are the main commercial arguments.',
        },
      ],
    },
    {
      number: 31,
      title: 'Business and Ethical Issues and Pressure Groups',
      notes: [
        'Ethical behaviour goes beyond legal minimums: fair pay, honest advertising, safe products and responsible sourcing.',
        'Pressure groups campaign to change business behaviour through publicity, lobbying, boycotts and direct action.',
        'Ethical sourcing and fair trade raise costs but protect reputation and can justify higher prices.',
        'Unethical behaviour risks fines, boycotts, higher staff turnover and lasting reputational damage.',
        'Ethics and profit can conflict in the short term while aligning in the long term through trust and brand value.',
      ],
      teach: {
        concept:
          'Ethics is a long-term commercial argument as well as a moral one. Marks come from weighing the immediate cost against reputational, legal and staffing consequences.',
        steps: [
          'Identify the ethical issue and who is affected.',
          'Explain the cost of acting ethically.',
          'Explain the benefit: reputation, loyalty, avoiding legal action.',
          'Evaluate with a clear judgement about long-term value.',
        ],
        example:
          'Paying more for certified cocoa raises cost per bar, but it protects a chocolate brand from a supply-chain scandal that could destroy far more value than the premium costs.',
        mistake:
          'Assuming ethical behaviour always reduces profit. Boycotts, fines and staff losses can cost far more.',
      },
      mcqs: [
        {
          q: 'Ethical behaviour by a business means:',
          options: [
            'Doing only what is legally required',
            'Going beyond legal minimums to act fairly and honestly',
            'Maximising profit for shareholders',
            'Avoiding all contact with pressure groups',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'Ethics involves voluntary standards such as fair pay, honest advertising and responsible sourcing.',
        },
        {
          q: 'Which is a common method used by pressure groups?',
          options: [
            'Setting interest rates',
            'Organising boycotts and negative publicity',
            'Auditing company accounts',
            'Issuing business licences',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Boycotts, lobbying, publicity campaigns and direct action are standard pressure-group tactics.',
        },
        {
          q: 'Fair trade certification typically:',
          options: [
            'Lowers costs for the producer',
            'Guarantees minimum prices and better conditions for producers',
            'Removes the need for market research',
            'Increases tariffs on imports',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Fair trade sets minimum prices and requires decent working conditions.',
        },
        {
          q: 'A long-term benefit of ethical sourcing is that it:',
          options: [
            'Reduces the price customers pay',
            'Protects the brand from boycotts and reputational damage',
            'Removes the need for quality control',
            'Increases short-term costs only',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Trust built over time protects sales and can justify premium prices.',
        },
      ],
    },
  ],
};