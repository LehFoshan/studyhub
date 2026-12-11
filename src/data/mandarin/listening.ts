import type { MandarinTopicSeed } from './types';

// Topic 3 — Listening (second / foreign language).
// Listening rewards tone recognition and fast, selective attention. Each
// subtopic drills one component before the exam-strategy subtopic ties them
// together.
export const listeningTopic: MandarinTopicSeed = {
  title: 'Listening (Second / Foreign Language)',
  overview:
    'Listening is a foreign-language skill that depends on recognising tones and catching the right detail fast. Practise sound discrimination, listening for detail and for the main message, handling numbers and times, then apply exam technique.',
  subtopics: [
    {
      title: 'Tones & Sound Discrimination',
      notes: [
        'The same syllable with a different tone can mean something different: māi / mài, mǎi / mài.',
        'Listen for the direction of the pitch, not just the sound of the letters.',
        'Similar initials (b/p, d/t, g/k) differ by a puff of air, so listen closely.',
        'Train with tone-pair recordings before the exam.',
      ],
      questions: [
        {
          q: 'You hear mǎi (to buy) but the intended word is mài (to sell). What identifies the difference?',
          options: ['The tone', 'The initial consonant', 'The final vowel', 'The measure word'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'mǎi and mài share the same sounds; only the tone changes the meaning.',
        },
        {
          q: 'Which pair of sounds differs only in the initial consonant?',
          options: ['bā and pā', 'mā and mà', 'hǎo and hào', 'shū and shù'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'b and p share the vowel a but differ in the initial consonant; the others differ by tone.',
        },
        {
          q: 'A rising second tone is written with which mark?',
          options: ['á', 'ā', 'ǎ', 'à'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The rising second tone uses the acute accent: á.',
        },
        {
          q: 'Why is recognising tones important in listening?',
          options: ['The same syllable with a different tone can mean something different', 'It changes the character size', 'It shows the price', 'It marks the end of a sentence'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Tone is part of the word, so a wrong tone changes the meaning.',
        },
      ],
    },
    {
      title: 'Listening for Detail',
      notes: [
        'Focus on the question before the audio: what detail are you hunting for?',
        'Listen for names, numbers, places and verbs of action.',
        'Do not stop when you miss a word — keep listening for the next clue.',
        'Confirm who is doing what, not just what is happening.',
      ],
      questions: [
        {
          q: 'You hear 我下午三点开会。 When is the meeting?',
          options: ['3 p.m.', '3 a.m.', '2 p.m.', '6 p.m.'],
          answer: 0,
          difficulty: 'easy',
          explanation: '下午三点 means 3 o clock in the afternoon.',
        },
        {
          q: 'You hear 请给我一杯咖啡，不要糖。 What should you serve?',
          options: ['Coffee without sugar', 'Tea with sugar', 'Water with ice', 'Juice with sugar'],
          answer: 0,
          difficulty: 'easy',
          explanation: '一杯咖啡 (a coffee) 不要糖 (no sugar).',
        },
        {
          q: 'You hear 火车晚点二十分钟。 What happened to the train?',
          options: ['It is delayed by 20 minutes', 'It left early', 'It was cancelled', 'It is on time'],
          answer: 0,
          difficulty: 'medium',
          explanation: '晚点 means delayed, and 二十分钟 is 20 minutes.',
        },
        {
          q: 'You hear 我在第三站下车。 Which stop does the speaker get off at?',
          options: ['The third stop', 'The second stop', 'The first stop', 'The last stop'],
          answer: 0,
          difficulty: 'easy',
          explanation: '第三站 means the third stop.',
        },
      ],
    },
    {
      title: 'Listening for Gist & Intent',
      notes: [
        'Ask what the speaker is doing: asking, offering, complaining, suggesting?',
        'Tone words (太贵了、对不起、太好了) reveal intent quickly.',
        'The main message matters more than every single word.',
        'If you catch the purpose, you can often answer even with gaps.',
      ],
      questions: [
        {
          q: 'You hear 你能帮我一下吗？ What is the speaker doing?',
          options: ['Asking for help', 'Making a complaint', 'Saying goodbye', 'Telling the time'],
          answer: 0,
          difficulty: 'easy',
          explanation: '你能帮我一下吗 means can you help me a little.',
        },
        {
          q: 'You hear 太贵了，可以便宜一点吗？ What does the speaker want?',
          options: ['A lower price', 'A bigger size', 'A receipt', 'A different colour'],
          answer: 0,
          difficulty: 'easy',
          explanation: '太贵了 (too expensive) and 便宜一点 (a bit cheaper) ask for a lower price.',
        },
        {
          q: 'You hear 周末我们去看电影吧。 What is the speaker suggesting?',
          options: ['Going to the cinema at the weekend', 'Studying at the weekend', 'Staying at home', 'Going to work'],
          answer: 0,
          difficulty: 'medium',
          explanation: '周末 (weekend) 去看电影 (go watch a film) is a suggestion.',
        },
        {
          q: 'You hear someone say 对不起，我不知道。 What does it mean?',
          options: ['Sorry, I do not know', 'Yes, I understand', 'Please repeat', 'Thank you very much'],
          answer: 0,
          difficulty: 'easy',
          explanation: '对不起 means sorry and 我不知道 means I do not know.',
        },
      ],
    },
    {
      title: 'Numbers, Times & Prices',
      notes: [
        'Learn number patterns: 十五 (15), 五十 (50) sound close — listen carefully.',
        'Times use 点 (o clock) and 半 (half past): 九点半 = 9:30.',
        'Prices use 块 (yuan in speech): 一百五十块 = 150 yuan.',
        'Write the number down as soon as you hear it.',
      ],
      questions: [
        {
          q: 'You hear 这件衬衫一百五十块。 How much is the shirt?',
          options: ['150 yuan', '115 yuan', '1500 yuan', '15 yuan'],
          answer: 0,
          difficulty: 'medium',
          explanation: '一百五十块 is 100 + 50 = 150 yuan.',
        },
        {
          q: 'You hear 现在是上午九点半。 What time is it?',
          options: ['9:30 a.m.', '9:30 p.m.', '10:30 a.m.', '9:00 a.m.'],
          answer: 0,
          difficulty: 'easy',
          explanation: '上午九点半 means 9:30 in the morning.',
        },
        {
          q: 'You hear 我家有三口人。 How many people are in the family?',
          options: ['Three', 'Two', 'Four', 'Five'],
          answer: 0,
          difficulty: 'easy',
          explanation: '三口人 means three people.',
        },
        {
          q: 'You hear 星期五是我的生日。 On what day is the birthday?',
          options: ['Friday', 'Sunday', 'Monday', 'Saturday'],
          answer: 0,
          difficulty: 'easy',
          explanation: '星期五 means Friday.',
        },
      ],
    },
    {
      title: 'Listening Exam Strategy',
      notes: [
        'Read the questions before the audio starts so you know what to catch.',
        'Write answers as you listen; you can tidy them after.',
        'If you miss a word, keep listening and rebuild from context.',
        'Check tone and numbers twice — they are the easiest marks to lose.',
      ],
      questions: [
        {
          q: 'Before the audio starts, you should:',
          options: ['Read the questions to know what to listen for', 'Write your answers already', 'Turn away from the paper', 'Leave the room'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Knowing the questions focuses your listening on the right details.',
        },
        {
          q: 'When you miss a word, what is the best strategy?',
          options: ['Keep listening and pick it up from context', 'Stop and panic', 'Ask the invigilator', 'Erase all answers'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Staying calm and using context recovers more marks than stopping.',
        },
        {
          q: 'Numbers in listening tasks require extra care because:',
          options: ['Several numbers may sound similar', 'They are usually wrong', 'You must translate them', 'They are never asked'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Pairs like 十五 and 五十 sound alike, so write digits immediately.',
        },
      ],
    },
  ],
  exam: {
    question:
      '你将听到一段对话。请根据对话回答问题：(a) 他们什么时候见面？(b) 他们在哪里见面？(You will hear a dialogue. Answer: (a) When will they meet? (b) Where will they meet?)',
    marks: 4,
    scheme: [
      'Catches the time expression (e.g. 明天下午 three o clock).',
      '(a) States the correct meeting time.',
      'Catches the place word (e.g. 学校门口).',
      '(b) States the correct meeting place.',
    ],
  },
};