import type { ScienceUnit } from './science/types';

// English Language — four units, twelve chapters, each with its own fact bank.
// Every chapter expands into a full 15-question quiz in ./science/drills.
export const englishLanguageUnits: ScienceUnit[] = [
  {
    title: 'Reading and Comprehension',
    overview:
      'The reading paper rewards close attention to what a text actually says and suggests. Learn to separate stated fact from inference, and always support a point with a quotation.',
    objectives: [
      'Skim and scan a text efficiently for gist and detail.',
      'Draw supported inferences from clues in the writing.',
      'Analyse the effect of a writer\u2019s language choices.',
    ],
    examTip:
      'Answer using your own words and anchor every point with a short quotation. Copying a whole sentence usually earns nothing.',
    chapters: [
      {
        number: 1,
        title: 'Skimming, Scanning and Reading for Gist',
        notes: [
          'Skim first for the overall meaning, then scan for the specific detail a question asks for.',
          'The topic sentence of a paragraph usually carries its main idea.',
          'Headings and subheadings reveal the structure of a text before you read it closely.',
        ],
        facts: [
          { term: 'Skimming', definition: 'Reading quickly to grasp the general meaning of a text' },
          { term: 'Scanning', definition: 'Looking quickly through a text for one specific piece of information' },
          { term: 'Gist', definition: 'The main overall meaning of a text' },
          { term: 'Topic sentence', definition: 'The sentence that states the main idea of a paragraph' },
          { term: 'Subheading', definition: 'A small heading used to group related information in a text' },
          { term: 'Register', definition: 'The level of formality in language, suited to audience and purpose' },
          { term: 'Explicit information', definition: 'Facts stated directly and clearly in the text' },
        ],
        mcqs: [
          {
            q: 'Which reading approach is best for finding a single date in a long article?',
            options: ['Scanning', 'Skimming', 'Proofreading', 'Paraphrasing'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Scanning means moving your eyes quickly to locate one specific detail.',
          },
          {
            q: 'The main overall meaning of a passage is called its:',
            options: ['gist', 'register', 'subheading', 'draft'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The gist is the general sense of a text, captured by skimming.',
          },
        ],
      },
      {
        number: 2,
        title: 'Inference and Reading Between the Lines',
        notes: [
          'An inference is a conclusion built from clues, not a guess pulled from nowhere.',
          'Tone shows the writer\u2019s attitude, often through a single loaded word.',
          'Watch for bias: a text can be accurate in detail yet unfair in emphasis.',
        ],
        facts: [
          { term: 'Inference', definition: 'A conclusion drawn from clues in the text rather than stated directly' },
          { term: 'Implication', definition: 'A meaning suggested by the text without being said outright' },
          { term: 'Connotation', definition: 'The feeling or association a word carries beyond its literal meaning' },
          { term: 'Tone', definition: 'The writer\u2019s attitude, conveyed through word choice' },
          { term: 'Irony', definition: 'Saying the opposite of what is meant, for effect' },
          { term: 'Bias', definition: 'An unfair leaning towards one side of an argument' },
          { term: 'Evidence', definition: 'A quotation or detail used to support a point' },
        ],
        mcqs: [
          {
            q: 'Reading between the lines to reach a supported conclusion is called:',
            options: ['Inference', 'Scanning', 'Summarising', 'Proofreading'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Inference means using clues in the text to work out what is implied.',
          },
          {
            q: 'A text that presents only one side of a debate shows:',
            options: ['Bias', 'Gist', 'Register', 'Form'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Presenting one side unfairly is bias; a balanced text would weigh both.',
          },
        ],
      },
      {
        number: 3,
        title: 'Analysing Language in a Text',
        notes: [
          'Name the technique, quote it, then explain the effect on the reader.',
          'Never stop at labelling a simile \u2014 say what picture it creates.',
          'Group words by their semantic field to comment on a writer\u2019s pattern of choice.',
        ],
        facts: [
          { term: 'Imagery', definition: 'Language that appeals to the senses to create a picture' },
          { term: 'Simile', definition: 'A comparison using the words like or as' },
          { term: 'Metaphor', definition: 'A comparison that states one thing is another' },
          { term: 'Personification', definition: 'Giving human qualities to non-human things' },
          { term: 'Semantic field', definition: 'A group of words connected by a shared theme' },
          { term: 'Repetition', definition: 'Using a word or phrase again for emphasis' },
          { term: 'Emotive language', definition: 'Words chosen to stir the reader\u2019s feelings' },
        ],
        mcqs: [
          {
            q: 'The wind screamed through the valley is an example of:',
            options: ['Personification', 'Simile', 'Alliteration', 'Irony'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The wind is given the human ability to scream, which is personification.',
          },
          {
            q: 'Which comment analyses language rather than just labelling it?',
            options: [
              'The verb "screamed" makes the valley feel hostile and unsafe',
              'There is a verb in the sentence',
              'The sentence is quite short',
              'The writer uses personification',
            ],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Analysis explains the effect on the reader; naming the technique alone is not analysis.',
          },
        ],
      },
    ],
  },
  {
    title: 'Analytical and Directed Writing',
    overview:
      'Directed writing is judged on how well you match form, audience and purpose. Plan the shape of the response before you write a single sentence.',
    objectives: [
      'Identify the form, audience and purpose of a task.',
      'Summarise clearly and within the word limit.',
      'Construct a reasoned argument using persuasive devices.',
    ],
    examTip:
      'Each text type has conventions \u2014 an article needs a headline, a speech needs direct address. Match the conventions or lose easy marks.',
    chapters: [
      {
        number: 4,
        title: 'Text Types, Audience, Purpose and Form',
        notes: [
          'Purpose decides tone: to inform, persuade, advise, entertain or argue.',
          'Register must fit the audience \u2014 a letter to a head teacher is not a text to a friend.',
          'Learn the conventions of a letter, article, speech, report and review.',
        ],
        facts: [
          { term: 'Purpose', definition: 'The reason a text is written, such as to inform, persuade or entertain' },
          { term: 'Audience', definition: 'The reader or group a text is aimed at' },
          { term: 'Form', definition: 'The shape a text takes, such as a letter, article or speech' },
          { term: 'Register', definition: 'The level of formality suited to the audience and purpose' },
          { term: 'Conventions', definition: 'The expected features and layout of a particular text type' },
          { term: 'Formal writing', definition: 'Writing that follows standard grammar and avoids slang' },
          { term: 'Informal writing', definition: 'Relaxed writing suited to friends or a familiar audience' },
        ],
        mcqs: [
          {
            q: 'A speech to a school assembly should mainly use which register?',
            options: ['Formal, with direct address', 'Informal, with slang', 'A list of bullet points', 'Notes without sentences'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A public speech suits formal register plus direct address to the audience.',
          },
          {
            q: 'The layout and expected features of a text type are its:',
            options: ['conventions', 'connotations', 'connectives', 'clauses'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Conventions are the recognised features of a form such as a letter or article.',
          },
        ],
      },
      {
        number: 5,
        title: 'Summarising and Paraphrasing',
        notes: [
          'A summary keeps only the points that answer the question, not everything in the text.',
          'Paraphrase means changing the words while keeping the meaning exact.',
          'Write summaries in continuous prose and stay inside the word limit.',
        ],
        facts: [
          { term: 'Summary', definition: 'A shortened version that keeps only the main points' },
          { term: 'Paraphrase', definition: 'Restating a passage in your own words while keeping the meaning' },
          { term: 'Word limit', definition: 'The maximum number of words allowed in an answer' },
          { term: 'Concision', definition: 'Expressing a point in as few words as possible' },
          { term: 'Key point', definition: 'An idea that directly answers the question asked' },
          { term: 'Connectives', definition: 'Words that link ideas, such as however and therefore' },
          { term: 'Continuous prose', definition: 'Writing in sentences and paragraphs rather than bullet points' },
        ],
        mcqs: [
          {
            q: 'A summary should include:',
            options: ['Only the points that answer the question', 'Every detail from the text', 'Direct copies of whole sentences', 'Your personal opinion'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A summary selects the relevant main points and leaves out peripheral detail.',
          },
          {
            q: 'Restating a passage in your own words is called:',
            options: ['Paraphrasing', 'Scanning', 'Quoting', 'Annotating'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Paraphrasing keeps the meaning but changes the wording.',
          },
        ],
      },
      {
        number: 6,
        title: 'Writing to Argue, Persuade and Advise',
        notes: [
          'An argument needs a clear position, developed reasons and evidence.',
          'Persuasion appeals to both logic and emotion \u2014 pair statistics with feeling.',
          'Concede a counter-argument early, then dismantle it with evidence.',
        ],
        facts: [
          { term: 'Argument', definition: 'A case supported by reasons and evidence' },
          { term: 'Persuasion', definition: 'Writing designed to change the reader\u2019s point of view' },
          { term: 'Counter-argument', definition: 'A point that challenges the writer\u2019s position' },
          { term: 'Direct address', definition: 'Speaking straight to the reader using you' },
          { term: 'Anecdote', definition: 'A short personal story used to support a point' },
          { term: 'Rule of three', definition: 'Grouping three items together for emphasis' },
          { term: 'Call to action', definition: 'An instruction telling the reader what to do next' },
        ],
        mcqs: [
          {
            q: 'Grouping three phrases for emphasis is called the:',
            options: ['Rule of three', 'Power of one', 'Second person', 'Semantic field'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Three items in a row create rhythm and emphasis \u2014 the rule of three.',
          },
          {
            q: 'What is the main purpose of a counter-argument in persuasive writing?',
            options: ['To acknowledge an opposing view and strengthen your case', 'To copy the other side', 'To confuse the reader', 'To avoid stating a position'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Answering an objection shows you have considered alternatives and makes your case stronger.',
          },
        ],
      },
    ],
  },
  {
    title: 'Descriptive and Narrative Writing',
    overview:
      'Creative writing marks come from precise detail and controlled structure. Slow down the moment, choose striking words and let action reveal feeling.',
    objectives: [
      'Write description that appeals to all five senses.',
      'Structure a narrative with a clear climax and resolution.',
      'Create a consistent voice, character and setting.',
    ],
    examTip:
      'Replace vague words with precise ones. "Walked" becomes "shuffled", "big" becomes "towering". Specificity earns the mark.',
    chapters: [
      {
        number: 7,
        title: 'Descriptive Writing and Imagery',
        notes: [
          'Show, don\u2019t tell: reveal fear through shaking hands, not the word "afraid".',
          'Use all five senses so the description feels physical.',
          'Atmosphere is built from a consistent choice of detail, not one clever sentence.',
        ],
        facts: [
          { term: 'Sensory detail', definition: 'Description built from sight, sound, smell, touch and taste' },
          { term: 'Show, don\u2019t tell', definition: 'Revealing feelings through action and detail instead of naming them' },
          { term: 'Pathetic fallacy', definition: 'Giving weather or scenery the mood of the scene' },
          { term: 'Vivid verb', definition: 'A precise, energetic verb that creates a clear picture' },
          { term: 'Adjective', definition: 'A word that describes a noun' },
          { term: 'Atmosphere', definition: 'The mood or feeling created in a piece of writing' },
          { term: 'Precise noun', definition: 'A specific noun used instead of a general one' },
        ],
        mcqs: [
          {
            q: 'Revealing a character\u2019s nerves through their shaking hands is an example of:',
            options: ['Show, don\u2019t tell', 'Pathetic fallacy', 'Direct address', 'The rule of three'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Showing feeling through physical detail rather than naming it is show, don\u2019t tell.',
          },
          {
            q: 'Which sentence uses the more precise verb?',
            options: ['He shuffled to the door', 'He went to the door', 'He moved', 'He did a thing'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The verb "shuffled" creates a specific picture of how the person moved.',
          },
        ],
      },
      {
        number: 8,
        title: 'Narrative Structure and Pacing',
        notes: [
          'A story needs exposition, rising action, climax and resolution.',
          'Shorten sentences to speed up action; lengthen them to slow a moment down.',
          'A cliffhanger ending leaves the reader unsettled rather than comfortable.',
        ],
        facts: [
          { term: 'Narrative', definition: 'A piece of writing that tells a story' },
          { term: 'Plot', definition: 'The sequence of events in a story' },
          { term: 'Exposition', definition: 'The opening that sets out setting and characters' },
          { term: 'Climax', definition: 'The most dramatic turning point in a story' },
          { term: 'Resolution', definition: 'The ending where the conflict is settled' },
          { term: 'Cliffhanger', definition: 'An ending that leaves the reader in suspense' },
          { term: 'Pacing', definition: 'Controlling how quickly the story moves through a scene' },
        ],
        mcqs: [
          {
            q: 'The most dramatic turning point of a story is its:',
            options: ['climax', 'exposition', 'resolution', 'setting'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The climax is the point of greatest tension, where the conflict peaks.',
          },
          {
            q: 'An ending that leaves the reader in suspense is a:',
            options: ['cliffhanger', 'resolution', 'plot', 'premise'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A cliffhanger deliberately withholds the outcome to create suspense.',
          },
        ],
      },
      {
        number: 9,
        title: 'Creating Voice, Character and Setting',
        notes: [
          'Keep one narrative perspective \u2014 jumping between first and third person confuses the reader.',
          'Dialogue must reveal character, not just fill space.',
          'Foreshadowing plants details the reader only understands later.',
        ],
        facts: [
          { term: 'First person', definition: 'Narration using I, where the narrator takes part in the action' },
          { term: 'Third person', definition: 'Narration using he, she or they, from outside the events' },
          { term: 'Characterisation', definition: 'The methods used to build a character\u2019s personality' },
          { term: 'Dialogue', definition: 'Speech between characters in a text' },
          { term: 'Setting', definition: 'The place and time in which a story happens' },
          { term: 'Foreshadowing', definition: 'Hints about events that will happen later' },
          { term: 'Motif', definition: 'A repeated image or idea that carries meaning' },
        ],
        mcqs: [
          {
            q: 'Narration using "I" is written in the:',
            options: ['first person', 'third person', 'second person', 'omniscient voice'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'First-person narration uses I and places the narrator inside the story.',
          },
          {
            q: 'Planting a small detail early that matters later is called:',
            options: ['Foreshadowing', 'Foreshortening', 'Pacing', 'Paraphrasing'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Foreshadowing hints at later events, rewarding a careful reader.',
          },
        ],
      },
    ],
  },
  {
    title: 'Grammar, Punctuation and Accuracy',
    overview:
      'Accuracy marks are the easiest to win and the easiest to lose. Learn sentence types and punctuation rules, then proofread every answer.',
    objectives: [
      'Vary sentence structure for clarity and effect.',
      'Use commas, semicolons, colons and speech marks correctly.',
      'Proofread for spelling, agreement and ambiguity.',
    ],
    examTip:
      'Leave two minutes to proofread. Checking homophones (their, there, they\u2019re) often recovers several accuracy marks.',
    chapters: [
      {
        number: 10,
        title: 'Sentence Structure and Variety',
        notes: [
          'A simple sentence has one main clause; a compound sentence joins two.',
          'A complex sentence adds a subordinate clause for detail or condition.',
          'Vary sentence length \u2014 a short sentence after a long one lands hard.',
        ],
        facts: [
          { term: 'Simple sentence', definition: 'A sentence with one main clause' },
          { term: 'Compound sentence', definition: 'Two main clauses joined by a conjunction' },
          { term: 'Complex sentence', definition: 'A main clause with at least one subordinate clause' },
          { term: 'Subordinate clause', definition: 'A clause that depends on the main clause and cannot stand alone' },
          { term: 'Clause', definition: 'A group of words containing a subject and a verb' },
          { term: 'Conjunction', definition: 'A word that joins clauses, such as and, but or because' },
          { term: 'Sentence variety', definition: 'Varying sentence length and type for effect' },
        ],
        mcqs: [
          {
            q: 'A sentence containing one main clause and one subordinate clause is:',
            options: ['Complex', 'Simple', 'Compound', 'Incomplete'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A main clause plus a subordinate clause makes a complex sentence.',
          },
          {
            q: 'Which word is a conjunction?',
            options: ['because', 'quickly', 'blue', 'table'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Because joins clauses together, so it is a conjunction.',
          },
        ],
      },
      {
        number: 11,
        title: 'Punctuation and Speech',
        notes: [
          'A semicolon joins two complete, closely related sentences.',
          'A colon introduces a list or an explanation, never a fragment.',
          'Punctuate speech with inverted commas and a comma before the reporting clause.',
        ],
        facts: [
          { term: 'Comma', definition: 'A punctuation mark separating items or clauses' },
          { term: 'Semicolon', definition: 'A mark that joins two closely related main clauses' },
          { term: 'Colon', definition: 'A mark introducing a list or an explanation' },
          { term: 'Apostrophe', definition: 'A mark showing possession or a missing letter' },
          { term: 'Inverted commas', definition: 'Marks enclosing direct speech or a quotation' },
          { term: 'Ellipsis', definition: 'Three dots showing omission or a trailing off of thought' },
          { term: 'Dash', definition: 'A mark adding an aside or a dramatic pause' },
        ],
        mcqs: [
          {
            q: 'Which punctuation mark correctly joins two closely related main clauses?',
            options: ['Semicolon', 'Comma', 'Apostrophe', 'Hyphen'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A semicolon links two complete clauses that belong closely together.',
          },
          {
            q: 'Which sentence punctuates direct speech correctly?',
            options: ['\u201cCome here,\u201d she said.', '\u201cCome here\u201d she said.', 'Come here, she said.', '\u201cCome here,\u201d She said.'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Use inverted commas and a comma before the lowercase reporting clause.',
          },
        ],
      },
      {
        number: 12,
        title: 'Spelling, Vocabulary and Proofreading',
        notes: [
          'Check homophones by substituting the word to test the meaning.',
          'A singular subject takes a singular verb \u2014 read the sentence aloud to catch slips.',
          'One paragraph should carry one idea, opened by its topic sentence.',
        ],
        facts: [
          { term: 'Homophone', definition: 'Words that sound the same but are spelt differently and mean different things' },
          { term: 'Proofreading', definition: 'Checking written work for errors before submitting it' },
          { term: 'Subject-verb agreement', definition: 'Matching a singular subject with a singular verb' },
          { term: 'Paragraph', definition: 'A group of sentences about one idea' },
          { term: 'Spelling', definition: 'Forming words with the correct letters' },
          { term: 'Synonym', definition: 'A word with a similar meaning to another' },
          { term: 'Antonym', definition: 'A word with the opposite meaning to another' },
          { term: 'Ambiguity', definition: 'A phrase that can be understood in more than one way' },
        ],
        mcqs: [
          {
            q: 'Which sentence is correct?',
            options: ['They\u2019re going to the shops.', 'Their going to the shops.', 'There going to the shops.', 'They\u2019re going too the shops.'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'They\u2019re is the contraction of they are, which fits the sentence.',
          },
          {
            q: 'A word with the opposite meaning to another is a(n):',
            options: ['antonym', 'synonym', 'homophone', 'adverb'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'An antonym is an opposite; a synonym is a similar word.',
          },
        ],
      },
    ],
  },
];