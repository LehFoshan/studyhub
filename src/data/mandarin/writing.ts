import type { MandarinTopicSeed } from './types';

// Topic 1 — Writing.
// Accuracy first (word order, characters, measure words), then linking and
// composition structure. Every question is written to mirror what an examiner
// rewards in a Chinese written paper.
export const writingTopic: MandarinTopicSeed = {
  title: 'Writing',
  overview:
    'Chinese writing is assessed through short sentences and structured compositions. Marks come from accurate characters, correct word order, the right measure words, and clear linking between ideas — not from using the longest words you know.',
  subtopics: [
    {
      title: 'Sentence Accuracy',
      notes: [
        'Basic word order is subject + time/manner + verb + object/place: 我坐公共汽车去学校。',
        'Time words such as 昨天、明天 usually sit before the verb, not at the end.',
        'Use 不 to negate the present and 没 to negate the past for actions.',
        'Keep sentences short and correct — a clear simple sentence scores better than a broken complex one.',
      ],
      questions: [
        {
          q: 'Which sentence correctly means "I go to school by bus"?',
          options: ['我坐公共汽车去学校。', '我去学校坐公共汽车。', '坐公共汽车我学校去。', '我学校坐去公共汽车。'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Chinese order is subject (我) + manner (坐公共汽车) + verb (去) + place (学校).',
        },
        {
          q: 'Where do time words such as 昨天 usually go in a Chinese sentence?',
          options: ['At the end of the sentence', 'Before the verb', 'After the object', 'Inside the measure word'],
          answer: 1,
          difficulty: 'easy',
          explanation: 'Time expressions normally come before the verb: 我昨天去了商店 (I went to the shop yesterday).',
        },
        {
          q: 'Which line uses 的 correctly to mean "my book"?',
          options: ['我的书', '我书', '的我的书', '我书的'],
          answer: 0,
          difficulty: 'easy',
          explanation: '的 links a possessor to a noun: 我 (my) + 的 + 书 (book).',
        },
        {
          q: 'Which sentence is grammatically correct?',
          options: ['我不喜欢吃鱼。', '我不喜欢吃的鱼。', '我喜欢的鱼不。', '鱼我不的喜欢。'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The simple pattern subject + 不 + verb + object gives 我不喜欢吃鱼。',
        },
      ],
    },
    {
      title: 'Characters & Measure Words',
      notes: [
        'Learn characters in words, so you write the correct pair instead of a look-alike.',
        'Every counted noun needs a measure word: 一个 (people/things), 一本 (books), 一支 (pens), 一张 (paper).',
        'Watch similar-looking characters: 写 (write) vs 谢 (thank), 学 (study) vs 觉 (feel).',
        'When unsure of a character, write a simpler known word rather than inventing one.',
      ],
      questions: [
        {
          q: 'Which measure word correctly completes 一___书 (one book)?',
          options: ['个', '本', '支', '张'],
          answer: 1,
          difficulty: 'easy',
          explanation: '本 is the measure word for books and bound items: 一本书.',
        },
        {
          q: 'Which measure word correctly completes 一___人 (one person)?',
          options: ['个', '本', '支', '张'],
          answer: 0,
          difficulty: 'easy',
          explanation: '个 is the general measure word for people and many objects: 一个人.',
        },
        {
          q: 'Which measure word correctly completes 一___笔 (one pen)?',
          options: ['个', '本', '支', '张'],
          answer: 2,
          difficulty: 'medium',
          explanation: '支 is used for long, thin items such as pens: 一支笔.',
        },
        {
          q: 'Which sentence is written with the correct characters?',
          options: ['我每天写汉字。', '我每天谢汉字。', '我每天写汗字。', '我每天泻汉字。'],
          answer: 0,
          difficulty: 'medium',
          explanation: '写 means write and 汉字 means Chinese characters, so 写汉字 is correct.',
        },
      ],
    },
    {
      title: 'Connectives & Cohesion',
      notes: [
        'Cause and effect: 因为…所以… (because… so…).',
        'Contrast: 虽然…但是… (although… but…) and 但是 (but).',
        'Sequence: 先…然后…最后… (first… then… finally…).',
        'Good linking marks show the examiner a clear logical structure.',
      ],
      questions: [
        {
          q: 'Complete: ___ 明天下雨，___ 我们不去公园。("Because it will rain tomorrow, we will not go to the park.")',
          options: ['因为…所以…', '虽然…但是…', '如果…就…', '先…后…'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Because… so… is 因为…所以… and links the reason to the result.',
        },
        {
          q: 'Which word means "but" and links two contrasting clauses?',
          options: ['但是', '然后', '因为', '所以'],
          answer: 0,
          difficulty: 'easy',
          explanation: '但是 means but and introduces a contrast.',
        },
        {
          q: 'Which word best fits: 我先做作业，___ 我看电视。("First I do homework, then I watch TV.")',
          options: ['然后', '但是', '因为', '如果'],
          answer: 0,
          difficulty: 'easy',
          explanation: '然后 means then, and marks the next step in a sequence.',
        },
        {
          q: 'Complete: ___ 他很累，___ 他还是完成了作业。("Although he was tired, he still finished the homework.")',
          options: ['虽然…但是…', '因为…所以…', '如果…就…', '只要…就…'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Although… but… is 虽然…但是…, used for concession.',
        },
      ],
    },
    {
      title: 'Composition Structure',
      notes: [
        'Match your opening to the format: 亲爱的朋友 for a friend, 尊敬的校长 for a head teacher.',
        'Organise body paragraphs with 首先…其次…最后… so ideas flow in a clear order.',
        'A conclusion should summarise your main points, not introduce a new topic.',
        'Use the correct register: formal for teachers and officials, warmer for friends.',
      ],
      questions: [
        {
          q: 'Which opening is most appropriate for an informal letter to a close friend?',
          options: ['亲爱的朋友：', '尊敬的校长：', '敬启者：', '女士们、先生们：'],
          answer: 0,
          difficulty: 'easy',
          explanation: '亲爱的朋友 suits an informal letter to a friend.',
        },
        {
          q: 'Which opening is most appropriate for a formal letter to a head teacher?',
          options: ['尊敬的校长：', '嘿，你好！', '亲爱的李华，', '老同学：'],
          answer: 0,
          difficulty: 'easy',
          explanation: '尊敬的校长 is polite and formal, matching the recipient.',
        },
        {
          q: 'Which order best organises a short composition?',
          options: ['首先…其次…最后…', '随便写，不用顺序', '只写结论', '先结论，不写理由'],
          answer: 0,
          difficulty: 'easy',
          explanation: '首先 (firstly), 其次 (secondly), 最后 (finally) gives a clear structure.',
        },
        {
          q: 'What should the conclusion of a composition mainly do?',
          options: ['Summarise the main points', 'Introduce a completely new topic', 'Repeat the title only', 'Leave the question unanswered'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A conclusion pulls the main points together and restates your position.',
        },
        {
          q: 'Which connectives show cause and effect?',
          options: ['因为…所以…', '虽然…但是…', '先…再…', '除了…以外'],
          answer: 0,
          difficulty: 'medium',
          explanation: '因为…所以… (because… so…) expresses cause and effect.',
        },
      ],
    },
  ],
  exam: {
    question:
      '写一段话，介绍你的日常生活，大约 100 字。请包括起床时间、上学方式和至少三个活动，并使用连接词。(Write about 100 characters on your daily routine. Include your wake-up time, how you travel to school and at least three activities, using connectives.)',
    marks: 6,
    scheme: [
      'Uses time expressions correctly (早上、下午、晚上).',
      'Correct subject + verb + object word order.',
      'Names at least three distinct daily activities.',
      'Uses at least two connectives correctly (然后、因为、但是).',
      'Characters mostly accurate with good control of measure words.',
      'Coherent, well-organised and close to the required length.',
    ],
  },
};