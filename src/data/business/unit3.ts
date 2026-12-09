import type { UnitSeed } from './types';

export const businessUnit3: UnitSeed = {
  unit: 3,
  title: 'Unit 3 · Marketing',
  overview:
    'Identifying and satisfying customer needs profitably: research, the 4Ps, the product life cycle, e-commerce and building a coherent marketing strategy.',
  objectives: [
    'Explain market segmentation, mass and niche markets and market share.',
    'Select and justify each element of the marketing mix.',
    'Evaluate e-commerce and the legal controls affecting marketing decisions.',
  ],
  examTip:
    'Keep the four Ps consistent. Most evaluation marks are lost when price or promotion contradicts the positioning.',
  chapters: [
    {
      number: 9,
      title: 'Marketing and the Market',
      notes: [
        'Marketing identifies customer needs and satisfies them profitably through the marketing mix.',
        'A mass market sells to large numbers at low prices and high volume; a niche market serves a small segment with less competition and higher margins.',
        'Market segmentation groups customers by age, income, gender, lifestyle or region so each group can be targeted.',
        "Market share is a business's sales as a percentage of total market sales; it measures competitive strength.",
        'Market-oriented firms research needs before producing; product-oriented firms design first and sell afterwards.',
      ],
      teach: {
        concept:
          'Marketing starts with the customer, not the product. Segmentation, research and the four Ps all depend on knowing exactly who is being served.',
        steps: [
          'Define the market and state whether it is mass or niche.',
          'Identify the segment with named characteristics, not just "young people".',
          'Explain how serving that segment affects price, volume and margin.',
          'Use market share to judge competitive position.',
        ],
        example:
          'A meal-kit firm serving urban professionals who care about sustainability is a niche strategy: fewer customers, less direct competition and room for premium pricing.',
        mistake:
          'Saying a niche market has no competition. It has less competition, and usually higher margins.',
      },
      mcqs: [
        {
          q: 'A niche market is best described as:',
          options: [
            'A large market with many competitors',
            'A small, specialised segment with particular needs',
            'A market where no profit is possible',
            'A market controlled by the government',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'Niche firms serve a small specialised group, so they face less competition and can charge a premium.',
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
        {
          q: 'A business has sales of $2 million in a market worth $20 million. Its market share is:',
          options: ['1%', '10%', '20%', '50%'],
          answer: 1,
          difficulty: 'medium',
          explanation: 'Market share = 2 ÷ 20 × 100 = 10%.',
        },
        {
          q: 'A market-oriented business:',
          options: [
            'Designs a product first and then looks for buyers',
            'Researches customer needs before producing',
            'Ignores competitors entirely',
            'Competes only on price',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Market orientation starts from research into what customers want, then produces to meet it.',
        },
      ],
    },
    {
      number: 10,
      title: 'Market Research',
      notes: [
        'Market research reduces the risk of launching a product customers do not want.',
        'Primary research gathers new data: questionnaires, interviews, focus groups and observation.',
        'Secondary research uses existing data, internal (sales records) or external (government statistics, reports); it is cheaper and faster but may be dated or too general.',
        'Accuracy depends on sample size, sampling method and question design; random samples avoid bias, quota samples ensure representation.',
        'Research costs money and time, and poorly worded questions produce misleading results.',
      ],
      teach: {
        concept:
          'Research is only worth its cost if it answers the actual decision. The method follows from the question: numbers need a large survey, reasons need a focus group.',
        steps: [
          'State the decision the research must support.',
          'Match the method to the data needed — quantitative for size of demand, qualitative for reasons.',
          'Comment on sample size and sampling method, because these decide reliability.',
          'Weigh cost and time against the value of reduced risk.',
        ],
        example:
          'To test a breakfast box, a questionnaire to 400 subscribers measures demand, while two focus groups explain why some would not buy.',
        mistake:
          'Treating published data as automatically reliable. Secondary data may be old or collected for another purpose.',
      },
      mcqs: [
        {
          q: 'Which of these is primary market research?',
          options: [
            'Using government population statistics',
            "Reading a competitor's annual report",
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
        {
          q: 'A random sample helps because it:',
          options: [
            'Guarantees the research is cheap',
            'Reduces bias by giving every customer an equal chance of selection',
            'Removes the need for a questionnaire',
            'Only surveys existing customers',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Random selection avoids over-representing one type of customer, improving reliability.',
        },
        {
          q: 'A focus group is most useful for:',
          options: [
            'Measuring total market size precisely',
            'Exploring opinions and reactions in depth',
            'Recording sales figures',
            'Checking company accounts',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Focus groups produce qualitative insight into why customers react as they do.',
        },
      ],
    },
    {
      number: 11,
      title: 'The Marketing Mix: Product',
      notes: [
        'Product decisions cover design, quality, features, branding and packaging.',
        'A brand builds recognition and loyalty and allows premium pricing; packaging protects, promotes and carries required information.',
        'The product life cycle runs development, introduction, growth, maturity and decline.',
        'Extension strategies — new markets, rebranding, new features, new packaging — delay decline.',
        'A unique selling point (USP) differentiates a product in a crowded market.',
      ],
      teach: {
        concept:
          'A product is a bundle of benefits, not just a physical item. Brand, design and packaging add value, and all of them move through a life cycle that must be managed.',
        steps: [
          'Identify the life-cycle stage and what it implies for price and promotion.',
          'Choose an extension strategy appropriate to that stage.',
          'Explain how branding raises added value and loyalty.',
          'Link design or packaging choices to customer needs and legal requirements.',
        ],
        example:
          'A drink reaches maturity, so the firm launches a sugar-free variant and enters two export markets rather than cutting price and starting a price war.',
        mistake:
          'Saying a product in decline must be withdrawn. Extension strategies exist to delay exactly that decision.',
      },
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
          explanation: 'New markets, updated features or rebranding lengthen the life cycle.',
        },
        {
          q: 'A strong brand mainly allows a business to:',
          options: [
            'Avoid market research',
            'Charge premium prices and build customer loyalty',
            'Reduce the need for quality control',
            'Sell without any promotion',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Trust in the brand raises perceived value, supporting higher prices and repeat purchase.',
        },
        {
          q: 'Packaging performs which function for a business?',
          options: [
            'Only protecting the product',
            'Protecting, promoting and informing the customer',
            'Setting the price',
            'Replacing the brand name',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Packaging protects the product, advertises on the shelf and carries legal information.',
        },
      ],
    },
    {
      number: 12,
      title: 'The Marketing Mix: Price',
      notes: [
        'Pricing strategies include cost-plus, competitive, penetration, price skimming, promotional and dynamic pricing.',
        'Cost-plus adds a mark-up to unit cost; it is simple but ignores what customers will pay.',
        'Penetration pricing sets a low launch price to win share; skimming sets a high launch price to recover development costs.',
        'Price elasticity of demand measures how quantity responds to price; with inelastic demand a price rise increases revenue.',
        'Price must be consistent with the rest of the mix — a premium product at a bargain price confuses customers.',
      ],
      teach: {
        concept:
          'Price is the only element of the mix that generates revenue; the others generate cost. That makes pricing powerful, and risky.',
        steps: [
          'Name the strategy and its aim: share, margin, cost recovery or clearance.',
          'Use price elasticity to predict the revenue effect.',
          'Check consistency with brand positioning and competitors.',
          'Evaluate short-term share against long-term margin.',
        ],
        example:
          'A new app priced low to attract users is using penetration pricing. If demand is elastic, cutting price raises revenue; if inelastic, it destroys it.',
        mistake:
          'Confusing skimming with penetration. Skimming starts high to recover costs; penetration starts low to win customers.',
      },
      mcqs: [
        {
          q: 'Penetration pricing involves:',
          options: [
            'A high price to recover development costs',
            'A low price to attract customers and build share',
            "Matching the market leader's price",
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
            'Quantity falls proportionally less than the price rises, so total revenue increases.',
        },
        {
          q: 'The main weakness of cost-plus pricing is that it:',
          options: [
            'Is too complicated to calculate',
            'Ignores what customers are willing to pay and what competitors charge',
            'Always produces a loss',
            'Cannot be used by manufacturers',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'It guarantees a mark-up but may price the product out of the market or leave money on the table.',
        },
        {
          q: 'Price skimming is most suitable for:',
          options: [
            'A basic everyday product in a crowded market',
            'An innovative product with little early competition',
            'A product being cleared from stock',
            'A product that must match competitors exactly',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Early adopters pay a high price for innovation, which recovers development costs quickly.',
        },
      ],
    },
    {
      number: 13,
      title: 'The Marketing Mix: Place',
      notes: [
        'Place covers distribution channels and the outlets through which customers buy.',
        'Channels may be direct (producer to consumer) or use retailers and wholesalers as intermediaries.',
        'Short channels suit perishable, technical or high-value goods; long channels give wide reach at lower cost per sale.',
        "Channel choice depends on the product, cost, control and the target customer's shopping habits.",
        'Intermediaries add cost but provide reach, storage and specialist selling.',
      ],
      teach: {
        concept:
          'Place decides whether the product is available where the customer actually looks. Each intermediary adds reach and removes some control and margin.',
        steps: [
          'Identify the target customer and where they shop.',
          'Choose a channel and name the intermediaries involved.',
          'Explain the trade-off between reach and cost or control.',
          'Check consistency — exclusive products should not appear in discount outlets.',
        ],
        example:
          'Fresh bread needs a short channel because it perishes, while packaged biscuits can travel through wholesalers to many small shops.',
        mistake:
          'Assuming direct selling is always cheaper. It removes the intermediary margin but adds delivery and selling costs.',
      },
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
            "Selling directly through the producer's own shop or website removes intermediaries.",
        },
        {
          q: 'Which product is most likely to need a short distribution channel?',
          options: ['Fresh bread', 'Packaged biscuits', 'Canned beans', 'Bottled water'],
          answer: 0,
          difficulty: 'medium',
          explanation:
            'Perishable goods must reach the consumer quickly, so long channels with wholesalers are unsuitable.',
        },
        {
          q: 'A wholesaler mainly provides:',
          options: [
            'Final consumption of the product',
            'Breaking bulk and distributing to many retailers',
            'Manufacturing the product',
            'Setting the legal price',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Wholesalers buy in bulk, store stock and supply smaller quantities to retailers.',
        },
        {
          q: 'Selling a luxury watch through a discount supermarket would damage the brand because:',
          options: [
            'The price would be too high',
            'Place must be consistent with the premium positioning',
            'Supermarkets cannot sell watches',
            'Watches need a long channel',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Distribution signals quality; an exclusive product needs selective, prestige outlets.',
        },
      ],
    },
    {
      number: 14,
      title: 'The Marketing Mix: Promotion',
      notes: [
        'Promotion informs, persuades and reminds; the AIDA model is attention, interest, desire, action.',
        'Above-the-line promotion pays for media space or airtime: television, print, radio, online display and cinema.',
        'Below-the-line promotion includes sales promotions, direct marketing, sponsorship, public relations and merchandising.',
        'Sales promotions such as buy-one-get-one-free, coupons and loyalty cards lift short-term sales but can cheapen the brand.',
        'Media choice depends on budget, target audience, message complexity and the need for feedback.',
      ],
      teach: {
        concept:
          'Promotion is a message aimed at a specific audience. Choosing the medium is as important as the message, because the medium decides who actually sees it.',
        steps: [
          'Identify the audience and the stage of AIDA they are at.',
          'Choose above- or below-the-line promotion and justify it.',
          'Explain the effect on awareness, trial or loyalty.',
          'Evaluate cost and reach against a possible brand cost.',
        ],
        example:
          'A snack aimed at teenagers is better promoted through social media influencers than a newspaper advert, because the audience and feedback channel are wrong for print.',
        mistake:
          'Treating public relations as free advertising. PR is earned coverage; it cannot guarantee the message.',
      },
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
          explanation: 'Above-the-line promotion pays for space or airtime in the media.',
        },
        {
          q: 'Buy-one-get-one-free is best described as:',
          options: [
            'Above-the-line advertising',
            'A sales promotion',
            'Public relations',
            'A distribution channel',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'Sales promotions are short-term incentives designed to trigger immediate purchase.',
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
            'PR manages reputation through publicity, events and media coverage.',
        },
        {
          q: 'In the AIDA model, the final stage is:',
          options: ['Attention', 'Interest', 'Desire', 'Action'],
          answer: 3,
          difficulty: 'easy',
          explanation: 'Action is the stage where the customer actually buys or enquires.',
        },
      ],
    },
    {
      number: 15,
      title: 'E-commerce',
      notes: [
        'E-commerce is buying and selling goods or services online, including business-to-business and business-to-consumer trade.',
        'It widens the market to national and global customers and allows 24/7 trading.',
        'It removes some fixed costs such as shop rent but adds delivery, payment processing, returns and website maintenance.',
        'Online selling increases price transparency and competition, and raises security and fraud risks.',
        'Social media, viral marketing and m-commerce apps give low-cost targeted promotion and added convenience.',
      ],
      teach: {
        concept:
          'E-commerce changes both reach and cost structure. A good answer shows both sides: wider markets and lower premises costs against delivery, competition and security.',
        steps: [
          'State the benefit in terms of reach, trading hours or cost.',
          'State the matching drawback in terms of cost, competition or risk.',
          'Link to the specific business — perishable goods face high delivery risk, digital goods do not.',
          'Recommend only where the customer base and logistics support it.',
        ],
        example:
          'A small bakery selling online reaches gift customers nationwide, but fresh cakes need chilled delivery, which adds cost and risk of damage.',
        mistake:
          'Claiming e-commerce removes costs. It removes shop rent but adds fulfilment, returns and payment fees.',
      },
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
          q: 'Which cost typically rises when a shop moves online?',
          options: [
            'Shop rent',
            'Delivery and returns handling',
            'Window displays',
            'Car park maintenance',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Fulfilment, packaging, delivery and returns replace the costs of running a physical store.',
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
        {
          q: 'M-commerce refers to buying and selling:',
          options: [
            'Through mobile devices and apps',
            'Only in physical shops',
            'Between manufacturers only',
            'Using printed catalogues',
          ],
          answer: 0,
          difficulty: 'easy',
          explanation: 'M-commerce is commerce conducted through mobile phones and tablet apps.',
        },
      ],
    },
    {
      number: 16,
      title: 'Marketing Strategy, Entering New Markets and Legal Control',
      notes: [
        'A marketing strategy combines all four Ps consistently for a defined target market and objective.',
        'Foreign markets can be entered by exporting, licensing, franchising, joint ventures or setting up a subsidiary.',
        'Each entry method trades control against cost and risk: exporting is cheap and low-risk, a subsidiary is costly but gives full control.',
        'Consumer protection law requires goods to be accurately described, safe and fit for purpose, and advertising must not mislead.',
        'Legal controls raise costs but build trust and prevent fines, recalls and reputational damage.',
      ],
      teach: {
        concept:
          'Strategy is consistency. A premium brand needs high quality, a high price, selective distribution and aspirational promotion; one mismatched element undermines the rest.',
        steps: [
          'Identify the target segment and the positioning being aimed for.',
          'Check each P against that positioning.',
          'For foreign entry, choose a method and justify it with cost, control and risk.',
          'Explain the legal requirement and its effect on the business.',
        ],
        example:
          'Launching premium chocolate through supermarkets with buy-one-get-one-free deals contradicts the positioning and trains customers to wait for discounts.',
        mistake:
          'Combining premium product quality with discount pricing and expecting customers to accept a higher price later.',
      },
      mcqs: [
        {
          q: 'A consistent marketing strategy requires the four Ps to:',
          options: [
            'Be decided independently by different departments',
            'Work together to support the same target market and objectives',
            'Always use the lowest possible price',
            'Focus only on promotion',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'A premium brand needs high quality, high price, selective outlets and aspirational promotion.',
        },
        {
          q: 'Licensing allows a business to enter a foreign market by:',
          options: [
            'Selling goods directly to foreign customers',
            'Allowing a foreign firm to produce its product for a fee',
            'Buying a foreign competitor',
            'Building its own factory abroad',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Licensing grants rights to a foreign partner, giving income with low investment but limited control.',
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
        {
          q: 'A joint venture helps a business enter a new country mainly because it:',
          options: [
            'Removes all risk',
            'Shares cost, risk and local knowledge with a partner',
            'Avoids the need for market research',
            'Guarantees government approval',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'A local partner contributes capital, contacts and understanding of the market.',
        },
      ],
    },
  ],
};