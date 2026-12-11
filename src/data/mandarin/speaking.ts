import type { MandarinTopicSeed } from './types';

// Topic 4 — Speaking (second / foreign language).
// Speaking exams test pronunciation, fluency, interaction and the ability to
// express opinions. Subtopics isolate each of these before the exam question
// combines them in a role-play and picture talk.
export const speakingTopic: MandarinTopicSeed = {
  title: 'Speaking (Second / Foreign Language)',
  overview:
    'Speaking exams test pronunciation, fluency, interaction and the ability to express yourself. Build clear tones, short reliable sentence patterns and polite conversational phrases, then practise talking about pictures and giving opinions.',
  subtopics: [
    {
      title: 'Pronunciation & Tone Control',
      notes: [
        'Use pinyin as a pronunciation guide: it shows both sound and tone.',
        'The third tone dips low then rises — do not flatten it.',
        'Practise tone pairs aloud with a recording and record yourself.',
        'Slow, clear tones score better than fast, unclear speech.',
      ],
      questions: [
        {
          q: 'Which advice best improves Mandarin pronunciation?',
          options: ['Practise tone pairs with a native recording', 'Speak as fast as possible', 'Avoid listening practice', 'Only read characters'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Modelling native tone pairs is the fastest route to clear pronunciation.',
        },
        {
          q: 'What does the third tone sound like?',
          options: ['Falling then rising', 'High and level', 'Sharp fall', 'Always rising'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The third tone dips low and then rises slightly.',
        },
        {
          q: 'Why is pinyin useful for speaking?',
          options: ['It shows the correct sound and tone', 'It shows the price', 'It makes words longer', 'It replaces characters entirely'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Pinyin spells out the sound and marks the tone for each syllable.',
        },
        {
          q: 'How should you read 你好 when speaking?',
          options: ['nǐ hǎo', 'ní hào', 'nì háo', 'ni hao with no tone'],
          answer: 0,
          difficulty: 'easy',
          explanation: '你好 is nǐ hǎo, two third tones (nǐ changes to second tone in speech).',
        },
      ],
    },
    {
      title: 'Fluency & Quick Responses',
      notes: [
        'Rehearse short, reliable patterns so you can answer without long pauses.',
        'A natural filler such as 嗯…让我想一想 keeps you speaking while you think.',
        'If you forget a word, describe it in simpler words instead of stopping.',
        'Regular speaking practice, even two minutes a day, builds confidence.',
      ],
      questions: [
        {
          q: 'To answer a question fluently, it helps to:',
          options: ['Use short, practised sentence patterns', 'Say nothing', 'Repeat the question word for word', 'Switch to English'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Reliable patterns let you respond smoothly without hesitation.',
        },
        {
          q: 'Which filler is natural when thinking in a speaking exam?',
          options: ['嗯…让我想一想', 'A long silence', 'Goodbye', 'Shut up'],
          answer: 0,
          difficulty: 'easy',
          explanation: '嗯…让我想一想 (let me think) keeps the conversation flowing politely.',
        },
        {
          q: 'If you do not know a word, the best strategy is to:',
          options: ['Describe it in simpler words', 'Stop speaking', 'Use English', 'Give up'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Explaining around the word keeps you talking and still communicates.',
        },
        {
          q: 'Practising speaking regularly mainly improves:',
          options: ['Fluency and confidence', 'Character handwriting', 'Reading speed', 'Listening price'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Regular speaking builds automatic, confident delivery.',
        },
      ],
    },
    {
      title: 'Role-play & Conversation',
      notes: [
        'Politeness matters: add 请 (please) and 好吗 (is that okay).',
        'Learn set phrases for shopping, invitations and greetings.',
        'Answer then extend: give one extra sentence to show fluency.',
        'Listen to the examiner question fully before replying.',
      ],
      questions: [
        {
          q: 'In a shop role-play, a polite way to ask for something is:',
          options: ['请给我…好吗？', '给我！', '快点！', '不要！'],
          answer: 0,
          difficulty: 'easy',
          explanation: '请给我…好吗 is a polite request: please give me… is that okay?',
        },
        {
          q: 'To accept an invitation politely, you might say:',
          options: ['太好了，我很乐意。', '不行，我不去。', '别叫我。', '什么意思？'],
          answer: 0,
          difficulty: 'easy',
          explanation: '太好了，我很乐意 (great, I would love to) accepts politely.',
        },
        {
          q: 'When meeting someone new, a common greeting is:',
          options: ['你好，很高兴认识你。', '再见。', '多少钱？', '请安静。'],
          answer: 0,
          difficulty: 'easy',
          explanation: '你好，很高兴认识你 means hello, nice to meet you.',
        },
        {
          q: 'To ask someone to repeat something politely, say:',
          options: ['请再说一遍，好吗？', '闭嘴。', '快点。', '不知道。'],
          answer: 0,
          difficulty: 'medium',
          explanation: '请再说一遍，好吗 means please say it again, is that okay.',
        },
      ],
    },
    {
      title: 'Describing & Giving Opinions',
      notes: [
        'Introduce opinions with 我觉得… or 在我看来… (in my opinion).',
        'Support an opinion with a reason using 因为… (because…).',
        'Use adjectives for description: 漂亮 (beautiful), 贵 (expensive), 远 (far).',
        'Aim for opinion + reason + example in one turn.',
      ],
      questions: [
        {
          q: 'Which phrase introduces an opinion?',
          options: ['我觉得…', '这是一个…', '我昨天…', '他正在…'],
          answer: 0,
          difficulty: 'easy',
          explanation: '我觉得 means I think, introducing an opinion.',
        },
        {
          q: 'To describe a place as beautiful, you could say:',
          options: ['这个地方很漂亮。', '这个地方很贵。', '这个地方很远。', '这个地方不漂亮。'],
          answer: 0,
          difficulty: 'easy',
          explanation: '很漂亮 means very beautiful.',
        },
        {
          q: 'Which phrase means "in my opinion"?',
          options: ['在我看来', '在桌子上', '在早上', '在前面'],
          answer: 0,
          difficulty: 'medium',
          explanation: '在我看来 literally means in my view, i.e. in my opinion.',
        },
        {
          q: 'To give a reason for your opinion, use:',
          options: ['因为…', '但是…', '然后…', '首先…'],
          answer: 0,
          difficulty: 'easy',
          explanation: '因为 introduces a reason (because).',
        },
      ],
    },
    {
      title: 'Photo & Picture Talk',
      notes: [
        'Start with what you can see: 在照片里… (in the picture…).',
        'Describe people and actions: 他们正在… (they are…ing).',
        'Add a comment or opinion at the end to reach the top band.',
        'Use position words: 左边 (left), 右边 (right), 中间 (middle).',
      ],
      questions: [
        {
          q: 'When describing a photo in a speaking exam, start by:',
          options: ['Saying what you can see in the picture', 'Making up a price', 'Reading the title', 'Asking a question'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Begin with concrete description of what is visible.',
        },
        {
          q: 'Which phrase means "in the picture"?',
          options: ['在照片里', '在商店里', '在星期天', '在桌子上'],
          answer: 0,
          difficulty: 'easy',
          explanation: '照片 means photo, so 在照片里 = in the picture.',
        },
        {
          q: 'To mention what people are doing in a photo, use:',
          options: ['他们正在…', '他们很…', '他们喜欢…', '他们昨天…'],
          answer: 0,
          difficulty: 'medium',
          explanation: '正在 marks an action in progress: they are…ing.',
        },
      ],
    },
  ],
  exam: {
    question:
      '角色扮演：你在商店想买一双鞋。请和店员打招呼，询问价格，并说出一件你不满意的地方。(Role-play: you are in a shop and want to buy a pair of shoes. Greet the assistant, ask the price, and mention one thing you are not happy with.)',
    marks: 6,
    scheme: [
      'Uses a polite greeting (你好 / 请问).',
      'Asks the price correctly (多少钱 / 这双鞋多少钱).',
      'Uses correct measure word 双 for shoes.',
      'States one clear complaint (e.g. 太贵了 / 太小了).',
      'Pronounces tones clearly and audibly.',
      'Responds appropriately to the examiner follow-up question.',
    ],
  },
};