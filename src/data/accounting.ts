import type { ScienceUnit } from './science/types';

// Accounting — four units, twelve chapters, each with its own fact bank.
// Every chapter expands into a full 15-question quiz in ./science/drills.
export const accountingUnits: ScienceUnit[] = [
  {
    title: 'The Accounting Equation and Double Entry',
    overview:
      'Bookkeeping rests on one idea: everything a business owns is funded either by what it owes or by the owner\u2019s capital. Learn to record every transaction so the records always stay in balance.',
    objectives: [
      'Apply the accounting equation to new transactions.',
      'Record transactions using double-entry rules.',
      'Move entries through the books of prime entry and ledgers.',
    ],
    examTip:
      'Before writing any entry, ask two questions: which two accounts move, and in which direction? If both answers fit the double-entry rules, the records stay in balance.',
    chapters: [
      {
        number: 1,
        title: 'The Accounting Equation',
        notes: [
          'Assets = Liabilities + Equity (Capital) is the foundation of every set of accounts.',
          'Assets are resources the business owns or controls; liabilities are amounts it owes to outsiders.',
          'Capital is the owner\u2019s stake in the business \u2014 what would remain if all liabilities were paid.',
        ],
        facts: [
          { term: 'Assets', definition: 'Resources a business owns or controls that have value' },
          { term: 'Liabilities', definition: 'Amounts a business owes to outside parties' },
          { term: 'Capital', definition: 'The owner\u2019s investment and stake in the business' },
          { term: 'Current asset', definition: 'An asset expected to be used or turned into cash within a year' },
          { term: 'Non-current asset', definition: 'A long-term asset held for use in the business rather than resale' },
          { term: 'Current liability', definition: 'A debt due to be paid within a year' },
          { term: 'Drawings', definition: 'Money or goods taken out of the business by the owner for personal use' },
        ],
        mcqs: [
          {
            q: 'Which is the correct accounting equation?',
            options: ['Assets = Liabilities + Capital', 'Assets = Liabilities \u2212 Capital', 'Capital = Assets + Liabilities', 'Liabilities = Assets + Capital'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Assets are funded by liabilities plus the owner\u2019s capital, so Assets = Liabilities + Capital.',
          },
          {
            q: 'A delivery van held for long-term use is classified as:',
            options: ['A non-current asset', 'A current liability', 'A current asset', 'Capital'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The van is used in the business over several years, so it is a non-current asset.',
          },
        ],
      },
      {
        number: 2,
        title: 'Double Entry Bookkeeping',
        notes: [
          'Every transaction is recorded twice \u2014 a debit in one account and an equal credit in another.',
          'Debits increase assets and expenses; credits increase liabilities, capital and income.',
          'The rule of double entry keeps the accounts in balance after every transaction.',
        ],
        facts: [
          { term: 'Debit', definition: 'An entry on the left side of an account that increases assets and expenses' },
          { term: 'Credit', definition: 'An entry on the right side of an account that increases liabilities, capital and income' },
          { term: 'Double entry', definition: 'Recording each transaction with an equal debit and credit' },
          { term: 'Account', definition: 'A record of all increases and decreases in one item' },
          { term: 'Ledger', definition: 'A book or set of accounts grouped by type' },
          { term: 'Expense', definition: 'A cost incurred in running the business' },
          { term: 'Income', definition: 'Money earned by the business from its activities' },
        ],
        mcqs: [
          {
            q: 'Buying equipment for cash is recorded as:',
            options: ['Debit equipment, credit cash', 'Debit cash, credit equipment', 'Debit equipment, credit capital', 'Debit cash, credit sales'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The equipment asset increases (debit) and cash decreases (credit).',
          },
          {
            q: 'A credit entry increases which of these?',
            options: ['A liability', 'An asset', 'An expense', 'Drawings'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Credits increase liabilities, capital and income; assets and expenses increase with debits.',
          },
        ],
      },
      {
        number: 3,
        title: 'Books of Prime Entry and Ledgers',
        notes: [
          'Transactions are first written in a book of prime entry, then posted to the ledgers.',
          'The sales and purchases day books record credit sales and credit purchases.',
          'The cash book records money received and paid through the bank and cash accounts.',
        ],
        facts: [
          { term: 'Book of prime entry', definition: 'The first record where a transaction is written before posting to the ledger' },
          { term: 'Sales day book', definition: 'The list of credit sales made to customers' },
          { term: 'Purchases day book', definition: 'The list of credit purchases from suppliers' },
          { term: 'Cash book', definition: 'The record of cash and bank receipts and payments' },
          { term: 'Sales returns', definition: 'Goods returned by customers, recorded in the returns inwards book' },
          { term: 'Purchases returns', definition: 'Goods returned to suppliers, recorded in the returns outwards book' },
          { term: 'Nominal ledger', definition: 'The ledger containing income and expense accounts' },
        ],
        mcqs: [
          {
            q: 'A credit sale to a customer is first recorded in the:',
            options: ['Sales day book', 'Cash book', 'Purchases day book', 'Nominal ledger'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Credit sales are listed in the sales day book before being posted to the ledger.',
          },
          {
            q: 'The ledger that holds income and expense accounts is the:',
            options: ['Nominal ledger', 'Sales ledger', 'Purchases ledger', 'Cash book'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The nominal (general) ledger holds income, expense, asset and liability accounts.',
          },
        ],
      },
    ],
  },
  {
    title: 'Preparing Financial Statements',
    overview:
      'Financial statements turn the ledger into a story about the business. The income statement measures profit over a period, while the statement of financial position shows the position on one date.',
    objectives: [
      'Check the ledger using a trial balance.',
      'Prepare an income statement to measure profit.',
      'Prepare a statement of financial position.',
    ],
    examTip:
      'Keep the profit for the year and the closing capital figure linked: closing capital = opening capital + profit \u2212 drawings. Examiners test that link often.',
    chapters: [
      {
        number: 4,
        title: 'The Trial Balance',
        notes: [
          'A trial balance lists every ledger balance and checks total debits equal total credits.',
          'It catches arithmetic errors but not errors of principle or complete omission.',
          'A suspense account temporarily absorbs a difference until the error is found.',
        ],
        facts: [
          { term: 'Trial balance', definition: 'A list of ledger balances used to check debits equal credits' },
          { term: 'Suspense account', definition: 'A temporary account holding a difference until the error is located' },
          { term: 'Error of principle', definition: 'Recording a transaction in the wrong class of account' },
          { term: 'Error of omission', definition: 'Failing to record a transaction at all' },
          { term: 'Compensating error', definition: 'Two errors that cancel each other out' },
          { term: 'Error of commission', definition: 'Posting to the wrong account of the correct class' },
          { term: 'Reversal of entries', definition: 'Recording the debit and credit the wrong way round' },
        ],
        mcqs: [
          {
            q: 'A trial balance is prepared to check that:',
            options: ['Total debits equal total credits', 'The business made a profit', 'Cash equals bank', 'Assets exceed liabilities'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The trial balance tests the arithmetic of double entry by comparing debit and credit totals.',
          },
          {
            q: 'Recording a purchase of machinery in the motor expenses account is an:',
            options: ['Error of principle', 'Error of omission', 'Compensating error', 'Reversal of entries'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'A capital item was put in an expense account \u2014 an error of principle.',
          },
        ],
      },
      {
        number: 5,
        title: 'The Income Statement',
        notes: [
          'Gross profit = revenue \u2212 cost of sales; profit for the year = gross profit \u2212 expenses.',
          'Cost of sales = opening inventory + purchases \u2212 closing inventory.',
          'The income statement covers a period of time, such as a year.',
        ],
        facts: [
          { term: 'Income statement', definition: 'A statement showing revenue, costs and profit over a period' },
          { term: 'Gross profit', definition: 'Revenue minus the cost of sales' },
          { term: 'Cost of sales', definition: 'The direct cost of the goods that were sold' },
          { term: 'Profit for the year', definition: 'Gross profit minus all other expenses' },
          { term: 'Revenue', definition: 'The income earned from selling goods or services' },
          { term: 'Expenses', definition: 'The running costs deducted from gross profit' },
          { term: 'Opening inventory', definition: 'The value of stock held at the start of the period' },
        ],
        mcqs: [
          {
            q: 'Gross profit is calculated as:',
            options: ['Revenue \u2212 cost of sales', 'Revenue \u2212 all expenses', 'Assets \u2212 liabilities', 'Revenue + expenses'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Gross profit is revenue minus the direct cost of the goods sold.',
          },
          {
            q: 'Cost of sales equals:',
            options: ['Opening inventory + purchases \u2212 closing inventory', 'Sales \u2212 expenses', 'Purchases + expenses', 'Opening inventory + closing inventory'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Cost of sales adds purchases to opening stock and removes the closing stock still held.',
          },
        ],
      },
      {
        number: 6,
        title: 'The Statement of Financial Position',
        notes: [
          'The statement of financial position shows assets, liabilities and capital on a single date.',
          'Non-current assets are listed at cost less accumulated depreciation.',
          'Assets = liabilities + capital must hold in the finished statement.',
        ],
        facts: [
          { term: 'Statement of financial position', definition: 'A statement of assets, liabilities and capital at a single date' },
          { term: 'Net assets', definition: 'Total assets minus total liabilities' },
          { term: 'Working capital', definition: 'Current assets minus current liabilities' },
          { term: 'Accumulated depreciation', definition: 'The total depreciation charged on an asset to date' },
          { term: 'Net book value', definition: 'The cost of an asset minus accumulated depreciation' },
          { term: 'Trade receivables', definition: 'Amounts owed to the business by its customers' },
          { term: 'Trade payables', definition: 'Amounts the business owes to its suppliers' },
        ],
        mcqs: [
          {
            q: 'Net book value of an asset equals:',
            options: ['Cost minus accumulated depreciation', 'Cost plus depreciation', 'Market value minus cost', 'Cost divided by useful life'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Net book value is the original cost less the depreciation charged so far.',
          },
          {
            q: 'Working capital is:',
            options: ['Current assets \u2212 current liabilities', 'Total assets \u2212 total liabilities', 'Capital + drawings', 'Revenue \u2212 expenses'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Working capital measures the short-term funds available after current debts are covered.',
          },
        ],
      },
    ],
  },
  {
    title: 'Adjustments and Control',
    overview:
      'Real accounts never match the first rough entries. Adjustments for depreciation, accruals, prepayments and bad debts make the figures honest, and control accounts prove the ledgers agree.',
    objectives: [
      'Charge depreciation correctly.',
      'Adjust for accruals, prepayments and bad debts.',
      'Reconcile the bank and prepare control accounts.',
    ],
    examTip:
      'State the reason for each adjustment \u2014 matching, prudence or accruals \u2014 not just the figure. The reason often carries the mark.',
    chapters: [
      {
        number: 7,
        title: 'Depreciation',
        notes: [
          'Depreciation spreads the cost of a non-current asset over its useful life.',
          'Straight-line depreciation charges the same amount each year; reducing balance charges a percentage of the book value.',
          'Depreciation is an expense in the income statement and reduces the asset\u2019s book value.',
        ],
        facts: [
          { term: 'Depreciation', definition: 'The allocation of an asset\u2019s cost over its useful life' },
          { term: 'Straight-line method', definition: 'Charging an equal amount of depreciation each year' },
          { term: 'Reducing balance method', definition: 'Charging a percentage of the asset\u2019s remaining book value each year' },
          { term: 'Useful life', definition: 'The number of years an asset is expected to be used' },
          { term: 'Residual value', definition: 'The estimated value of an asset at the end of its useful life' },
          { term: 'Provision for depreciation', definition: 'The accumulated depreciation set against an asset' },
          { term: 'Obsolescence', definition: 'An asset becoming out of date and losing value' },
        ],
        mcqs: [
          {
            q: 'A machine costs $20,000 with a residual value of $4,000 over 4 years. Using straight-line depreciation, the annual charge is:',
            options: ['$4,000', '$5,000', '$1,000', '$16,000'],
            answer: 0,
            difficulty: 'medium',
            explanation: '(20,000 \u2212 4,000) \u00f7 4 = $4,000 per year.',
          },
          {
            q: 'Depreciation is charged because an asset:',
            options: ['Loses value through use and time', 'Increases in value each year', 'Is always paid for in cash', 'Is a liability'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Depreciation reflects wear, age and obsolescence over the asset\u2019s life.',
          },
        ],
      },
      {
        number: 8,
        title: 'Accruals, Prepayments and Bad Debts',
        notes: [
          'An accrual is an expense incurred but not yet paid; it is added to the expense.',
          'A prepayment is an expense paid in advance; it is deducted from the expense.',
          'A bad debt is money owed that will not be collected and is written off as an expense.',
        ],
        facts: [
          { term: 'Accrual', definition: 'An expense that has been incurred but not yet paid' },
          { term: 'Prepayment', definition: 'An expense paid in advance of the period it relates to' },
          { term: 'Bad debt', definition: 'An amount owed by a customer that will not be recovered' },
          { term: 'Provision for doubtful debts', definition: 'An estimate of receivables unlikely to be collected' },
          { term: 'Matching principle', definition: 'Recording expenses in the same period as the income they helped earn' },
          { term: 'Prudence', definition: 'Accounting that avoids overstating profits or assets' },
          { term: 'Write off', definition: 'Removing an unrecoverable debt from the accounts' },
        ],
        mcqs: [
          {
            q: 'An expense incurred but not yet paid at the year end is an:',
            options: ['Accrual', 'Prepayment', 'Bad debt', 'Asset'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'An accrual records an expense that belongs to the period even though cash has not yet moved.',
          },
          {
            q: 'A provision for doubtful debts is created to apply the principle of:',
            options: ['Prudence', 'Consistency', 'Materiality', 'Going concern'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Prudence avoids overstating assets, so doubtful debts are provided for in advance.',
          },
        ],
      },
      {
        number: 9,
        title: 'Bank Reconciliation and Control Accounts',
        notes: [
          'A bank reconciliation explains the difference between the cash book and the bank statement.',
          'Unpresented cheques and bank charges are the common causes of a difference.',
          'A control account summarises a ledger and should agree with its list of balances.',
        ],
        facts: [
          { term: 'Bank reconciliation', definition: 'A statement explaining the difference between the cash book and bank statement' },
          { term: 'Unpresented cheque', definition: 'A cheque written but not yet cleared by the bank' },
          { term: 'Uncredited deposit', definition: 'Money paid in but not yet shown on the bank statement' },
          { term: 'Control account', definition: 'A summary account that checks the total of a subsidiary ledger' },
          { term: 'Direct debit', definition: 'A payment taken from the bank account on the bank\u2019s instruction' },
          { term: 'Standing order', definition: 'A regular fixed payment instructed by the account holder' },
          { term: 'Dishonoured cheque', definition: 'A cheque the bank refuses to pay' },
        ],
        mcqs: [
          {
            q: 'A cheque written but not yet appeared on the bank statement is an:',
            options: ['Unpresented cheque', 'Uncredited deposit', 'Accrual', 'Bad debt'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The cheque has left the cash book but has not yet cleared the bank, so it is unpresented.',
          },
          {
            q: 'A control account is used to:',
            options: ['Check the total of a subsidiary ledger', 'Calculate profit', 'Value non-current assets', 'Record drawings'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Control accounts prove the accuracy of a ledger by summarising its entries.',
          },
        ],
      },
    ],
  },
  {
    title: 'Analysis and Decision Making',
    overview:
      'Ratios turn statements into insight. Learn to measure profitability, liquidity and efficiency, then read a cash flow forecast to judge whether a business can survive.',
    objectives: [
      'Calculate and interpret profitability ratios.',
      'Assess liquidity and efficiency.',
      'Use cash flow and budgets to support decisions.',
    ],
    examTip:
      'Always interpret a ratio rather than just calculating it. Say what the number means for the business and compare it with a previous year or a rival.',
    chapters: [
      {
        number: 10,
        title: 'Profitability Ratios',
        notes: [
          'Gross profit margin = gross profit \u00f7 revenue \u00d7 100.',
          'Profit margin = profit for the year \u00f7 revenue \u00d7 100.',
          'Return on capital employed measures profit earned on the owner\u2019s investment.',
        ],
        facts: [
          { term: 'Gross profit margin', definition: 'Gross profit expressed as a percentage of revenue' },
          { term: 'Profit margin', definition: 'Profit for the year expressed as a percentage of revenue' },
          { term: 'Return on capital employed', definition: 'Profit as a percentage of the capital invested' },
          { term: 'Mark-up', definition: 'Gross profit as a percentage of the cost of sales' },
          { term: 'Comparative analysis', definition: 'Judging ratios against earlier periods or rival businesses' },
          { term: 'Cost control', definition: 'Managing expenses so profit is protected' },
          { term: 'Revenue growth', definition: 'The percentage increase in sales between periods' },
        ],
        mcqs: [
          {
            q: 'Gross profit margin is calculated as:',
            options: ['Gross profit \u00f7 revenue \u00d7 100', 'Revenue \u00f7 gross profit \u00d7 100', 'Profit \u00f7 capital \u00d7 100', 'Cost of sales \u00f7 revenue \u00d7 100'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The gross profit margin shows gross profit as a percentage of revenue.',
          },
          {
            q: 'Return on capital employed measures:',
            options: ['Profit earned on the owner\u2019s investment', 'Cash held in the bank', 'The speed of stock turnover', 'The level of debt'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'ROCE expresses profit as a percentage of the capital invested in the business.',
          },
        ],
      },
      {
        number: 11,
        title: 'Liquidity and Efficiency Ratios',
        notes: [
          'Current ratio = current assets \u00f7 current liabilities; around 2:1 is often comfortable.',
          'Liquid (acid test) ratio removes inventory, giving a stricter view of short-term safety.',
          'Inventory turnover shows how many times stock is sold and replaced in a year.',
        ],
        facts: [
          { term: 'Current ratio', definition: 'Current assets divided by current liabilities' },
          { term: 'Liquid ratio', definition: 'Current assets excluding inventory, divided by current liabilities' },
          { term: 'Inventory turnover', definition: 'How often stock is sold and replaced over a period' },
          { term: 'Trade receivable days', definition: 'The average time customers take to pay' },
          { term: 'Trade payable days', definition: 'The average time the business takes to pay suppliers' },
          { term: 'Liquidity', definition: 'A business\u2019s ability to meet short-term debts as they fall due' },
          { term: 'Overtrading', definition: 'Growing sales faster than working capital can support' },
        ],
        mcqs: [
          {
            q: 'A current ratio is calculated as:',
            options: ['Current assets \u00f7 current liabilities', 'Current liabilities \u00f7 current assets', 'Assets \u00f7 liabilities', 'Revenue \u00f7 expenses'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The current ratio compares short-term assets with short-term liabilities.',
          },
          {
            q: 'The liquid ratio is stricter than the current ratio because it:',
            options: ['Excludes inventory from current assets', 'Adds inventory to assets', 'Ignores current liabilities', 'Includes non-current assets'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Inventory may be slow to sell, so the acid test removes it for a harsher liquidity check.',
          },
        ],
      },
      {
        number: 12,
        title: 'Cash Flow and Budgeting',
        notes: [
          'Cash flow is money in minus money out; profit and cash are not the same thing.',
          'A cash flow forecast predicts receipts and payments over future months.',
          'A budget sets planned figures so actual performance can be measured against them.',
        ],
        facts: [
          { term: 'Cash flow', definition: 'The movement of money into and out of a business' },
          { term: 'Cash flow forecast', definition: 'A prediction of future cash receipts and payments' },
          { term: 'Budget', definition: 'A financial plan for a future period' },
          { term: 'Net cash flow', definition: 'Total receipts minus total payments in a period' },
          { term: 'Variance', definition: 'The difference between a budgeted and an actual figure' },
          { term: 'Insolvency', definition: 'Being unable to pay debts when they fall due' },
          { term: 'Working capital cycle', definition: 'The time between paying for stock and receiving cash from its sale' },
        ],
        mcqs: [
          {
            q: 'Net cash flow is:',
            options: ['Total receipts minus total payments', 'Profit plus depreciation', 'Revenue minus expenses', 'Assets minus liabilities'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Net cash flow compares the money coming in with the money going out in a period.',
          },
          {
            q: 'A business can be profitable yet fail because:',
            options: ['It runs out of cash to pay its debts on time', 'Its profit is too high', 'It has too many customers', 'It pays all suppliers early'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Profit is not cash; a profitable business with poor cash flow can become insolvent.',
          },
        ],
      },
    ],
  },
];