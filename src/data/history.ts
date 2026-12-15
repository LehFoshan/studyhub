import type { ScienceUnit } from './science/types';

// History — follows the Cambridge IGCSE 0470 structure: Core Content Option B
// (the twentieth century), then the Depth Studies on Germany and Russia.
// Four units, twelve chapters, each with its own fact bank. Every chapter expands
// into a full 15-question quiz in ./science/drills.
export const historyUnits: ScienceUnit[] = [
  {
    title: 'Peacemaking and the League of Nations',
    overview:
      'The First World War ended in 1918, but the peace built at Versailles carried the seeds of the next war. Learn what the Big Three wanted, what the treaty actually imposed, and why the League of Nations failed to keep the peace.',
    objectives: [
      'Explain the aims of the Big Three at Versailles and the terms they agreed.',
      'Describe how the League of Nations was organised and how it worked in the 1920s.',
      'Explain why the League failed in Manchuria and Abyssinia.',
    ],
    examTip:
      'For "how far" and "why" questions, build a causal chain rather than a list. "Reparations crippled the economy, which fuelled resentment of the Weimar Republic" is worth more than "Germany disliked the treaty".',
    chapters: [
      {
        number: 1,
        title: 'The Treaty of Versailles: Was It Fair?',
        notes: [
          'The armistice of 11 November 1918 stopped the fighting, but the peace terms were settled at the Paris Peace Conference in 1919.',
          'The Big Three wanted different things: Wilson wanted a fair peace and a League, Lloyd George wanted to punish but not cripple Germany, Clemenceau wanted security and revenge.',
          'The treaty blamed Germany for the war, reduced its armed forces, took territory and colonies, and demanded reparations.',
        ],
        facts: [
          { term: 'Armistice', definition: 'The agreement of 11 November 1918 that ended the fighting' },
          { term: 'The Big Three', definition: 'Wilson of the USA, Lloyd George of Britain and Clemenceau of France' },
          { term: 'War guilt clause', definition: 'Article 231, which made Germany accept responsibility for starting the war' },
          { term: 'Reparations', definition: 'Compensation payments Germany was ordered to make for war damage' },
          { term: 'Disarmament', definition: 'The reduction of armed forces imposed on Germany by the treaty' },
          { term: 'Self-determination', definition: 'The right of a people to choose their own government' },
        ],
        mcqs: [
          {
            q: 'Which article of the Treaty of Versailles forced Germany to accept blame for the war?',
            options: ['Article 48', 'Article 231', 'Article 10', 'Article 101'],
            answer: 1,
            difficulty: 'easy',
            explanation: 'Article 231, the war guilt clause, made Germany accept responsibility for the war.',
          },
          {
            q: 'Which member of the Big Three most strongly wanted to cripple Germany?',
            options: ['Woodrow Wilson', 'David Lloyd George', 'Georges Clemenceau', 'Vittorio Orlando'],
            answer: 2,
            difficulty: 'medium',
            explanation: 'Clemenceau remembered two invasions of France and wanted Germany weakened for security.',
          },
          {
            q: 'Reparations are best defined as:',
            options: ['Territory taken from Germany', 'Payments for war damage', 'Limits on the army', 'A ban on alliances'],
            answer: 1,
            difficulty: 'easy',
            explanation: 'Reparations were compensation payments for the damage caused by the war.',
          },
        ],
      },
      {
        number: 2,
        title: 'The League of Nations in the 1920s',
        notes: [
          'The League was set up by the Covenant to keep peace through collective security.',
          'The Assembly gave every member one vote; the Council held the permanent great powers and met more often.',
          'The League ran mandates, the ILO and refugee work, and settled some disputes, but the USA never joined and it had no army.',
        ],
        facts: [
          { term: 'Collective security', definition: 'The principle that members would act together against any aggressor' },
          { term: 'Covenant', definition: 'The founding document of the League of Nations' },
          { term: 'Assembly', definition: 'The League body where every member had one vote' },
          { term: 'Council', definition: 'The smaller League body of permanent and temporary members' },
          { term: 'Mandate', definition: 'A territory administered by a member on the League\u2019s behalf' },
          { term: 'International Labour Organization', definition: 'The League agency that worked to improve working conditions' },
        ],
        mcqs: [
          {
            q: 'In the League Assembly, how many votes did each member hold?',
            options: ['One', 'Two', 'Five', 'It depended on size'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Every member of the Assembly held a single vote, giving small states equal standing.',
          },
          {
            q: 'Collective security means that members would:',
            options: ['Act together against an aggressor', 'Disarm completely', 'Trade only with each other', 'Accept the League\u2019s army'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Members agreed to act together, usually with sanctions, against any state that broke the peace.',
          },
          {
            q: 'Why was the League weakened from the start?',
            options: ['The USA never joined', 'Germany hosted it', 'It had too large an army', 'It excluded Britain'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Wilson failed to get the USA to join the League, removing the world\u2019s strongest economy.',
          },
        ],
      },
      {
        number: 3,
        title: 'The League in the 1930s and Its Failure',
        notes: [
          'The Manchurian Crisis showed that the League could not force a great power to withdraw.',
          'The Abyssinian Crisis destroyed the League\u2019s credibility because sanctions excluded oil and the Hoare-Laval Pact suggested bargaining with the aggressor.',
          'The Depression made members unwilling to risk trade and jobs on collective security.',
        ],
        facts: [
          { term: 'Manchurian Crisis', definition: 'Japan\u2019s invasion of Manchuria in 1931, which the League failed to reverse' },
          { term: 'Abyssinian Crisis', definition: 'Italy\u2019s invasion of Abyssinia in 1935 and the League\u2019s failed response' },
          { term: 'Hoare-Laval Pact', definition: 'A secret plan to give Italy most of Abyssinia, which discredited the League' },
          { term: 'Economic sanctions', definition: 'Restrictions on trade used to punish an aggressor' },
          { term: 'Mukden Incident', definition: 'The 1931 railway explosion Japan used to justify invading Manchuria' },
          { term: 'Disarmament Conference', definition: 'The 1932\u201334 talks that failed when members would not reduce forces' },
        ],
        mcqs: [
          {
            q: 'Which crisis first exposed the League\u2019s inability to act against a great power?',
            options: ['The Corfu Incident', 'The Manchurian Crisis', 'The Munich Agreement', 'The Berlin Blockade'],
            answer: 1,
            difficulty: 'easy',
            explanation: 'Japan ignored the League over Manchuria, and only economic sanctions were applied.',
          },
          {
            q: 'Why did the Abyssinian Crisis damage the League most?',
            options: ['No member attended', 'Key sanctions such as oil were not applied', 'The USA voted against action', 'Italy was never named as aggressor'],
            answer: 1,
            difficulty: 'hard',
            explanation: 'Sanctions excluded raw materials such as oil and steel, so Italy\u2019s invasion continued.',
          },
          {
            q: 'The Hoare-Laval Pact damaged the League because it:',
            options: ['Rewarded the aggressor with territory', 'Dissolved the Assembly', 'Expelled Britain', 'Gave Japan a mandate'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Plans to hand Italy most of Abyssinia made the League look as though it bargained with aggression.',
          },
        ],
      },
    ],
  },
  {
    title: 'The Road to War and the Cold War',
    overview:
      'Hitler\u2019s foreign policy broke the peace of Versailles step by step, and appeasement failed to stop it. Once that war ended, the old alliance split into the Cold War, fought through containment in Korea, Cuba and Vietnam.',
    objectives: [
      'Describe the stages of Hitler\u2019s foreign policy up to 1939.',
      'Explain the causes of the Cold War and who was to blame.',
      'Explain how the USA tried to contain communism between 1950 and 1975.',
    ],
    examTip:
      'For Cold War blame questions, give evidence for the Soviet view and the US view, then reach your own justified judgement. A one-sided answer caps low.',
    chapters: [
      {
        number: 4,
        title: 'Hitler\u2019s Foreign Policy and the Outbreak of War',
        notes: [
          'Hitler aimed to overturn Versailles, unite all German speakers and gain Lebensraum in the east.',
          'He rearmed, remilitarised the Rhineland and completed the Anschluss without a shot being fired.',
          'Britain and France followed appeasement until the invasion of Poland in September 1939 forced war.',
        ],
        facts: [
          { term: 'Lebensraum', definition: 'Hitler\u2019s aim of gaining living space in eastern Europe' },
          { term: 'Rearmament', definition: 'Hitler\u2019s public rebuilding of the armed forces from 1935' },
          { term: 'Rhineland remilitarisation', definition: 'Hitler moving troops into the demilitarised Rhineland in 1936' },
          { term: 'Anschluss', definition: 'The union of Germany and Austria in March 1938' },
          { term: 'Munich Agreement', definition: 'The 1938 deal giving Germany the Sudetenland from Czechoslovakia' },
          { term: 'Nazi-Soviet Pact', definition: 'The 1939 agreement between Hitler and Stalin not to attack each other' },
        ],
        mcqs: [
          {
            q: 'What did Lebensraum mean in Hitler\u2019s foreign policy?',
            options: ['An alliance with Britain', 'Living space for Germans in the east', 'Disarmament of France', 'Return of African colonies'],
            answer: 1,
            difficulty: 'easy',
            explanation: 'Lebensraum was the goal of acquiring territory in eastern Europe for German settlement.',
          },
          {
            q: 'The Nazi-Soviet Pact of August 1939 made war more likely because it:',
            options: ['Protected Hitler from a two-front war', 'Ended relations with Italy', 'Gave Poland to the USSR only', 'Forced Britain to disarm'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'The pact removed the threat of Soviet opposition, so Hitler invaded Poland in September 1939.',
          },
          {
            q: 'Appeasement was based on the belief that:',
            options: ['Satisfying limited demands would prevent a wider war', 'Germany could never be a threat', 'The League would stop Hitler', 'Stalin would defend Poland'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Britain hoped that meeting Hitler\u2019s early claims would avoid another devastating war.',
          },
        ],
      },
      {
        number: 5,
        title: 'The Origins of the Cold War',
        notes: [
          'The USA and USSR disagreed fundamentally about private property, elections and control of eastern Europe.',
          'The Yalta and Potsdam conferences settled some issues but left Germany divided and eastern Europe under Soviet influence.',
          'The Truman Doctrine and Marshall Plan were the American response, met by the Berlin Blockade and NATO.',
        ],
        facts: [
          { term: 'Cold War', definition: 'The rivalry between the USA and USSR fought without direct war between them' },
          { term: 'Yalta Conference', definition: 'The February 1945 meeting that divided Germany into zones' },
          { term: 'Potsdam Conference', definition: 'The July 1945 meeting where disputes over Poland and reparations hardened' },
          { term: 'Truman Doctrine', definition: 'The 1947 promise to support nations resisting communism' },
          { term: 'Marshall Plan', definition: 'American financial aid that rebuilt Western Europe and resisted communism' },
          { term: 'Berlin Blockade', definition: 'Stalin\u2019s 1948\u201349 attempt to force the West out of Berlin' },
        ],
        mcqs: [
          {
            q: 'The Berlin Blockade was ended by:',
            options: ['The Berlin Airlift', 'A Soviet withdrawal from Germany', 'The Warsaw Pact', 'The Marshall Plan'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Western aircraft supplied West Berlin by air for almost a year until Stalin lifted the blockade.',
          },
          {
            q: 'The Marshall Plan was intended to:',
            options: ['Rebuild Western Europe and weaken the appeal of communism', 'Build the Berlin Wall', 'Create the Warsaw Pact', 'Divide Germany into more zones'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Aid encouraged prosperity, aiming to make communist parties less attractive in Western Europe.',
          },
          {
            q: 'Which best explains the division of Berlin?',
            options: ['Germany was divided into zones of occupation', 'Berlin voted to split', 'The League of Nations split the city', 'France annexed the city'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Germany was split into four zones, and Berlin, inside the Soviet zone, was split the same way.',
          },
        ],
      },
      {
        number: 6,
        title: 'Containment: Korea, Cuba and Vietnam',
        notes: [
          'Containment meant stopping the spread of communism rather than rolling it back.',
          'Korea ended in stalemate, while Cuba ended in withdrawal of Soviet missiles but a lasting communist state.',
          'Vietnam showed the limits of containment, with heavy costs and eventual US withdrawal.',
        ],
        facts: [
          { term: 'Containment', definition: 'The US policy of stopping communism spreading beyond where it already existed' },
          { term: 'Domino theory', definition: 'The belief that one country falling to communism would cause its neighbours to fall' },
          { term: 'Korean War', definition: 'The 1950\u201353 war that ended in division at the 38th parallel' },
          { term: 'Cuban Missile Crisis', definition: 'The 1962 standoff over Soviet missiles in Cuba' },
          { term: 'Bay of Pigs', definition: 'The failed 1961 US-backed invasion of Cuba' },
          { term: 'Warsaw Pact', definition: 'The 1955 Soviet-led military alliance of eastern European states' },
        ],
        mcqs: [
          {
            q: 'Containment aimed to:',
            options: ['Destroy existing communist states', 'Stop communism spreading further', 'End all foreign alliances', 'Unite Germany'],
            answer: 1,
            difficulty: 'easy',
            explanation: 'Containment accepted existing communist states but worked to prevent further expansion.',
          },
          {
            q: 'The Korean War ended with:',
            options: ['A unified Korea', 'A Chinese takeover', 'Division at the 38th parallel', 'A US invasion of China'],
            answer: 2,
            difficulty: 'medium',
            explanation: 'An armistice in 1953 left Korea divided near the 38th parallel, where it remains.',
          },
          {
            q: 'The outcome of the Cuban Missile Crisis was that:',
            options: ['Soviet missiles were removed from Cuba', 'Cuba became a US ally', 'A nuclear war began', 'NATO was disbanded'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The USSR withdrew its missiles in return for a US promise not to invade Cuba and remove missiles from Turkey.',
          },
        ],
      },
    ],
  },
  {
    title: 'Germany, 1918\u201345 (Depth Study)',
    overview:
      'Germany\u2019s first democracy was born in defeat, survived invasion, hyperinflation and putsch, then collapsed after the Depression. Learn how the Weimar Republic failed and how the Nazis built a totalitarian state.',
    objectives: [
      'Assess the strengths and weaknesses of the Weimar Republic.',
      'Explain how Hitler moved from failure to Chancellor.',
      'Describe how the Nazis controlled Germany and what life was like.',
    ],
    examTip:
      'Use the sources as evidence, not decoration. Quote a phrase, explain what it suggests, then link it to what you know about the period.',
    chapters: [
      {
        number: 7,
        title: 'The Weimar Republic, 1919\u201329',
        notes: [
          'The republic had a proportional voting system and Article 48, both of which later undermined democracy.',
          'Invasion and hyperinflation in 1923 brought the republic close to collapse.',
          'The Dawes Plan, the Rentenmark and Stresemann\u2019s diplomacy produced five more stable years.',
        ],
        facts: [
          { term: 'Weimar Constitution', definition: 'The 1919 democratic constitution of Germany' },
          { term: 'Article 48', definition: 'The clause letting the President rule by decree in an emergency' },
          { term: 'Hyperinflation', definition: 'The 1923 collapse in which money became almost worthless' },
          { term: 'Munich Putsch', definition: 'Hitler\u2019s failed 1923 attempt to seize power in Bavaria' },
          { term: 'Dawes Plan', definition: 'The 1924 agreement rescheduling German reparation payments' },
          { term: 'Gustav Stresemann', definition: 'The Chancellor and Foreign Minister who stabilised the republic' },
        ],
        mcqs: [
          {
            q: 'Article 48 of the Weimar Constitution allowed the President to:',
            options: ['Rule by decree in an emergency', 'Dissolve the army', 'Appoint judges only', 'Cancel elections permanently'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Article 48 permitted emergency rule by decree and was later used to dismantle democracy.',
          },
          {
            q: 'Hyperinflation in 1923 was triggered partly by:',
            options: ['Printing money to pay reparations and striking workers', 'A collapse in world oil prices', 'The Dawes Plan', 'The Munich Putsch'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The government printed money to meet reparations and support strikers, destroying the currency\u2019s value.',
          },
          {
            q: 'Which of these helped stabilise Germany after 1924?',
            options: ['The Dawes Plan', 'The Treaty of Brest-Litovsk', 'The Enabling Act', 'The Munich Putsch'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The Dawes Plan rescheduled reparations and brought American loans into Germany.',
          },
        ],
      },
      {
        number: 8,
        title: 'Hitler\u2019s Rise to Power, 1929\u201333',
        notes: [
          'The Wall Street Crash threw millions out of work and made extreme parties attractive.',
          'The Nazis used propaganda, the SA and the fear of communism to win seats in the Reichstag.',
          'The Reichstag Fire and the Enabling Act let Hitler turn a minority position into dictatorship.',
        ],
        facts: [
          { term: 'Wall Street Crash', definition: 'The 1929 American financial collapse that deepened German unemployment' },
          { term: 'Proportional representation', definition: 'A voting system that allocates seats by share of the vote' },
          { term: 'SA', definition: 'The Nazi stormtroopers who disrupted meetings and intimidated opponents' },
          { term: 'Reichstag Fire', definition: 'The February 1933 fire used to justify emergency powers' },
          { term: 'Enabling Act', definition: 'The March 1933 law allowing Hitler to make laws without the Reichstag' },
          { term: 'Propaganda', definition: 'Information spread to shape opinion, controlled by Goebbels' },
        ],
        mcqs: [
          {
            q: 'The Enabling Act of 1933 was significant because it:',
            options: ['Let Hitler legislate without the Reichstag', 'Created the Weimar Republic', 'Ended the First World War', 'Banned the Nazi Party'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The Act removed the Reichstag as a check on Hitler, completing the legal route to dictatorship.',
          },
          {
            q: 'Nazi support grew fastest after 1929 mainly because:',
            options: ['Unemployment rose sharply in the Depression', 'The army joined the party', 'The League supported Hitler', 'Reparations were cancelled'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Mass unemployment made Nazi promises of work and order attractive to desperate voters.',
          },
          {
            q: 'The Reichstag Fire was used by Hitler to:',
            options: ['Justify emergency powers and arrest communists', 'Postpone the constitution for a year', 'Gain a League of Nations seat', 'End the Munich Putsch'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The fire was blamed on communists, allowing emergency decrees and mass arrests before the March 1933 election.',
          },
        ],
      },
      {
        number: 9,
        title: 'Nazi Control and Life in Nazi Germany',
        notes: [
          'The Nazis used terror through the SS and Gestapo, and consent through propaganda and the Hitler Youth.',
          'The Nuremberg Laws stripped Jewish people of citizenship, and Kristallnacht escalated persecution.',
          'The Four Year Plan prepared the economy for war while women and workers were organised for the state.',
        ],
        facts: [
          { term: 'F\u00fchrerprinzip', definition: 'The Nazi principle that Hitler\u2019s word was the highest law' },
          { term: 'Gestapo', definition: 'The secret police who arrested and interrogated opponents' },
          { term: 'SS', definition: 'The Nazi elite guard that ran the camps and enforced racial policy' },
          { term: 'Hitler Youth', definition: 'The organisation that trained boys in Nazi ideology and military skills' },
          { term: 'Nuremberg Laws', definition: 'The 1935 laws removing citizenship from Jewish Germans' },
          { term: 'Kristallnacht', definition: 'The November 1938 attacks on Jewish homes, shops and synagogues' },
        ],
        mcqs: [
          {
            q: 'The Nuremberg Laws of 1935 did what?',
            options: ['Removed citizenship from Jewish Germans', 'Created the Gestapo', 'Introduced the Four Year Plan', 'Banned the Hitler Youth'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The laws stripped Jewish people of citizenship and banned marriage between Jewish and non-Jewish Germans.',
          },
          {
            q: 'The Gestapo were:',
            options: ['The secret police', 'The air force', 'A youth organisation', 'A trade union'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The Gestapo used surveillance, arrest and torture to crush opposition.',
          },
          {
            q: 'The Four Year Plan of 1936 aimed to:',
            options: ['Prepare the economy for war', 'Restore the Weimar Constitution', 'Reduce military spending', 'Rebuild the League of Nations'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Goering\u2019s plan pushed rearmament and self-sufficiency in preparation for war.',
          },
        ],
      },
    ],
  },
  {
    title: 'Russia, 1905\u201341 (Depth Study)',
    overview:
      'A failed revolution in 1905, a successful one in 1917 and a brutal civil war transformed Russia. Learn how the Tsar fell, how the Bolsheviks took power, and how Stalin then built a totalitarian state.',
    objectives: [
      'Explain why the 1905 Revolution failed to overthrow the Tsar.',
      'Describe how the Bolsheviks seized and held power in 1917.',
      'Explain how Stalin rose to power and controlled the USSR.',
    ],
    examTip:
      'Distinguish long-term causes from triggers. "Poverty and land hunger made revolution likely; the bread queues in Petrograd made it happen in February" shows that distinction.',
    chapters: [
      {
        number: 10,
        title: 'The 1905 Revolution and the End of Tsardom',
        notes: [
          'Russia was an autocracy with a small industrial base and a huge, poor peasant population.',
          'Bloody Sunday turned peaceful protest into widespread strikes, mutinies and uprisings.',
          'The October Manifesto promised a Duma and civil rights, but the Fundamental Laws restored the Tsar\u2019s power.',
        ],
        facts: [
          { term: 'Autocracy', definition: 'Rule by one person with unrestricted power' },
          { term: 'Bloody Sunday', definition: 'The 1905 shooting of peaceful protesters outside the Winter Palace' },
          { term: 'October Manifesto', definition: 'The Tsar\u2019s 1905 promise of a Duma and civil rights' },
          { term: 'Duma', definition: 'The Russian parliament created after the 1905 Revolution' },
          { term: 'Fundamental Laws', definition: 'The 1906 laws that restored the Tsar\u2019s authority over the Duma' },
          { term: 'Okhrana', definition: 'The Tsar\u2019s secret police' },
        ],
        mcqs: [
          {
            q: 'Bloody Sunday took place in:',
            options: ['1905', '1914', '1917', '1921'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'In January 1905 troops fired on protesters, triggering the 1905 Revolution.',
          },
          {
            q: 'The October Manifesto promised:',
            options: ['A Duma and civil rights', 'The abolition of the monarchy', 'Land to all peasants immediately', 'An end to the army'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'The Tsar promised a parliament and freedoms to end the strikes, then limited them later.',
          },
          {
            q: 'Why did the 1905 Revolution fail?',
            options: ['The army remained loyal and the opposition was divided', 'The Duma abolished itself', 'Foreign armies invaded', 'The Okhrana joined the protesters'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'Loyal troops crushed resistance while the Tsar split opponents with concessions.',
          },
        ],
      },
      {
        number: 11,
        title: 'The Bolshevik Revolution and the Civil War',
        notes: [
          'War, food shortages and the loss of army loyalty brought down the Tsar in February 1917.',
          'The Provisional Government failed to end the war or give land, while the Soviets held real authority.',
          'Lenin\u2019s April Theses and the October Revolution brought the Bolsheviks to power, and the Civil War consolidated it.',
        ],
        facts: [
          { term: 'February Revolution', definition: 'The 1917 uprising that ended Tsarist rule' },
          { term: 'Provisional Government', definition: 'The temporary government that replaced the Tsar in 1917' },
          { term: 'April Theses', definition: 'Lenin\u2019s 1917 programme of peace, land and all power to the Soviets' },
          { term: 'October Revolution', definition: 'The Bolshevik seizure of power in November 1917' },
          { term: 'Treaty of Brest-Litovsk', definition: 'The 1918 treaty that took Russia out of the First World War' },
          { term: 'Cheka', definition: 'The Bolshevik secret police formed in 1917' },
        ],
        mcqs: [
          {
            q: 'The April Theses called for:',
            options: ['Peace, land and all power to the Soviets', 'Continued war against Germany', 'A new Tsar', 'An alliance with Britain'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Lenin argued for ending the war, redistributing land and transferring power to the Soviets.',
          },
          {
            q: 'The Treaty of Brest-Litovsk was signed because Lenin wanted to:',
            options: ['End Russian involvement in the First World War', 'Gain territory from Germany', 'Join the League of Nations', 'Create the USSR'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Lenin accepted harsh terms to secure peace and concentrate on holding power at home.',
          },
          {
            q: 'The Bolsheviks won the Civil War partly because:',
            options: ['They controlled the railways and central heartland', 'They had support from the League', 'The Whites were united', 'They had no opposition'],
            answer: 0,
            difficulty: 'hard',
            explanation: 'Control of central Russia, industry and railways let them move troops and supplies efficiently.',
          },
        ],
      },
      {
        number: 12,
        title: 'Stalin\u2019s Rise and Control of the USSR',
        notes: [
          'Stalin used his position as General Secretary to place supporters in key posts and outmanoeuvre Trotsky.',
          'Socialism in one country appealed to the party more than permanent revolution.',
          'The Five-Year Plans, collectivisation, the purges and the cult of personality built a totalitarian state.',
        ],
        facts: [
          { term: 'Socialism in one country', definition: 'Stalin\u2019s policy of building socialism in the USSR alone' },
          { term: 'General Secretary', definition: 'The post that let Stalin control party appointments' },
          { term: 'Trotsky', definition: 'Stalin\u2019s main rival, who favoured permanent revolution' },
          { term: 'Five-Year Plans', definition: 'State plans setting targets for heavy industry' },
          { term: 'Collectivisation', definition: 'Merging peasant farms into large state-controlled units' },
          { term: 'Great Purges', definition: 'The 1936\u201338 terror that removed real and imagined opponents' },
        ],
        mcqs: [
          {
            q: 'Stalin\u2019s main advantage in the leadership struggle was his role as:',
            options: ['General Secretary, controlling appointments', 'Head of the Red Army', 'Foreign Minister', 'Head of the Cheka'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'As General Secretary Stalin appointed loyal supporters across the party machine.',
          },
          {
            q: 'Collectivisation meant:',
            options: ['Combining small farms into state-controlled units', 'Selling land to private owners', 'Ending all grain production', 'Restoring the Duma'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Peasant farms were merged into collective farms so the state could control grain supply.',
          },
          {
            q: 'Which policy did Stalin stress after Lenin\u2019s death?',
            options: ['Socialism in one country', 'Permanent revolution', 'Free elections', 'Restoring the Tsar'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Stalin argued the USSR could build socialism alone, whereas Trotsky stressed spreading revolution.',
          },
        ],
      },
    ],
  },
];