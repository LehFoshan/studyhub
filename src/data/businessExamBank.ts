// Cambridge IGCSE Business Studies (0450) — structured question bank.
// Every question is tagged with its mark tier so the assessment objectives
// (AO1 Knowledge, AO2 Application, AO3 Analysis, AO4 Evaluation) can be
// shown explicitly, exactly as the real mark scheme awards them.

export type AoBreakdown = { ao1: number; ao2: number; ao3: number; ao4: number };

export type MarkSchemeRow = {
  label: string;
  text: string;
  marks: number;
};

export type TierQuestion = {
  id: string;
  unit: number;
  chapterLabel: string;
  marks: 2 | 4 | 6 | 8 | 12;
  prompt: string;
  caseId?: string;
  guidance: string;
  modelAnswer: string[];
  scheme: MarkSchemeRow[];
  tip: string;
};

export type BusinessCase = {
  id: string;
  unit: number;
  title: string;
  context: string;
  facts: string[];
};

// The AO split used by Cambridge for each mark tariff.
export const AO_BY_MARKS: Record<number, AoBreakdown> = {
  2: { ao1: 2, ao2: 0, ao3: 0, ao4: 0 },
  4: { ao1: 2, ao2: 2, ao3: 0, ao4: 0 },
  6: { ao1: 2, ao2: 2, ao3: 2, ao4: 0 },
  8: { ao1: 2, ao2: 2, ao3: 4, ao4: 0 },
  12: { ao1: 2, ao2: 2, ao3: 4, ao4: 4 },
};

export const MARK_TIERS = [2, 4, 6, 8, 12] as const;

export function aoForMarks(marks: number): AoBreakdown {
  return AO_BY_MARKS[marks] ?? { ao1: 0, ao2: 0, ao3: 0, ao4: 0 };
}

export const businessCases: BusinessCase[] = [
  {
    id: 'freshbake',
    unit: 1,
    title: 'FreshBake Artisans',
    context:
      'Maya founded FreshBake Artisans three years ago as a sole trader in a busy city centre, baking sourdough loaves and custom celebration cakes.',
    facts: [
      'Demand for custom cakes has doubled and Maya now turns orders away because oven space and staff are limited.',
      'She wants to open two new branches and launch a wholesale supply line to local cafés.',
      'Her bank manager suggested converting to a private limited company (Ltd) to raise capital.',
      'A local coffee chain has offered to form a joint venture instead.',
      'Maya wants to protect her recipes and keep control of quality.',
    ],
  },
  {
    id: 'harbourview',
    unit: 2,
    title: 'Harbour View Hotel',
    context:
      'Harbour View is a 60-room hotel employing 84 staff. It was recently taken over by a national chain, and labour turnover has risen to 38% a year.',
    facts: [
      'Most staff are on the minimum wage with few non-financial rewards.',
      'Front-desk staff report that instructions arrive late and unclear from head office.',
      'The new owners want faster decisions and better customer service scores.',
      'The hotel has three layers of management between the general manager and receptionists.',
      'A trade union has asked to represent housekeeping staff.',
    ],
  },
  {
    id: 'nourish',
    unit: 3,
    title: 'Nourish Kitchen',
    context:
      'Nourish Kitchen is a small UK business selling vegetarian meal kits by subscription. It has 4,200 subscribers and competes with large supermarkets.',
    facts: [
      'Subscribers are mainly 25–40 year-old urban professionals who care about sustainability.',
      'A national supermarket has launched a cheaper meal-kit range.',
      'Nourish spends 60% of its marketing budget on social media influencers.',
      'It is considering a new "breakfast box" product line.',
      'Delivery is currently outsourced to one courier firm with rising costs.',
    ],
  },
  {
    id: 'craftco',
    unit: 4,
    title: 'Craft & Co Furniture',
    context:
      'Craft & Co makes handmade oak furniture in a workshop employing 42 staff. It sells through its own showroom and online.',
    facts: [
      'Each piece is made to order, taking two to five weeks.',
      'Fixed costs are $18,000 a month. Average selling price is $600 and variable cost per unit is $240.',
      'Customers complain about occasional scratches and loose joints arriving damaged.',
      'The lease on the current workshop ends next year.',
      'A large retailer has offered a contract for 500 identical tables a year.',
    ],
  },
  {
    id: 'sunrise',
    unit: 5,
    title: 'Sunrise Bakery Ltd',
    context:
      'Sunrise Bakery Ltd runs nine shops. Last year revenue was $480,000, cost of sales $300,000 and expenses $140,000.',
    facts: [
      'The business wants to open a central production kitchen costing $250,000.',
      'Cash at the bank is $22,000; trade payables are $64,000.',
      'Current assets are $110,000, including $46,000 of inventory, and current liabilities are $70,000.',
      'The owners are unwilling to sell more shares and want to avoid losing control.',
      'A bank has offered a five-year loan at 7% interest.',
    ],
  },
  {
    id: 'solarwave',
    unit: 6,
    title: 'SolarWave',
    context:
      'SolarWave designs solar panels in Germany and is considering building a factory in Vietnam to supply Asian markets.',
    facts: [
      'Vietnam offers lower wage costs, a young workforce and a five-year tax holiday.',
      'The country\u2019s currency has depreciated by 9% against the euro this year.',
      'Local campaigners are worried about chemical waste entering a nearby river.',
      'SolarWave expects 70% of profits from the new plant to be returned to Germany.',
      'Import tariffs on finished panels in the region are around 15%.',
    ],
  },
];

