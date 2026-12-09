import type { UnitSeed } from './types';

export const businessUnit5: UnitSeed = {
  unit: 5,
  title: 'Unit 5 · Financial Information',
  overview:
    'Where finance comes from, why cash matters more than profit, and how the income statement, statement of financial position and ratios reveal performance.',
  objectives: [
    'Choose and justify appropriate sources of finance.',
    'Calculate net cash flow, closing balances and profit figures.',
    'Interpret the statement of financial position and key ratios.',
  ],
  examTip:
    'Never leave a ratio as a bare number. Compare it with a benchmark and say what it means for the business.',
  chapters: [
    {
      number: 23,
      title: 'Business Finance',
      notes: [
        'Finance is needed for start-up capital, working capital and expansion.',
        'Internal sources — retained profit, sale of assets, reduced inventory — carry no interest but are limited in size.',
        'External sources include bank loans, overdrafts, trade credit, leasing, hire purchase, share issues, microfinance and crowdfunding.',
        'Short-term needs suit overdrafts, trade credit and factoring; long-term assets suit loans, share issues or leasing.',
        'The choice depends on amount, time period, cost of interest and whether the owner wants to keep control.',
      ],
      teach: {
        concept:
          'Match the finance to the need. The life of the finance should match the life of the asset, and the cost must be affordable from the cash the asset generates.',
        steps: [
          'Identify the need: start-up, working capital or long-term expansion.',
          'Choose internal or external finance and say why.',
          'Match the term of the finance to the life of the asset.',
          'Weigh interest cost against loss of control or ownership.',
        ],
        example:
          'A $250,000 production kitchen is a long-term asset, so a five-year loan spreads the cost and preserves ownership, whereas an overdraft is repayable on demand.',
        mistake:
          'Funding a long-term asset with an overdraft. It is repayable on demand and far riskier than a loan.',
      },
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
        {
          q: 'Which source is most suitable for a short-term cash shortage?',
          options: [
            'A ten-year bank loan',
            'An overdraft',
            'Issuing new shares',
            'Selling a factory building',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'An overdraft covers a temporary gap and is repaid as cash comes in.',
        },
        {
          q: 'A long-term loan is normally the best match for:',
          options: [
            "Paying this month's wages",
            'Buying machinery that will be used for many years',
            'Buying raw materials for one order',
            'Covering a temporary seasonal dip',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Spreading repayment over the life of the asset keeps cash flow manageable.',
        },
      ],
    },
    {
      number: 24,
      title: 'Cash Flow Forecasts',
      notes: [
        'A cash flow forecast estimates cash inflows and outflows month by month to predict the bank balance.',
        'Net cash flow = inflows − outflows; closing balance = opening balance + net cash flow.',
        'Cash is not profit: a profitable firm can fail if it runs out of cash when payments fall due.',
        'Forecasts help plan overdrafts, negotiate credit terms and time major payments.',
        'Forecasts are estimates and can be wrong if sales, costs or debtor payment behaviour change.',
      ],
      teach: {
        concept:
          'Cash flow is about timing. Profit records a sale when it happens; cash arrives when the customer pays, and that gap is where businesses fail.',
        steps: [
          'List inflows and outflows for the period, including loan receipts and repayments.',
          'Calculate net cash flow for each month.',
          "Carry the closing balance forward as next month's opening balance.",
          'If the balance turns negative, recommend a specific fix: overdraft, shorter credit terms or delaying payments.',
        ],
        example:
          'A bakery selling $40,000 of cakes on 60-day credit records profit now but may have no cash for wages this month, which is exactly why the forecast matters.',
        mistake:
          'Treating healthy profit as proof of healthy cash. Timing, not profit, decides whether bills can be paid.',
      },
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
          q: 'Opening balance $5,000, inflows $12,000, outflows $9,000. The closing balance is:',
          options: ['$3,000', '$8,000', '$17,000', '$26,000'],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Net cash flow = 12,000 − 9,000 = $3,000, so closing = 5,000 + 3,000 = $8,000.',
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
        {
          q: 'A cash flow forecast is most useful for:',
          options: [
            "Calculating the year's profit precisely",
            'Planning when an overdraft will be needed',
            'Setting the selling price',
            'Valuing the business',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Seeing future balances shows when cash will be short, allowing credit to be arranged in advance.',
        },
      ],
    },
    {
      number: 25,
      title: 'Profit and Loss',
      notes: [
        'The income statement measures trading performance over a period such as a year.',
        'Gross profit = revenue − cost of sales.',
        'Profit for the year = gross profit − expenses, where expenses are overheads such as rent, wages and advertising.',
        'Retained profit = profit for the year − dividends and tax, and it funds reinvestment.',
        'Profit can be improved by raising revenue, cutting cost of sales or reducing overheads.',
      ],
      teach: {
        concept:
          'The income statement builds profit in layers. Each layer shows where money goes, so a fall in profit can be traced to sales, direct costs or overheads.',
        steps: [
          'Start with revenue and subtract cost of sales for gross profit.',
          'Subtract expenses for profit for the year.',
          'Subtract dividends and tax for retained profit.',
          'Diagnose a profit change by comparing each layer, not blaming sales alone.',
        ],
        example:
          'Revenue $480,000 with cost of sales $300,000 gives gross profit $180,000. Expenses of $140,000 leave profit for the year of $40,000.',
        mistake:
          'Putting overheads into cost of sales. Rent and administration are expenses, not direct production costs.',
      },
      mcqs: [
        {
          q: 'Gross profit is:',
          options: [
            'Revenue minus cost of sales',
            'Revenue minus all expenses',
            'Total assets minus liabilities',
            'Revenue plus other income',
          ],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Gross profit ignores overheads such as rent, which are deducted later.',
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
            'It is the part of profit not distributed, available for reinvestment.',
        },
        {
          q: 'Which of these improves profit without raising prices?',
          options: [
            'Reducing waste and cost of sales',
            'Increasing the dividend',
            'Borrowing a larger loan',
            'Extending credit terms to customers',
          ],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Lower cost of sales raises gross profit from the same revenue.',
        },
      ],
    },
    {
      number: 26,
      title: 'Statement of Financial Position',
      notes: [
        'The statement of financial position is a snapshot of assets, liabilities and equity on one date.',
        'Non-current assets are used for more than a year (machinery, buildings); current assets include cash, inventory and receivables.',
        'Current liabilities are due within a year (payables, overdraft); non-current liabilities are long-term loans.',
        "Equity = total assets − total liabilities, representing shareholders' funds.",
        'The statement reveals liquidity and gearing, but only at a single point in time.',
      ],
      teach: {
        concept:
          'Where the income statement measures a period, the statement of financial position freezes one day. It shows what the business owns, what it owes and how much funding comes from shareholders.',
        steps: [
          'Classify each item as current or non-current, asset or liability.',
          'Add assets and liabilities separately.',
          'Subtract liabilities from assets to check equity.',
          'Use the current items to judge liquidity.',
        ],
        example:
          'Machinery is a non-current asset, inventory a current asset, a supplier invoice a current liability and a ten-year loan a non-current liability.',
        mistake:
          'Calling a long-term loan a current liability. It is non-current because it is not due within a year.',
      },
      mcqs: [
        {
          q: 'Which is a current liability?',
          options: [
            'A ten-year bank loan',
            'Trade payables owed to suppliers',
            'Factory machinery',
            'Inventory',
          ],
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
        {
          q: 'Equity is calculated as:',
          options: [
            'Total assets minus total liabilities',
            'Total assets plus total liabilities',
            'Current assets minus current liabilities',
            'Revenue minus expenses',
          ],
          answer: 0,
          difficulty: 'medium',
          explanation:
            "Equity is the owners' stake: what is left of the assets once all liabilities are deducted.",
        },
        {
          q: 'The statement of financial position differs from the income statement because it:',
          options: [
            'Covers a full year of trading',
            'Shows the position on a single date',
            'Shows only cash movements',
            'Calculates gross profit',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation: 'It is a snapshot at one date rather than a record of a period.',
        },
      ],
    },
    {
      number: 27,
      title: 'Analysis of Accounts',
      notes: [
        'Gross profit margin = gross profit ÷ revenue × 100; it shows pricing and direct cost control.',
        'Profit margin = profit for the year ÷ revenue × 100; it shows efficiency after overheads.',
        'ROCE = net profit ÷ capital employed × 100; it shows the return on the money invested.',
        'Current ratio = current assets ÷ current liabilities (ideal 1.5 to 2.0); acid-test ratio removes inventory (ideal 1.0 or above).',
        'Ratios are meaningful only in comparison — with last year, competitors or the industry — and they rely on historic data.',
      ],
      teach: {
        concept:
          'A ratio on its own means nothing. Marks come from the comparison and interpretation: better or worse than a benchmark, and what that implies for the business.',
        steps: [
          'Quote the formula before substituting figures.',
          'Calculate accurately and label the unit (per cent or ratio).',
          'Compare with a benchmark: previous year, competitor or ideal range.',
          'Explain the implication and one limitation of the comparison.',
        ],
        example:
          'Sunrise has gross margin 37.5% and profit margin 8.3%, with current ratio 1.57 but acid-test 0.91 because $46,000 sits in inventory — profitable, but dependent on selling stock.',
        mistake:
          'Judging a ratio as good or bad without a comparison. 0.91 is only alarming relative to the 1.0 benchmark.',
      },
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
          q: 'ROCE measures:',
          options: [
            'How quickly stock is sold',
            'The return earned on the money invested in the business',
            'The proportion of sales that is profit',
            'The amount owed to suppliers',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Return on capital employed compares profit with the capital used to generate it.',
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
};