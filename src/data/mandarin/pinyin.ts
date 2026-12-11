import type { MandarinTopicSeed } from './types';

// 主题五 —— 拼音（可选基础）。
// 对已有把握的学习者来说拼音是可选的，但它支撑听力和口语，因此单独
// 保留为一个主题，方便从零开始学发音和调号的人。
export const pinyinTopic: MandarinTopicSeed = {
  title: '拼音（可选）',
  overview:
    '拼音是普通话的罗马字母注音系统，也是整个科目可选的基础。早点掌握声母、韵母、声调和拼写规则，它能让每个新词都读得出来，并支撑听力和口语。',
  subtopics: [
    {
      title: '声母与韵母',
      notes: [
        '一个音节由声母和韵母组成：b＋a＝ba。',
        '常见声母：b p m f d t n l g k h j q x。',
        '常见韵母：a o e i u ü，以及 ao、ai、ou 等复韵母。',
        '相近的声母 b/p、d/t、g/k 差别在于是否送气。',
      ],
      questions: [
        {
          q: '下面哪个是声母？',
          options: ['b', 'a', 'o', 'u'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'b 是声母；a、o、u 是韵母。',
        },
        {
          q: '下面哪个是韵母？',
          options: ['ao', 'b', 'm', 'zh'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'ao 是复韵母；b、m、zh 是声母。',
        },
        {
          q: 'b 和 p 的主要区别是什么？',
          options: ['是否送气', '只有声调不同', '只有韵母不同', '只有意思不同'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'p 送气，b 不送气。',
        },
        {
          q: '在「我是（wǒ shì）」中，声母是：',
          options: ['w 和 sh', 'o 和 i', 'a 和 e', 't 和 h'],
          answer: 0,
          difficulty: 'medium',
          explanation: '「我」的声母是 w，「是」的声母是 sh；o 和 i 是韵母。',
        },
      ],
    },
    {
      title: '声调与调号',
      notes: [
        '普通话有四个主要声调，外加轻声。',
        '第一声高平（mā），第二声上升（má），第三声先降后升（mǎ），第四声下降（mà）。',
        '调号标在主要元音上（有 a、e、o 时优先标在这些上面）。',
        '轻声又轻又短，不标调号。',
      ],
      questions: [
        {
          q: 'mā 中又高又平的声调是？',
          options: ['第一声', '第二声', '第三声', '第四声'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'mā 是第一声，高而平。',
        },
        {
          q: '普通话有几个主要声调（不含轻声）？',
          options: ['四个', '三个', '五个', '六个'],
          answer: 0,
          difficulty: 'easy',
          explanation: '普通话有四个主要声调，另加轻声。',
        },
        {
          q: '在 xué 中，调号标在哪里？',
          options: ['在 e 上', '在 x 上', '在 u 上', '不标'],
          answer: 0,
          difficulty: 'medium',
          explanation: '有 e 时调号标在 e 上，所以 xué 标在 e。',
        },
        {
          q: '第四声用哪个调号？',
          options: ['à', 'ā', 'á', 'ǎ'],
          answer: 0,
          difficulty: 'easy',
          explanation: '第四声下降，用重音符：à。',
        },
      ],
    },
    {
      title: '拼写规则',
      notes: [
        'ü 跟在 j、q、x 后面时去掉两点，写成 u（ju、qu、xu）。',
        '没有声母时，加上 y 和 w（yi、wu）。',
        '复韵母有固定顺序，要把它们当作整体来记。',
        '考试中拼音要写调号，不要用数字代替。',
      ],
      questions: [
        {
          q: '当 ü 跟在 j、q、x 后面时，写作：',
          options: ['u', 'ü', 'v', 'ou'],
          answer: 0,
          difficulty: 'medium',
          explanation: '在 j、q、x 后，ü 去掉两点写成 u：ju、qu、xu。',
        },
        {
          q: '哪一个音节拼写正确？',
          options: ['xiu', 'xio', 'syu', 'xiou'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'xiu 是正确的复韵母拼写，其余不合法。',
        },
        {
          q: '轻声是：',
          options: ['又轻又短，不标调号', '一直都是高音', '一直都是上升', '用重音符标出'],
          answer: 0,
          difficulty: 'easy',
          explanation: '轻声不重读、短促，且不标调号。',
        },
      ],
    },
  ],
  exam: {
    question: '为下列词语写出带正确调号的拼音：你好、谢谢、学校、老师。',
    marks: 4,
    scheme: [
      '你好＝nǐ hǎo（第三声正确）。',
      '谢谢＝xiè xie（第四声后轻声）。',
      '学校＝xué xiào（第二声后第四声）。',
      '老师＝lǎo shī（第三声后第一声）。',
    ],
  },
};