export const businessQuestions: TierQuestion[] = [
  // ---------------- UNIT 1 ----------------
  {
    id: 'u1-q1',
    unit: 1,
    chapterLabel: 'Ch 1 · Business Activity and Economic Sectors',
    marks: 2,
    caseId: 'freshbake',
    prompt: 'Define the term \u201cadded value\u201d.',
    guidance:
      'A 2-mark definition needs both parts: the selling price AND the deduction of bought-in costs.',
    modelAnswer: [
      'Added value is the difference between the selling price of a product and the cost of the bought-in materials and components used to make it.',
      'For example, FreshBake sells a cake for $20 that uses $8 of ingredients and packaging, so it adds $12 of value.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Selling price minus the cost of bought-in materials/components (2 marks). 1 mark only if the answer just says "increasing the price" without mentioning input costs.',
        marks: 2,
      },
    ],
    tip: 'Never write only “the extra money a business makes” — that is profit, not added value.',
  },
  {
    id: 'u1-q2',
    unit: 1,
    chapterLabel: 'Ch 1 · Business Activity and Economic Sectors',
    marks: 4,
    caseId: 'freshbake',
    prompt: 'Outline two business sectors in which FreshBake Artisans operates.',
    guidance:
      'Two points only. Each point needs 1 mark of knowledge (naming the sector) plus 1 mark of application (linking it to FreshBake).',
    modelAnswer: [
      'Secondary sector: FreshBake bakes flour, yeast and sugar into finished sourdough loaves and celebration cakes.',
      'Tertiary sector: FreshBake sells its baked goods directly to retail customers in its city-centre shop and supplies cafés wholesale.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Names a valid sector (secondary / tertiary). 1 mark each, up to 2.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies each sector to FreshBake\u2019s actual activity — baking loaves or selling to customers. 1 mark each, up to 2.',
        marks: 2,
      },
    ],
    tip: '“Outline” means brief development, not a full chain of reasoning. Save analysis for 6 marks and above.',
  },
  {
    id: 'u1-q3',
    unit: 1,
    chapterLabel: 'Ch 2 · Enterprise, Business Growth and Size',
    marks: 6,
    caseId: 'freshbake',
    prompt:
      'Explain two reasons why Maya might face problems when expanding FreshBake into two new branches.',
    guidance:
      'Two developed points. Each needs knowledge, application to FreshBake, then one step of consequence.',
    modelAnswer: [
      'Quality control: operating across three sites lengthens the chain of command. Maya cannot personally supervise every cake baked, so standards may slip and the artisan reputation could be damaged.',
      'Cash flow: opening two branches needs heavy upfront spending on ovens and leases. If branch sales take months to build, outflows exceed inflows and the business may run short of cash.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a valid growth problem (e.g. quality control, cash flow, communication). 1 mark per point.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links the problem to FreshBake\u2019s ovens, cakes, branches or staff. 1 mark per point.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the business consequence (lower quality, damaged reputation, liquidity crisis). 1 mark per point.',
        marks: 2,
      },
    ],
    tip: 'Use the word “therefore” or “which means” to force the analysis step — that is the third mark.',
  },
  {
    id: 'u1-q4',
    unit: 1,
    chapterLabel: 'Ch 4 · Business Objectives and Stakeholder Objectives',
    marks: 8,
    caseId: 'freshbake',
    prompt:
      'Consider how two stakeholder groups are affected by Maya\u2019s plan to expand FreshBake Artisans.',
    guidance:
      'Two groups, both sides of the argument for each. Knowledge + application sets it up; the four analysis marks come from developed positive and negative effects.',
    modelAnswer: [
      'Employees: expansion creates promotion opportunities and greater job security. However, existing bakers may face heavier workloads while training new staff, raising stress and mistakes.',
      'Local community: new branches create local jobs and bring more footfall to neighbouring shops. Conversely, wholesale deliveries to cafés could add early-morning noise and congestion near the bakery.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies two stakeholder groups. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links each group to FreshBake\u2019s branches, deliveries, cakes or cafés. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops both a positive and a negative effect for each group. 2 marks per group.',
        marks: 4,
      },
    ],
    tip: 'A one-sided answer caps at 4 marks. Always show the trade-off.',
  },
  {
    id: 'u1-q5',
    unit: 1,
    chapterLabel: 'Ch 3 · Types of Business Organisation',
    marks: 12,
    caseId: 'freshbake',
    prompt:
      'Maya is deciding between converting FreshBake into a private limited company (Ltd) or forming a joint venture with the local coffee chain. Recommend which option she should choose. Justify your answer.',
    guidance:
      'Explain both options using AO1–AO3, then make a clear decision in AO4 and justify it against Maya\u2019s priorities: recipe control and quality.',
    modelAnswer: [
      'Option 1 — Ltd: gives Maya limited liability, protecting her personal assets if the branches fail. She can raise capital by selling shares privately to buy ovens while keeping majority ownership and full control of recipes. However, incorporation brings legal costs and profits must be shared as dividends.',
      'Option 2 — Joint venture: shares the capital cost and financial risk with an established partner and gives immediate access to the coffee chain\u2019s customers for wholesale loaves. However, decision-making is shared, so pricing and recipe quality could be compromised.',
      'Recommendation: choose the Ltd. Maya\u2019s priority is protecting her recipes and quality, which a joint venture undermines through shared control. Majority share ownership lets her fund expansion while keeping creative and operational control.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Accurate features of an Ltd (limited liability, private share sales) and of a joint venture (shared risk and resources). 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Refers to the cakes, sourdough, new ovens, two branches or cafés. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Chains of reasoning on capital, control, risk and profit sharing for BOTH options. Up to 4 marks.',
        marks: 4,
      },
      {
        label: 'AO4 Evaluation',
        text: 'Clear decision (1) plus a judgement justified against Maya\u2019s priorities of recipe control and quality (up to 3).',
        marks: 4,
      },
    ],
    tip: 'The 12-marker is won in the final paragraph. Decide explicitly and weigh the trade-off — never sit on the fence.',
  },
  {
    id: 'u1-q6',
    unit: 1,
    chapterLabel: 'Ch 4 · Business Objectives and Stakeholder Objectives',
    marks: 6,
    caseId: 'freshbake',
    prompt: 'Explain two possible objectives Maya may have for FreshBake Artisans.',
    guidance: 'Two objectives, each developed with one consequence for the business.',
    modelAnswer: [
      'Growth: opening two branches and a wholesale line would increase sales and spread fixed costs, but requires capital and careful cash-flow planning.',
      'Survival: as a small sole trader facing rising costs, protecting cash flow and existing customers may matter more than rapid expansion, especially if the new branches underperform.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Names valid objectives (growth, survival, profit, market share, CSR). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies each objective to FreshBake\u2019s situation. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the effect of pursuing each objective. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Link every objective to a decision the business would actually take.',
  },

  // ---------------- UNIT 2 ----------------
  {
    id: 'u2-q1',
    unit: 2,
    chapterLabel: 'Ch 6 · Organisation and Management',
    marks: 2,
    caseId: 'harbourview',
    prompt: 'Define the term \u201cspan of control\u201d.',
    guidance: 'One clear definition: how many people report directly to one manager.',
    modelAnswer: [
      'Span of control is the number of subordinates who report directly to one manager.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Number of subordinates directly responsible to a manager/supervisor (2 marks). 1 mark for a vague answer about "levels of management".',
        marks: 2,
      },
    ],
    tip: 'Do not confuse span of control with chain of command (the number of levels).',
  },
  {
    id: 'u2-q2',
    unit: 2,
    chapterLabel: 'Ch 8 · Motivating Employees',
    marks: 4,
    caseId: 'harbourview',
    prompt: 'Outline two financial methods of motivating Harbour View\u2019s hotel staff.',
    guidance: 'Name the method and apply it to hotel work — no long chains needed at 4 marks.',
    modelAnswer: [
      'Bonus: paying a lump sum for hitting customer-service targets would reward receptionists for handling guests well.',
      'Commission: paying housekeeping or front-desk staff a share of upsells such as room upgrades would directly increase their earnings.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Names valid financial motivators (bonus, commission, piece rate, profit sharing). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies each to hotel roles or targets. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Avoid non-financial rewards here — the question specifically asks for financial methods.',
  },
  {
    id: 'u2-q3',
    unit: 2,
    chapterLabel: 'Ch 5 · Human Resource Management (HRM)',
    marks: 6,
    caseId: 'harbourview',
    prompt: 'Explain two benefits to Harbour View of providing induction training to new staff.',
    guidance: 'Two benefits, each with knowledge, application and a consequence.',
    modelAnswer: [
      'Faster settling in: induction teaches hotel procedures and health and safety, so new receptionists become productive sooner and fewer mistakes are made at check-in.',
      'Lower early turnover: new staff who feel prepared and supported are less likely to leave in their first weeks, reducing the 38% labour turnover and its recruitment costs.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a benefit of induction training. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links to hotel procedures, guests, reception or housekeeping. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the consequence — productivity, fewer errors, lower turnover cost. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Induction is about settling in and familiarisation — not about teaching advanced skills.',
  },
  {
    id: 'u2-q4',
    unit: 2,
    chapterLabel: 'Ch 7 · Methods of Communication',
    marks: 8,
    caseId: 'harbourview',
    prompt:
      'Consider how two barriers to communication could affect the running of Harbour View Hotel.',
    guidance:
      'Two barriers, each with application and a developed negative effect. Link to guests or staff performance.',
    modelAnswer: [
      'Long chain of command: with three management layers, instructions reach receptionists late and may be distorted, so guests receive inconsistent information and service quality falls.',
      'Poor choice of medium or unclear messages from head office: written notices alone may be missed during busy shifts, causing tasks to be duplicated or missed and increasing staff frustration.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies two valid barriers (chain of command, jargon, medium, language). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies each barrier to the hotel\u2019s shifts, guests or management layers. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops the effect on service quality, cost or staff morale. 2 marks per barrier.',
        marks: 4,
      },
    ],
    tip: 'Name the barrier precisely, then trace the damage it does to the customer experience.',
  },
  {
    id: 'u2-q5',
    unit: 2,
    chapterLabel: 'Ch 6 · Organisation and Management',
    marks: 12,
    caseId: 'harbourview',
    prompt:
      'After the takeover, the new owners want faster decisions and better customer service. Recommend whether the general manager should use an autocratic or a democratic leadership style. Justify your answer.',
    guidance:
      'Weigh both styles against the takeover context, then decide. A blended recommendation can score well if justified.',
    modelAnswer: [
      'Autocratic: decisions are made quickly and instructions are consistent across all 84 staff, which suits the immediate need to standardise service after a takeover. However, it can lower morale and staff motivation where turnover is already high.',
      'Democratic: consulting staff uses their front-line knowledge of guests and builds commitment, which can improve service and reduce turnover. However, consultation slows decisions and may produce inconsistent practice during a busy transition.',
      'Recommendation: begin autocratically for the first few months to set standards and stabilise service, then move towards democratic leadership once processes are embedded, because lasting service quality depends on motivated staff.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Accurate features of autocratic and democratic leadership. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Refers to the takeover, 84 staff, guest service, turnover or management layers. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops advantages and drawbacks of each style in this context. Up to 4 marks.',
        marks: 4,
      },
      {
        label: 'AO4 Evaluation',
        text: 'Clear recommendation (1) plus judgement weighing speed against motivation and turnover (up to 3).',
        marks: 4,
      },
    ],
    tip: 'A timed, staged recommendation (“autocratic first, then democratic”) is a strong AO4 answer when justified.',
  },
  {
    id: 'u2-q6',
    unit: 2,
    chapterLabel: 'Ch 5 · Human Resource Management (HRM)',
    marks: 12,
    caseId: 'harbourview',
    prompt:
      'Harbour View needs a new head chef. Recommend whether the hotel should recruit internally or externally. Justify your answer.',
    guidance: 'Explain both routes, then decide using cost, motivation, skills and risk.',
    modelAnswer: [
      'Internal recruitment: cheaper and faster, and promoting a sous chef motivates existing staff who see a career path. The candidate already knows the kitchen, menus and standards. However, it creates another vacancy and brings no fresh ideas.',
      'External recruitment: widens the field to experienced head chefs who can raise standards and introduce new menus. However, it is more expensive and risky, and may demotivate existing staff who were overlooked.',
      'Recommendation: recruit externally in this case. The hotel needs to improve customer service scores and its kitchen standards, so proven outside experience and fresh ideas outweigh the motivational benefit of an internal promotion.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Features/advantages of internal and external recruitment. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies to the head chef role, kitchen, menus or service standards. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops cost, motivation, skills and risk consequences for both routes. Up to 4 marks.',
        marks: 4,
      },
      {
        label: 'AO4 Evaluation',
        text: 'Clear recommendation (1) plus a justified judgement linked to the hotel\u2019s need to raise standards (up to 3).',
        marks: 4,
      },
    ],
    tip: 'In AO4, refer back to the specific problem in the case — here, weak service scores.',
  },

  // ---------------- UNIT 3 ----------------
  {
    id: 'u3-q1',
    unit: 3,
    chapterLabel: 'Ch 9 · Marketing and the Market',
    marks: 2,
    caseId: 'nourish',
    prompt: 'Define the term \u201cniche market\u201d.',
    guidance: 'A small, specialised segment of a larger market with specific needs.',
    modelAnswer: [
      'A niche market is a small, specialised segment of a larger market whose customers have particular needs or preferences.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Small/specialised segment of a market (2 marks). 1 mark for "a small market" alone.',
        marks: 2,
      },
    ],
    tip: 'Contrast it in your head with a mass market: low volume, higher margins, less competition.',
  },
  {
    id: 'u3-q2',
    unit: 3,
    chapterLabel: 'Ch 10 · Market Research',
    marks: 4,
    caseId: 'nourish',
    prompt: 'Outline two methods of primary market research Nourish Kitchen could use.',
    guidance: 'Name the method and say what Nourish would actually learn from it.',
    modelAnswer: [
      'Online questionnaires to subscribers: would show which meals are rated highest and why customers cancel.',
      'Focus groups with target customers: would reveal reactions to a new breakfast box before launch.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Names valid primary methods (survey, interview, focus group, observation). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies the method to Nourish\u2019s subscribers or new product. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Primary = new data collected first-hand. Do not offer published reports or competitor accounts.',
  },
  {
    id: 'u3-q3',
    unit: 3,
    chapterLabel: 'Ch 11 · The Marketing Mix: Product',
    marks: 6,
    caseId: 'nourish',
    prompt: 'Explain two benefits to Nourish Kitchen of building a strong brand image.',
    guidance: 'Two benefits, each with a consequence for pricing, loyalty or competition.',
    modelAnswer: [
      'Brand loyalty: customers who trust the Nourish name are less likely to switch to the supermarket\u2019s cheaper kits, protecting subscription numbers.',
      'Premium pricing: a strong ethical brand justifies a higher price, improving margins needed to absorb rising courier costs.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a benefit of branding (loyalty, premium price, recognition). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links to Nourish\u2019s subscribers, supermarket competition or delivery costs. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the effect on sales, margin or competitiveness. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Branding is not just a logo — it is the reputation and trust attached to the name.',
  },
  {
    id: 'u3-q4',
    unit: 3,
    chapterLabel: 'Ch 12 · The Marketing Mix: Price',
    marks: 8,
    caseId: 'nourish',
    prompt:
      'Nourish is considering using penetration pricing for its new breakfast box. Analyse the possible effects of this decision.',
    guidance:
      'Explain what penetration pricing is, then develop both positive and negative effects on the business.',
    modelAnswer: [
      'Penetration pricing sets a low introductory price to attract subscribers quickly, which is useful against the supermarket\u2019s cheaper range.',
      'Positive effects: rapid take-up builds a customer base and word of mouth, and higher volume can lower cost per box through economies of scale.',
      'Negative effects: a low price signals lower quality, and existing subscribers on higher-priced kits may feel treated unfairly. Margins will be thin and it may be difficult to raise the price later without losing customers.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Defines penetration pricing (low introductory price to gain market share). 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies to the breakfast box, subscribers or supermarket competition. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops both benefits (volume, share, economies) and drawbacks (margin, quality signal, price rise difficulty). Up to 4 marks.',
        marks: 4,
      },
    ],
    tip: 'Analysis needs cause and effect on revenue, margin or customer perception — not just a list.',
  },
  {
    id: 'u3-q5',
    unit: 3,
    chapterLabel: 'Ch 16 · Marketing Strategy, Entering New Markets and Legal Control',
    marks: 12,
    caseId: 'nourish',
    prompt:
      'Nourish Kitchen wants to launch a new range of family meal kits. Recommend a marketing mix (product, price, place and promotion) for the launch. Justify your choices.',
    guidance:
      'Cover all four Ps consistently for one clearly identified target market, then justify why the mix fits.',
    modelAnswer: [
      'Product: larger portion kits with simpler recipes and recyclable packaging, since families need convenience and value.',
      'Price: competitive pricing slightly below the supermarket equivalent at launch, to overcome habit and encourage trial.',
      'Place: own website plus a trial listing with one online grocery platform, giving reach without the cost of physical stores.',
      'Promotion: targeted social media advertising plus a first-order discount code, supported by parenting influencers to build trust quickly.',
      'Justification: the mix is consistent because every element stresses convenience, value and sustainability — the needs that define the family segment. A premium price or exclusive outlet would contradict that positioning.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Correct use of the 4Ps (product, price, place, promotion). 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Choices are specific to Nourish and to family meal kits. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains why each element suits the target segment and how the elements reinforce each other. Up to 4 marks.',
        marks: 4,
      },
      {
        label: 'AO4 Evaluation',
        text: 'Justified overall judgement on the coherence of the mix and its fit with Nourish\u2019s positioning (up to 4).',
        marks: 4,
      },
    ],
    tip: 'The AO4 marks reward consistency — a mix where the Ps contradict each other loses the judgement marks.',
  },
  {
    id: 'u3-q6',
    unit: 3,
    chapterLabel: 'Ch 15 · E-commerce',
    marks: 6,
    caseId: 'nourish',
    prompt: 'Explain two benefits to Nourish Kitchen of using social media marketing.',
    guidance: 'Two benefits with a clear consequence for reach, cost or customer relationships.',
    modelAnswer: [
      'Targeted reach at low cost: paid social posts can be aimed precisely at urban professionals interested in sustainability, so the marketing budget works harder than broad advertising.',
      'Two-way engagement: comments and direct messages give instant feedback on recipes and delivery problems, allowing Nourish to fix issues and build loyalty.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a benefit (targeting, low cost, interaction, viral reach). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies to Nourish\u2019s subscribers, budget or delivery service. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the effect on sales, cost or retention. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Name a real mechanism — influencer posts, targeted ads, reviews — rather than “it is popular”.',
  },

  // ---------------- UNIT 4 ----------------
  {
    id: 'u4-q1',
    unit: 4,
    chapterLabel: 'Ch 17 · Production of Goods and Services',
    marks: 2,
    caseId: 'craftco',
    prompt: 'Define the term \u201cproductivity\u201d.',
    guidance: 'Output per unit of input, for example output per worker.',
    modelAnswer: [
      'Productivity is the output produced per unit of input, such as output per worker or per hour worked.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Output per unit of input (2 marks). 1 mark for "amount produced" with no reference to inputs.',
        marks: 2,
      },
    ],
    tip: 'Productivity is not the same as production — producing more with more workers is not higher productivity.',
  },
  {
    id: 'u4-q2',
    unit: 4,
    chapterLabel: 'Ch 20 · Costs, Scale of Production and Break-even Analysis',
    marks: 4,
    caseId: 'craftco',
    prompt: 'Outline two economies of scale Craft & Co could gain from accepting the retailer\u2019s large order.',
    guidance: 'Name the economy and link it to buying timber in bulk or spreading costs.',
    modelAnswer: [
      'Purchasing economies: buying oak in much larger quantities would earn bulk discounts, lowering cost per table.',
      'Technical economies: running machinery for longer production runs spreads set-up costs over more units, reducing average cost.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Names valid economies of scale (purchasing, technical, marketing, financial, managerial). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies each to Craft & Co\u2019s timber, machinery or tables. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Economies of scale reduce average (unit) cost, not total cost.',
  },
  {
    id: 'u4-q3',
    unit: 4,
    chapterLabel: 'Ch 21 · Quality of Goods and Services',
    marks: 6,
    caseId: 'craftco',
    prompt: 'Explain two benefits to Craft & Co of introducing quality assurance.',
    guidance: 'Two benefits developed from reduced faults to reputation and cost.',
    modelAnswer: [
      'Fewer faults: building checks into each stage catches loose joints before assembly, reducing costly rework and damaged deliveries.',
      'Stronger reputation: consistently sound furniture earns positive reviews, supporting higher prices and repeat orders from customers.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a benefit of quality assurance. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links to Craft & Co\u2019s joints, scratches, deliveries or reviews. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the consequence — lower costs, higher price, repeat business. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Quality assurance prevents faults during production; quality control only finds them at the end.',
  },
  {
    id: 'u4-q4',
    unit: 4,
    chapterLabel: 'Ch 20 · Costs, Scale of Production and Break-even Analysis',
    marks: 8,
    caseId: 'craftco',
    prompt:
      'Craft & Co has fixed costs of $18,000 a month, an average selling price of $600 and variable cost per unit of $240. (a) Calculate the monthly break-even output. (b) Analyse what would happen to break-even if the retailer\u2019s contract allowed timber to be bought more cheaply, reducing variable cost to $210.',
    guidance:
      'Show the formula and the calculation, then interpret the change rather than just recalculating.',
    modelAnswer: [
      '(a) Break-even = fixed costs ÷ (selling price − variable cost per unit) = 18,000 ÷ (600 − 240) = 18,000 ÷ 360 = 50 tables per month.',
      '(b) With a variable cost of $210, contribution rises to $390, so break-even falls to 18,000 ÷ 390 = 46 tables (to the nearest whole unit).',
      'This means 4 fewer tables must be sold each month to cover costs, lowering risk and giving a margin of safety at any given sales level.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Correct break-even formula and identification of contribution. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Correct substitution of Craft & Co\u2019s figures. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Correct new break-even and explanation of the effect on risk, margin of safety or profit. Up to 4 marks.',
        marks: 4,
      },
    ],
    tip: 'Always state units and round sensibly — break-even output must be a whole number of tables.',
  },
  {
    id: 'u4-q5',
    unit: 4,
    chapterLabel: 'Ch 22 · Location Decisions',
    marks: 12,
    caseId: 'craftco',
    prompt:
      'Craft & Co\u2019s workshop lease ends next year. Recommend whether it should relocate to a cheaper industrial estate on the edge of the city or stay in its current city-centre location with a higher rent. Justify your answer.',
    guidance:
      'Quantitative and qualitative factors both matter: rent, transport, customers, staff, room to expand.',
    modelAnswer: [
      'City centre: the showroom benefits from footfall, which supports direct retail sales and lets customers view finishes before ordering. However, rent and parking are expensive and the site cannot easily accommodate the retailer\u2019s 500-table contract.',
      'Industrial estate: much lower rent and more space for machinery and storage, plus easier loading for large deliveries. However, footfall disappears, so showroom sales would need an alternative such as a website or a small separate display unit.',
      'Recommendation: relocate to the industrial estate. The large retailer contract and online sales offer more reliable volume than city-centre passing trade, and the rent saving funds the extra delivery and marketing costs needed to replace lost footfall.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Relevant location factors — rent, footfall, transport, space, labour. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies factors to Craft & Co\u2019s showroom, contract or deliveries. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops consequences of each location for cost, sales and capacity. Up to 4 marks.',
        marks: 4,
      },
      {
        label: 'AO4 Evaluation',
        text: 'Clear recommendation (1) plus justified judgement weighing the contract against lost footfall (up to 3).',
        marks: 4,
      },
    ],
    tip: 'In a location question, always weigh cost against revenue — a cheap site that cannot attract customers is a false economy.',
  },
  {
    id: 'u4-q6',
    unit: 4,
    chapterLabel: 'Ch 17 · Production of Goods and Services',
    marks: 6,
    caseId: 'craftco',
    prompt:
      'Explain two advantages to Craft & Co of switching some production to batch production to fulfil the retailer\u2019s order for 500 identical tables.',
    guidance: 'Two advantages, each developed into a cost or speed benefit.',
    modelAnswer: [
      'Lower unit costs: producing tables in identical batches allows standardised cutting and jigs, reducing time and waste per table compared with one-off work.',
      'Faster output: batches can be scheduled so machinery runs continuously, increasing output and making the delivery deadline achievable.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies an advantage of batch production. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links to identical tables, the retailer\u2019s order or workshop machinery. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the cost, speed or quality consequence. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Batch production loses flexibility — do not claim it improves bespoke quality.',
  },

  // ---------------- UNIT 5 ----------------
  {
    id: 'u5-q1',
    unit: 5,
    chapterLabel: 'Ch 24 · Cash Flow Forecasts',
    marks: 2,
    caseId: 'sunrise',
    prompt: 'Define the term \u201cworking capital\u201d.',
    guidance: 'Current assets minus current liabilities — the money funding day-to-day operations.',
    modelAnswer: [
      'Working capital is the money available for day-to-day operations, calculated as current assets minus current liabilities.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Current assets minus current liabilities, used for daily running costs (2 marks). 1 mark for "money to run the business" alone.',
        marks: 2,
      },
    ],
    tip: 'Include the calculation in the definition — it earns both marks at once.',
  },
  {
    id: 'u5-q2',
    unit: 5,
    chapterLabel: 'Ch 23 · Business Finance',
    marks: 4,
    caseId: 'sunrise',
    prompt: 'Outline two internal sources of finance Sunrise Bakery could use for the new kitchen.',
    guidance: 'Name the source and say how it would raise money for the kitchen.',
    modelAnswer: [
      'Retained profit: keeping back profit instead of paying it all as dividends would build funds without any interest cost.',
      'Sale of existing assets: selling a surplus delivery van or unused equipment would release cash immediately.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Names valid internal sources (retained profit, asset sale, reducing inventory). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links each source to the new kitchen or to Sunrise\u2019s assets. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Internal means from within the business — no lender, so no interest.',
  },
  {
    id: 'u5-q3',
    unit: 5,
    chapterLabel: 'Ch 24 · Cash Flow Forecasts',
    marks: 6,
    caseId: 'sunrise',
    prompt: 'Explain two problems a negative net cash flow could cause Sunrise Bakery Ltd.',
    guidance: 'Two problems developed into consequences for suppliers, staff or survival.',
    modelAnswer: [
      'Unable to pay suppliers: negative net cash flow means outflows exceed inflows, so trade payables of $64,000 may be paid late, damaging relationships and possibly stopping flour deliveries.',
      'Difficulty paying wages and rent: the business may need an overdraft, adding interest costs and reducing already thin margins, which could threaten survival.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a consequence of negative cash flow. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links to Sunrise\u2019s payables, wages, rent or nine shops. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the knock-on effect on operations, cost or survival. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Cash-flow problems hit even profitable firms — explain the timing gap, not just “no money”.',
  },
  {
    id: 'u5-q4',
    unit: 5,
    chapterLabel: 'Ch 27 · Analysis of Accounts',
    marks: 8,
    caseId: 'sunrise',
    prompt:
      'Sunrise Bakery Ltd has revenue of $480,000, cost of sales of $300,000, expenses of $140,000 and current assets of $110,000 (including $46,000 of inventory) against current liabilities of $70,000. Calculate the gross profit margin, the profit margin, the current ratio and the acid-test ratio, and comment on the results.',
    guidance: 'Show each formula and figure, then interpret liquidity and profitability in one or two sentences.',
    modelAnswer: [
      'Gross profit = 480,000 − 300,000 = $180,000, so gross profit margin = 180,000 ÷ 480,000 × 100 = 37.5%.',
      'Profit for the year = 180,000 − 140,000 = $40,000, so profit margin = 40,000 ÷ 480,000 × 100 = 8.3%.',
      'Current ratio = 110,000 ÷ 70,000 = 1.57, which is within the ideal 1.5–2.0 range.',
      'Acid-test ratio = (110,000 − 46,000) ÷ 70,000 = 0.91, slightly below the ideal 1.0.',
      'Comment: the business is profitable and has adequate overall liquidity, but 42% of current assets sit in inventory, so it depends on selling stock quickly to meet short-term debts.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Correct formulas for the four ratios. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Correct figures substituted for Sunrise. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Accurate results and a developed comment on profitability and liquidity, including the inventory issue. Up to 4 marks.',
        marks: 4,
      },
    ],
    tip: 'Never leave a ratio as a bare number — one sentence of interpretation earns the analysis marks.',
  },
  {
    id: 'u5-q5',
    unit: 5,
    chapterLabel: 'Ch 23 · Business Finance',
    marks: 12,
    caseId: 'sunrise',
    prompt:
      'Sunrise Bakery Ltd needs $250,000 for a central production kitchen. The owners do not want to sell more shares. Recommend the most suitable source of finance. Justify your answer.',
    guidance:
      'Compare the realistic options (five-year bank loan, lease/hire purchase, retained profit) against cost, control and risk.',
    modelAnswer: [
      'Bank loan: $250,000 over five years at 7% matches a long-term asset and spreads repayment, and it does not dilute ownership. However, interest adds a fixed cost that must be paid even in a slow month, and the bank may require security.',
      'Retained profit: avoids interest entirely, but profit of $40,000 a year would take many years to reach $250,000, so it cannot fund the project in time.',
      'Leasing or hire purchase the equipment: spreads payment and preserves cash, but total cost is higher and leased assets are not owned outright.',
      'Recommendation: take the bank loan. It is the only option that raises the full amount quickly while keeping full ownership, and the interest is affordable against 37.5% gross margins — provided a cash-flow forecast confirms repayments can be met.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Accurate features of at least two sources (loan, retained profit, lease/hire purchase). 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Refers to the $250,000, seven-year plan, 7% rate, profits or shop network. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops cost, ownership, control and risk consequences for each option. Up to 4 marks.',
        marks: 4,
      },
      {
        label: 'AO4 Evaluation',
        text: 'Clear recommendation (1) plus justified judgement weighing interest cost against speed and control (up to 3).',
        marks: 4,
      },
    ],
    tip: 'Link the source to the asset’s life — long-term finance for long-term assets is a strong AO4 point.',
  },
  {
    id: 'u5-q6',
    unit: 5,
    chapterLabel: 'Ch 25 · Profit and Loss',
    marks: 6,
    caseId: 'sunrise',
    prompt:
      'Explain two ways Sunrise Bakery could increase its profit for the year without raising prices.',
    guidance: 'Cutting costs or increasing volume — each developed into an effect on profit.',
    modelAnswer: [
      'Reduce cost of sales: negotiating bulk flour contracts or cutting waste would raise the gross profit margin, so more of every sale becomes profit.',
      'Increase sales volume through promotion: higher volume spreads fixed costs such as shop rent over more units, lowering cost per unit and raising total profit.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a valid way to raise profit (cost reduction, volume growth). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies to Sunrise\u2019s flour, waste, shops or products. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the effect on margin or on fixed cost per unit. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'The question forbids raising prices — answers that rely on price changes score no marks.',
  },

  // ---------------- UNIT 6 ----------------
  {
    id: 'u6-q1',
    unit: 6,
    chapterLabel: 'Ch 29 · Business and the International Economy',
    marks: 2,
    caseId: 'solarwave',
    prompt: 'Define the term \u201cglobalisation\u201d.',
    guidance: 'Growing integration of world economies through trade, investment and communication.',
    modelAnswer: [
      'Globalisation is the growing interconnection of the world\u2019s economies, shown by increased international trade, investment and the movement of goods, services, capital and people.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Growing integration/interdependence of world economies and increased trade (2 marks). 1 mark for "trading internationally" alone.',
        marks: 2,
      },
    ],
    tip: 'Globalisation is a process, not simply “selling abroad”.',
  },
  {
    id: 'u6-q2',
    unit: 6,
    chapterLabel: 'Ch 29 · Business and the International Economy',
    marks: 4,
    caseId: 'solarwave',
    prompt: 'Outline two reasons why a government might impose a tariff on imported solar panels.',
    guidance: 'Name the reason and link it to protecting domestic producers or raising revenue.',
    modelAnswer: [
      'Protect domestic producers: a tariff raises the price of imported panels so local manufacturers can compete on price and keep jobs.',
      'Raise government revenue: tariffs generate tax income that can be spent on public services.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Names a valid reason (protect infant/domestic industry, jobs, revenue, reduce imports). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies each reason to solar panels or the domestic industry. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'A quota is a physical limit; a tariff works through price. Do not mix them up.',
  },
  {
    id: 'u6-q3',
    unit: 6,
    chapterLabel: 'Ch 29 · Business and the International Economy',
    marks: 6,
    caseId: 'solarwave',
    prompt: 'Explain two benefits to Vietnam of SolarWave building a factory there.',
    guidance: 'Two benefits, each developed into an effect on the local economy.',
    modelAnswer: [
      'Job creation: the factory employs local workers, raising household income and reducing unemployment in the region.',
      'Technology transfer: local staff learn advanced manufacturing techniques, which can raise productivity in other Vietnamese firms and support long-term growth.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Identifies a benefit to the host country (jobs, tax, technology, exports). 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Links to Vietnam, the factory or the solar industry. 1 mark each.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Explains the economic consequence. 1 mark each.',
        marks: 2,
      },
    ],
    tip: 'Host country = the country receiving the investment, not the MNC’s home country.',
  },
  {
    id: 'u6-q4',
    unit: 6,
    chapterLabel: 'Ch 29 · Business and the International Economy',
    marks: 8,
    caseId: 'solarwave',
    prompt:
      'Analyse the likely effects on SolarWave of an appreciation of the euro against the Vietnamese dong.',
    guidance:
      'Explain the mechanism first, then develop effects on export price, competitiveness and imported costs.',
    modelAnswer: [
      'An appreciation means the euro buys more dong, so SolarWave\u2019s euro-denominated costs in Vietnam fall and the euro value of profits earned there rises.',
      'However, panels priced in euros become more expensive for Asian buyers, so export volumes and market share may fall.',
      'Competitors pricing in local currencies become relatively cheaper, increasing price competition, so SolarWave may have to absorb the difference in lower margins.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Explains what appreciation means (currency rises in value). 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies to SolarWave\u2019s euro pricing and Vietnamese production. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops effects on export price, competitiveness and profit margins. Up to 4 marks.',
        marks: 4,
      },
    ],
    tip: 'SPICED: Strong Pound (currency) makes Imports Cheaper, Exports Dearer. The same logic applies to the euro.',
  },
  {
    id: 'u6-q5',
    unit: 6,
    chapterLabel: 'Ch 30 & 31 · Environment, Ethics and Pressure Groups',
    marks: 12,
    caseId: 'solarwave',
    prompt:
      'Recommend whether SolarWave should build the factory in Vietnam. Consider both the financial and the ethical arguments. Justify your answer.',
    guidance:
      'Weigh lower costs and market access against environmental damage, reputation risk and repatriated profit. Decide with conditions if needed.',
    modelAnswer: [
      'Arguments for: lower wage costs, a young workforce, a five-year tax holiday and 15% tariffs avoided by producing inside the region all improve margins and competitiveness.',
      'Arguments against: chemical waste entering the river could cause legal penalties, protests and lasting reputational damage to an environmental brand, and 70% of profits leaving the country may attract political opposition.',
      'Recommendation: build the factory, but only with investment in waste treatment and an independent environmental audit. The cost savings are substantial, yet for a renewable-energy brand, an environmental scandal would destroy the very trust that justifies its premium prices.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Accurate business/ethical concepts — costs, tariffs, externalities, reputation. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Refers to Vietnam, the river, 70% profit repatriation, tariffs or tax holiday. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops financial and ethical consequences on both sides. Up to 4 marks.',
        marks: 4,
      },
      {
        label: 'AO4 Evaluation',
        text: 'Clear decision (1) plus a judgement weighing profit against reputation and social responsibility (up to 3).',
        marks: 4,
      },
    ],
    tip: 'For ethics questions, show that social responsibility is also a commercial argument — reputation drives long-term profit.',
  },
  {
    id: 'u6-q6',
    unit: 6,
    chapterLabel: 'Ch 28 · Economic Issues',
    marks: 8,
    caseId: 'solarwave',
    prompt:
      'Analyse how a rise in interest rates in Germany could affect SolarWave, which is considering borrowing to fund the new factory.',
    guidance: 'Trace the mechanism from higher rates to borrowing cost, demand and investment decisions.',
    modelAnswer: [
      'Higher interest rates raise the cost of servicing any loan taken to build the factory, increasing fixed costs and reducing expected profit.',
      'Consumer demand for solar panels may fall because households and businesses also face more expensive borrowing, so sales forecasts become less certain.',
      'The project may be delayed or scaled down, and cheaper alternatives — such as a joint venture or phased investment — become more attractive.',
    ],
    scheme: [
      {
        label: 'AO1 Knowledge',
        text: 'Explains monetary policy and the effect of higher interest rates. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO2 Application',
        text: 'Applies to SolarWave\u2019s borrowing and solar panel customers. 2 marks.',
        marks: 2,
      },
      {
        label: 'AO3 Analysis',
        text: 'Develops effects on cost of finance, demand and the investment decision. Up to 4 marks.',
        marks: 4,
      },
    ],
    tip: 'Interest rates affect both sides: the firm’s borrowing cost AND its customers’ willingness to buy.',
  },
];

export const businessUnitExams = [1, 2, 3, 4, 5, 6].map((unit) => {
  const twelve = businessQuestions.find((q) => q.unit === unit && q.marks === 12);
  if (!twelve) {
    return { question: 'Exam-style question coming soon.', marks: 12, scheme: [] };
  }
  return {
    question: twelve.prompt,
    marks: twelve.marks,
    scheme: twelve.scheme.map((row) => `${row.label} (${row.marks} marks): ${row.text}`),
  };
});

export function getQuestionsForCase(caseId: string): TierQuestion[] {
  return businessQuestions.filter((q) => q.caseId === caseId);
}