import type { ScienceUnit } from './science/types';

// English Literature — four units, twelve chapters, each with its own fact bank.
// Every chapter expands into a full 15-question quiz in ./science/drills.
export const englishLiteratureUnits: ScienceUnit[] = [
  {
    title: 'Reading Poetry',
    overview:
      'Poetry is analysed at three levels: how it is built, what images it creates, and how it sounds. Comment on all three rather than only retelling the poem.',
    objectives: [
      'Identify form, structure and rhyme in a poem.',
      'Explain how imagery and figurative language create meaning.',
      'Analyse sound devices and rhythm for effect.',
    ],
    examTip:
      'Never write "the poem uses a metaphor". Say what the metaphor suggests and how it shapes the reader\u2019s response.',
    chapters: [
      {
        number: 1,
        title: 'Form, Structure and Rhyme',
        notes: [
          'Form is the type of poem; structure is how it is arranged on the page.',
          'Enjambment pushes the reader forwards; a caesura stops them dead.',
          'A couplet at the end of a stanza often delivers a conclusion or a twist.',
        ],
        facts: [
          { term: 'Sonnet', definition: 'A fourteen-line poem with a fixed rhyme scheme' },
          { term: 'Stanza', definition: 'A group of lines forming a unit in a poem' },
          { term: 'Rhyme scheme', definition: 'The pattern of rhymes at the ends of lines' },
          { term: 'Free verse', definition: 'Poetry with no fixed metre or rhyme scheme' },
          { term: 'Enjambment', definition: 'A sentence running past the end of a line without a pause' },
          { term: 'Caesura', definition: 'A pause within a line of poetry' },
          { term: 'Couplet', definition: 'Two rhyming lines, often closing a stanza' },
        ],
        mcqs: [
          {
            q: 'A poem with no fixed metre or rhyme scheme is written in:',
            options: ['Free verse', 'A sonnet', 'Blank verse', 'A couplet'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Free verse has no regular rhyme or metre.',
          },
          {
            q: 'A sentence that continues past the line break is called:',
            options: ['Enjambment', 'Caesura', 'Sibilance', 'Assonance'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Enjambment runs the sense on to the next line without a pause.',
          },
        ],
      },
      {
        number: 2,
        title: 'Imagery and Figurative Language',
        notes: [
          'Imagery appeals to the senses and builds a physical picture.',
          'An extended metaphor is sustained across several lines, shaping the whole poem.',
          'An oxymoron forces two opposites together to express contradiction or tension.',
        ],
        facts: [
          { term: 'Imagery', definition: 'Language that appeals to the senses to create a picture' },
          { term: 'Simile', definition: 'A comparison using the words like or as' },
          { term: 'Metaphor', definition: 'A comparison that states one thing is another' },
          { term: 'Personification', definition: 'Giving human qualities to non-human things' },
          { term: 'Extended metaphor', definition: 'A metaphor sustained across several lines or a whole poem' },
          { term: 'Symbol', definition: 'An object that stands for a larger idea' },
          { term: 'Oxymoron', definition: 'Two contradictory words placed together for effect' },
        ],
        mcqs: [
          {
            q: 'Two contradictory words placed together for effect form a(n):',
            options: ['Oxymoron', 'Simile', 'Couplet', 'Sonnet'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'An oxymoron pairs opposites, such as "bittersweet" or "cold fire".',
          },
          {
            q: 'A metaphor that runs through the whole poem is called:',
            options: ['An extended metaphor', 'An enjambment', 'A caesura', 'A motif only'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'An extended metaphor is sustained across several lines or the entire poem.',
          },
        ],
      },
      {
        number: 3,
        title: 'Sound Devices and Rhythm',
        notes: [
          'Sound devices reinforce meaning \u2014 a hissing sibilance can suggest secrecy or menace.',
          'Metre is the regular pattern of stressed and unstressed syllables.',
          'Iambic pentameter gives a steady, speech-like heartbeat to a line.',
        ],
        facts: [
          { term: 'Alliteration', definition: 'Repetition of initial consonant sounds in nearby words' },
          { term: 'Assonance', definition: 'Repetition of vowel sounds in nearby words' },
          { term: 'Onomatopoeia', definition: 'A word that imitates the sound it describes' },
          { term: 'Sibilance', definition: 'A hissing effect created by repeated s or sh sounds' },
          { term: 'Metre', definition: 'The regular rhythm of stressed and unstressed syllables' },
          { term: 'Iambic pentameter', definition: 'A line of five unstressed-stressed pairs' },
          { term: 'Rhythm', definition: 'The pattern of beats created by stress in a line' },
        ],
        mcqs: [
          {
            q: 'A word that imitates the sound it describes is:',
            options: ['Onomatopoeia', 'Alliteration', 'Assonance', 'Sibilance'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Onomatopoeic words such as "crash" or "whisper" mimic real sounds.',
          },
          {
            q: 'Iambic pentameter contains how many stressed beats per line?',
            options: ['Five', 'Four', 'Ten', 'Seven'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Five unstressed-stressed pairs give five stressed beats per line.',
          },
        ],
      },
    ],
  },
  {
    title: 'Prose and the Novel',
    overview:
      'Prose analysis asks who is telling the story, what the writer builds through character and setting, and how themes are shaped by structure.',
    objectives: [
      'Distinguish narrative voices and their effects.',
      'Analyse how character and setting are constructed.',
      'Explain how structure develops theme.',
    ],
    examTip:
      'Choose two or three precise moments rather than retelling the plot. Depth on a short passage beats a summary of the whole novel.',
    chapters: [
      {
        number: 4,
        title: 'Narrative Voice and Point of View',
        notes: [
          'The narrator is not the writer \u2014 separate the voice from the author.',
          'An omniscient narrator knows every mind; a limited narrator knows one.',
          'An unreliable narrator makes the reader question everything they are told.',
        ],
        facts: [
          { term: 'Narrator', definition: 'The voice telling a story' },
          { term: 'First-person narrator', definition: 'A narrator who takes part in the story, using I' },
          { term: 'Third-person narrator', definition: 'A narrator outside the story, using he, she or they' },
          { term: 'Omniscient narrator', definition: 'A narrator who knows every character\u2019s thoughts' },
          { term: 'Limited narrator', definition: 'A narrator who knows only one character\u2019s thoughts' },
          { term: 'Unreliable narrator', definition: 'A narrator whose account cannot be fully trusted' },
          { term: 'Stream of consciousness', definition: 'Writing that follows a character\u2019s unbroken thoughts' },
        ],
        mcqs: [
          {
            q: 'A narrator who knows every character\u2019s thoughts is:',
            options: ['Omniscient', 'Limited', 'Unreliable', 'First-person'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'An omniscient narrator has access to all the characters\u2019 minds.',
          },
          {
            q: 'A narrator whose account the reader cannot fully trust is:',
            options: ['Unreliable', 'Omniscient', 'Objective', 'Dramatic'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'An unreliable narrator distorts or withholds information, so the reader must judge carefully.',
          },
        ],
      },
      {
        number: 5,
        title: 'Character and Setting',
        notes: [
          'Characterisation works through description, dialogue, action and others\u2019 reactions.',
          'A foil is a contrasting character who throws the protagonist into relief.',
          'Setting often carries mood \u2014 a storm can mirror inner turmoil.',
        ],
        facts: [
          { term: 'Protagonist', definition: 'The central character whose fate we follow' },
          { term: 'Antagonist', definition: 'The character or force working against the protagonist' },
          { term: 'Characterisation', definition: 'The methods a writer uses to build a character' },
          { term: 'Foil', definition: 'A character whose contrast highlights another\u2019s qualities' },
          { term: 'Setting', definition: 'The place and time in which a story happens' },
          { term: 'Pathetic fallacy', definition: 'Giving weather or scenery the mood of the scene' },
          { term: 'Motif', definition: 'A repeated image or idea carrying meaning in a text' },
        ],
        mcqs: [
          {
            q: 'The central character whose fate we follow is the:',
            options: ['Protagonist', 'Antagonist', 'Narrator', 'Foil'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The protagonist is the main character; the antagonist opposes them.',
          },
          {
            q: 'Using a storm to reflect a character\u2019s inner turmoil is:',
            options: ['Pathetic fallacy', 'Foreshadowing', 'A soliloquy', 'An aside'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Pathetic fallacy gives the weather the emotional colour of the scene.',
          },
        ],
      },
      {
        number: 6,
        title: 'Theme and Structure in Prose',
        notes: [
          'A theme is an idea explored throughout, not a one-line moral.',
          'A flashback explains the present by interrupting it with the past.',
          'A cyclical structure returns to its opening, often with changed meaning.',
        ],
        facts: [
          { term: 'Theme', definition: 'A central idea explored across a text' },
          { term: 'Plot', definition: 'The sequence of events in a story' },
          { term: 'Subplot', definition: 'A secondary story running alongside the main one' },
          { term: 'Foreshadowing', definition: 'Hints about events that come later' },
          { term: 'Flashback', definition: 'A scene that interrupts the present to show the past' },
          { term: 'Cyclical structure', definition: 'A text that ends where it began' },
          { term: 'Turning point', definition: 'The moment the story\u2019s direction changes' },
        ],
        mcqs: [
          {
            q: 'A secondary story running alongside the main one is a:',
            options: ['Subplot', 'Theme', 'Flashback', 'Foil'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A subplot supports or contrasts with the main narrative.',
          },
          {
            q: 'A text that ends where it began uses:',
            options: ['Cyclical structure', 'Linear structure', 'A flashback', 'A subplot'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Cyclical structure returns to the opening situation, often with new meaning.',
          },
        ],
      },
    ],
  },
  {
    title: 'Drama and Shakespeare',
    overview:
      'Drama is written to be performed. Analyse stagecraft, verse and the audience\u2019s experience, not just the words on the page.',
    objectives: [
      'Explain how Shakespeare uses verse, prose and staging.',
      'Analyse tension, conflict and dramatic structure.',
      'Discuss tragedy, character and the role of fate.',
    ],
    examTip:
      'Refer to the audience, not the reader. Drama is watched, so comment on how a moment affects the people in the theatre.',
    chapters: [
      {
        number: 7,
        title: "Shakespeare's Stagecraft and Verse",
        notes: [
          'Blank verse is unrhymed iambic pentameter \u2014 the speech of noble characters.',
          'Prose signals lower status, comedy or a character losing control.',
          'A soliloquy lets the audience hear a character\u2019s private thoughts.',
        ],
        facts: [
          { term: 'Blank verse', definition: 'Unrhymed poetry written in iambic pentameter' },
          { term: 'Iambic pentameter', definition: 'A line of five unstressed-stressed pairs' },
          { term: 'Prose in drama', definition: 'Plain speech used for lower-status or comic characters' },
          { term: 'Stage direction', definition: 'Instructions in a script describing action or staging' },
          { term: 'Soliloquy', definition: 'A speech by a lone character revealing private thoughts' },
          { term: 'Aside', definition: 'A short remark heard by the audience but not other characters' },
          { term: 'Dramatic irony', definition: 'A situation where the audience knows more than a character' },
        ],
        mcqs: [
          {
            q: 'A speech revealing a lone character\u2019s private thoughts is a:',
            options: ['Soliloquy', 'Aside', 'Stage direction', 'Couplet'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'A soliloquy is delivered alone on stage, exposing inner thought.',
          },
          {
            q: 'Unrhymed iambic pentameter is called:',
            options: ['Blank verse', 'Free verse', 'Prose', 'A sonnet'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Blank verse keeps the metre but drops the rhyme.',
          },
        ],
      },
      {
        number: 8,
        title: 'Conflict, Tension and Pacing',
        notes: [
          'Conflict \u2014 between characters, or within one \u2014 drives the drama forward.',
          'Comic relief releases tension briefly, making the next crisis sharper.',
          'A peripeteia is a sudden reversal that turns the plot.',
        ],
        facts: [
          { term: 'Conflict', definition: 'The struggle between opposing forces that drives the drama' },
          { term: 'Dramatic tension', definition: 'The sense of suspense that keeps an audience gripped' },
          { term: 'Climax', definition: 'The moment of greatest intensity in a play' },
          { term: 'Complication', definition: 'An event that creates new difficulties for the characters' },
          { term: 'Catharsis', definition: 'The release of emotion an audience feels at the end of a tragedy' },
          { term: 'Comic relief', definition: 'A humorous scene that eases tension' },
          { term: 'Peripeteia', definition: 'A sudden reversal of fortune for the protagonist' },
        ],
        mcqs: [
          {
            q: 'A humorous scene that eases tension provides:',
            options: ['Comic relief', 'Catharsis', 'Peripeteia', 'Exposition'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Comic relief lightens the mood, often sharpening the tension that follows.',
          },
          {
            q: 'A sudden reversal of fortune for the protagonist is:',
            options: ['Peripeteia', 'Catharsis', 'Soliloquy', 'Aside'],
            answer: 0,
            difficulty: 'medium',
            explanation: 'Peripeteia is a sharp turn of events that changes the protagonist\u2019s fortunes.',
          },
        ],
      },
      {
        number: 9,
        title: 'Tragedy, Character and Fate',
        notes: [
          'A tragic hero is noble but flawed, and the flaw causes the downfall.',
          'Hamartia is the fatal error; hubris is the excessive pride behind it.',
          'Tragedies leave the audience with catharsis \u2014 pity and fear released.',
        ],
        facts: [
          { term: 'Tragedy', definition: 'A play in which the protagonist suffers a downfall' },
          { term: 'Tragic hero', definition: 'A noble character brought down by a fatal flaw' },
          { term: 'Hamartia', definition: 'The fatal flaw that causes the hero\u2019s downfall' },
          { term: 'Hubris', definition: 'Excessive pride that leads to downfall' },
          { term: 'Fate', definition: 'The belief that events are fixed in advance' },
          { term: 'Free will', definition: 'The ability of characters to choose their own actions' },
          { term: 'Nemesis', definition: 'The retribution that follows a character\u2019s pride' },
        ],
        mcqs: [
          {
            q: 'The fatal flaw that causes a tragic hero\u2019s downfall is called:',
            options: ['Hamartia', 'Hubris', 'Catharsis', 'Nemesis'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Hamartia is the error or flaw that brings about the hero\u2019s fall.',
          },
          {
            q: 'Excessive pride that leads to downfall is:',
            options: ['Hubris', 'Hamartia', 'Catharsis', 'Peripeteia'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Hubris is overweening pride, often the root of the tragic flaw.',
          },
        ],
      },
    ],
  },
  {
    title: 'Writing about Literature',
    overview:
      'Essays are judged on argument and analysis, not on how much of the plot you can retell. Build a thesis and support it with embedded quotations.',
    objectives: [
      'Build a clear thesis and sustain it across an essay.',
      'Embed short quotations and analyse their effect.',
      'Use context and alternative readings to strengthen an argument.',
    ],
    examTip:
      'A paragraph should make a claim, quote briefly, then analyse the wording. One well-analysed quotation beats five listed ones.',
    chapters: [
      {
        number: 10,
        title: 'Building an Argument and Thesis',
        notes: [
          'A thesis is the single argument that carries the whole essay.',
          'Every paragraph should advance the thesis, not just describe the text.',
          'Cohesion comes from linking sentences, not from listing points.',
        ],
        facts: [
          { term: 'Thesis', definition: 'The main argument that runs through an essay' },
          { term: 'Claim', definition: 'A statement you set out to prove' },
          { term: 'Evidence', definition: 'A quotation or detail supporting a claim' },
          { term: 'Analysis', definition: 'Explaining how and why a technique has an effect' },
          { term: 'Evaluation', definition: 'Judging how successfully a text achieves its purpose' },
          { term: 'Argument', definition: 'A reasoned case built from claims and evidence' },
          { term: 'Cohesion', definition: 'Linking ideas so the argument reads as one whole' },
        ],
        mcqs: [
          {
            q: 'The main argument running through an essay is its:',
            options: ['Thesis', 'Plot', 'Context', 'Quotation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The thesis is the central claim the whole essay sets out to prove.',
          },
          {
            q: 'Explaining how a technique creates an effect is:',
            options: ['Analysis', 'Narration', 'Summary', 'Quotation'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Analysis goes beyond naming a technique to explain its effect on the reader.',
          },
        ],
      },
      {
        number: 11,
        title: 'Embedding Quotations and Analysis',
        notes: [
          'Embed a short quotation inside your own sentence rather than dropping it in.',
          'Zoom in on a single word and explore its connotations.',
          'Point, evidence, explanation keeps a paragraph focused and complete.',
        ],
        facts: [
          { term: 'Quotation', definition: 'An exact copy of words from the text' },
          { term: 'Embedded quotation', definition: 'A short quotation worked into your own sentence' },
          { term: 'Point-evidence-explanation', definition: 'A paragraph structure linking claim, quote and effect' },
          { term: 'Subject terminology', definition: 'The precise words for literary techniques' },
          { term: 'Connotation', definition: 'The feeling a word carries beyond its literal meaning' },
          { term: 'Effect on the reader', definition: 'How a technique makes the reader feel or think' },
          { term: 'Interpretation', definition: 'A reading of the text supported by evidence' },
        ],
        mcqs: [
          {
            q: 'A short quotation worked into your own sentence is:',
            options: ['Embedded', 'Blocked', 'Paraphrased', 'Summarised'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Embedding weaves the words into your sentence so the analysis stays fluent.',
          },
          {
            q: 'The feeling a word carries beyond its literal meaning is its:',
            options: ['Connotation', 'Definition only', 'Context', 'Structure'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Connotations are the associations and emotions a word suggests.',
          },
        ],
      },
      {
        number: 12,
        title: 'Context, Interpretation and Essay Structure',
        notes: [
          'Context should support your analysis, not replace it.',
          'Offer an alternative interpretation, then explain why yours is stronger.',
          'A conclusion should return to the thesis and resolve it, not repeat the introduction.',
        ],
        facts: [
          { term: 'Context', definition: 'The historical and social background to a text' },
          { term: 'Alternative interpretation', definition: 'A different valid reading of the same evidence' },
          { term: 'Introduction', definition: 'The opening paragraph that states the thesis' },
          { term: 'Conclusion', definition: 'The final paragraph that draws the argument together' },
          { term: 'Comparison', definition: 'Discussing two texts by their similarities and differences' },
          { term: 'Writer\u2019s intention', definition: 'What the writer seems to want the reader to think or feel' },
          { term: 'Structure', definition: 'How a text or essay is organised' },
        ],
        mcqs: [
          {
            q: 'The final paragraph that draws an essay\u2019s argument together is the:',
            options: ['Conclusion', 'Introduction', 'Thesis', 'Claim'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'The conclusion resolves the thesis rather than introducing new points.',
          },
          {
            q: 'The historical and social background to a text is its:',
            options: ['Context', 'Structure', 'Connotation', 'Form'],
            answer: 0,
            difficulty: 'easy',
            explanation: 'Context covers the time, society and ideas surrounding the text.',
          },
        ],
      },
    ],
  },
];