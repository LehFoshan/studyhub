import type { MandarinTopicSeed } from './types';

// Topic 5 — Pinyin (optional foundation).
// Pinyin is optional for confident learners but underpins listening and
// speaking, so it is kept as its own topic for anyone who needs the sounds
// and tone marks explained from the start.
export const pinyinTopic: MandarinTopicSeed = {
  title: 'Pinyin (optional)',
  overview:
    'Pinyin is the romanised system for Mandarin sounds, and it is the optional foundation for the whole subject. Learn the initials, finals, tones and spelling rules early — they make every new word pronounceable and power both listening and speaking.',
  subtopics: [
    {
      title: 'Initials & Finals',
      notes: [
        'A syllable is an initial (声母) plus a final (韵母): b + a = ba.',
        'Common initials: b p m f d t n l g k h j q x.',
        'Common finals: a o e i u ü, and compound finals such as ao, ai, ou.',
        'Similar initials b/p, d/t, g/k differ by aspiration (a puff of air).',
      ],
      questions: [
        {
          q: 'Which of these is an initial (声母)?',
          options: ['b', 'a', 'o', 'u'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'b is an initial; a, o and u are finals.',
        },
        {
          q: 'Which of these is a final (韵母)?',
          options: ['ao', 'b', 'm', 'zh'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'ao is a compound final; b, m and zh are initials.',
        },
        {
          q: 'How do b and p mainly differ?',
          options: ['Aspiration (a puff of air)', 'Tone only', 'Vowel only', 'Meaning only'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'p is aspirated (a puff of air) while b is not.',
        },
        {
          q: 'In 我是 (wǒ shì), the initials are:',
          options: ['w and sh', 'o and i', 'a and e', 't and h'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'The initial of 我 is w and of 是 is sh; o and i are finals.',
        },
      ],
    },
    {
      title: 'Tones & Tone Marks',
      notes: [
        'Mandarin has four main tones plus a neutral tone.',
        'First tone is flat (mā), second rises (má), third dips then rises (mǎ), fourth falls (mà).',
        'The tone mark goes on the main vowel (a, e, or o before others).',
        'Neutral tone is light and short with no mark.',
      ],
      questions: [
        {
          q: 'Which tone is flat and held high in mā?',
          options: ['First tone', 'Second tone', 'Third tone', 'Fourth tone'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'mā is the first tone, held flat and high.',
        },
        {
          q: 'How many main tones does Mandarin have (plus neutral)?',
          options: ['Four', 'Three', 'Five', 'Six'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'There are four main tones plus a neutral tone.',
        },
        {
          q: 'For xué, where does the tone mark sit?',
          options: ['On the e', 'On the x', 'On the u', 'Nowhere'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'When e is present it takes the tone mark, so xué is marked on the e.',
        },
        {
          q: 'The fourth tone is written with which mark?',
          options: ['à', 'ā', 'á', 'ǎ'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The falling fourth tone uses the grave accent: à.',
        },
      ],
    },
    {
      title: 'Spelling Rules',
      notes: [
        'After j, q, x the ü loses its dots and is written u (ju, qu, xu).',
        'When there is no initial, y and w are added (yi, wu).',
        'Compound finals have a fixed order; learn them as whole sounds.',
        'Write pinyin with tone marks, never with numbers in the exam.',
      ],
      questions: [
        {
          q: 'When ü is followed by j, q or x, it is written as:',
          options: ['u', 'ü', 'v', 'ou'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'After j, q, x the ü drops its dots and is written u: ju, qu, xu.',
        },
        {
          q: 'Which syllable is spelled correctly?',
          options: ['xiu', 'xio', 'syu', 'xiou'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'xiu is the correct compound final spelling; the others are invalid.',
        },
        {
          q: 'The neutral tone is:',
          options: ['Light and short with no tone mark', 'Always high', 'Always rising', 'Written with a grave accent'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The neutral tone is unstressed, short and carries no tone mark.',
        },
      ],
    },
  ],
  exam: {
    question: 'Write the pinyin with correct tone marks for: 你好、谢谢、学校、老师。',
    marks: 4,
    scheme: [
      '你好 = nǐ hǎo (correct third tones).',
      '谢谢 = xiè xie (fourth tone then neutral).',
      '学校 = xué xiào (second tone then fourth).',
      '老师 = lǎo shī (third tone then first).',
    ],
  },
};