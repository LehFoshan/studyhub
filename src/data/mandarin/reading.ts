import type { MandarinTopicSeed } from './types';

// Topic 2 — Reading.
// Each micro-skill is drilled separately (skimming, scanning, inference,
// vocabulary, exam speed) and then combined in full passage exercises, because
// readers improve fastest when the individual skills are trained on their own.
export const readingTopic: MandarinTopicSeed = {
  title: 'Reading',
  overview:
    'Reading is the skill you can improve fastest with targeted practice. Train each micro-skill on its own — skimming for the main idea, scanning for detail, inference, vocabulary in context, and working at exam speed — then put them together on full passages.',
  subtopics: [
    {
      title: 'Skimming for the Main Idea',
      notes: [
        'Skimming is reading quickly for the general idea, not every character.',
        'Read the title and the first and last sentence of each paragraph first.',
        'Ask: what is this text mostly about? That is your main idea.',
        'If an option is only a small detail, it is usually not the main idea.',
      ],
      questions: [
        {
          q: 'When skimming a passage, what are you mainly looking for?',
          options: ['The main idea and overall meaning', 'Every single character', 'Only the numbers', 'Only the writer name'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Skimming targets the overall meaning, not every detail.',
        },
        {
          q: 'Which parts of a passage best help you find the main idea quickly?',
          options: ['Title and the first and last sentences of paragraphs', 'The smallest details', 'Unfamiliar characters only', 'Punctuation marks'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'These carry the topic and the closing point of each paragraph.',
        },
        {
          q: 'Skimming is best described as:',
          options: ['Reading quickly for the general idea', 'Reading every word slowly', 'Copying the text', 'Memorising characters'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Skimming sacrifices detail to get the gist fast.',
        },
        {
          q: 'A passage about a boy who helps a lost tourist most likely has which main idea?',
          options: ['Being kind and helpful', 'Learning to cook', 'The history of trains', 'How to save money'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The central event is helping someone, so kindness is the main idea.',
        },
      ],
    },
    {
      title: 'Scanning for Detail',
      notes: [
        'Scanning is looking quickly for a specific fact such as a time, name or number.',
        'Decide your key word first, then move your eyes to find it in the text.',
        'Do not read every word while scanning — target the information you need.',
        'Numbers, dates and names are the easiest things to scan for.',
      ],
      questions: [
        {
          q: 'You need the departure time from a notice. Which skill should you use?',
          options: ['Scanning for a specific detail', 'Skimming for the overall idea', 'Reading the whole text word by word', 'Guessing the answer'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A specific detail like a time calls for scanning.',
        },
        {
          q: 'Scanning means:',
          options: ['Looking quickly for a particular piece of information', 'Reading everything in order', 'Summarising the text', 'Translating every word'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Scanning hunts for one piece of information rather than overall meaning.',
        },
        {
          q: 'When scanning, it helps to look for:',
          options: ['Key words such as numbers, names and dates', 'Only adjectives', 'The longest sentence', 'The title only'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Distinctive items like numbers and names stand out while scanning.',
        },
        {
          q: 'A timetable shows 火车 8:15 出发. To find when the train leaves you should:',
          options: ['Scan for the time next to 出发', 'Read the whole timetable aloud', 'Guess a time', 'Ignore the numbers'],
          answer: 0,
          difficulty: 'medium',
          explanation: '出发 means depart, so scanning for the time beside it is fastest.',
        },
      ],
    },
    {
      title: 'Inference & Tone',
      notes: [
        'Inference means working out meaning that is implied but not stated directly.',
        'Tone shows the writer emotion: 太好了 is excited, 对不起 is apologetic.',
        'Look at connectives like 但是 and 虽然 to catch contrasts in feeling.',
        'Never invent facts — infer only from clues actually in the text.',
      ],
      questions: [
        {
          q: 'A character says 太好了！ after winning a prize. What is the tone?',
          options: ['Happy and excited', 'Angry', 'Sad', 'Bored'],
          answer: 0,
          difficulty: 'easy',
          explanation: '太好了 expresses delight and excitement.',
        },
        {
          q: 'The writer says 虽然很辛苦，但是我很开心。 What does this suggest?',
          options: ['The work was hard but rewarding', 'The work was easy and boring', 'The writer disliked everything', 'The writer was ill'],
          answer: 0,
          difficulty: 'medium',
          explanation: '辛苦 means hard work, 开心 means happy — hard but rewarding.',
        },
        {
          q: 'Inference means:',
          options: ['Working out meaning from clues not stated directly', 'Copying a sentence', 'Counting paragraphs', 'Reading only the title'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Inference reads between the lines using clues in the text.',
        },
        {
          q: 'A message says 对不起，我迟到了。 The speaker is most likely:',
          options: ['Apologising for being late', 'Asking a question', 'Making a joke', 'Giving directions'],
          answer: 0,
          difficulty: 'easy',
          explanation: '对不起 (sorry) plus 迟到 (late) signals an apology.',
        },
      ],
    },
    {
      title: 'Vocabulary in Context',
      notes: [
        'Use the surrounding words to work out an unfamiliar character or word.',
        'Replace your guess into the sentence and check it still makes sense.',
        'Learn common pairs (漂亮 beautiful, 便宜 cheap) so recognition is instant.',
        'Character compounds share meaning — 饭馆 (rice shop) is a restaurant.',
      ],
      questions: [
        {
          q: 'In 他每天很忙，忙得没有时间吃饭, what does 忙 mean?',
          options: ['busy', 'tired', 'hungry', 'happy'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'Because he has no time to eat, 忙 means busy.',
        },
        {
          q: 'The word 便宜 means:',
          options: ['cheap', 'expensive', 'delicious', 'far'],
          answer: 0,
          difficulty: 'easy',
          explanation: '便宜 means cheap in price.',
        },
        {
          q: 'In 这件衣服很漂亮, what does 漂亮 mean?',
          options: ['beautiful', 'ugly', 'small', 'old'],
          answer: 0,
          difficulty: 'easy',
          explanation: '漂亮 describes something beautiful or pretty.',
        },
        {
          q: 'If a shop assistant says 欢迎光临, they are:',
          options: ['welcoming a customer', 'saying goodbye', 'asking for money', 'apologising'],
          answer: 0,
          difficulty: 'medium',
          explanation: '欢迎光临 is a standard greeting that welcomes a customer.',
        },
      ],
    },
    {
      title: 'Reading Exercises',
      notes: [
        'Read the passage once for the gist, then answer the questions.',
        'Underline or note the key person, place, time and action.',
        'Answer only from the passage — do not add your own opinions.',
        'Check whether the question asks what happened first, last or most.',
      ],
      questions: [
        {
          q: '阅读：小明每天早上六点起床。他先跑步，然后吃早饭。他七点半坐公共汽车去学校。What does 小明 do first after getting up?',
          options: ['跑步', '吃早饭', '去学校', '坐公共汽车'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'The passage says 先跑步 (first run), then 吃早饭.',
        },
        {
          q: '阅读：妈妈让我去买牛奶和面包。我到了商店，发现牛奶卖完了，只买了面包。What did the writer buy?',
          options: ['Only bread', 'Milk and bread', 'Only milk', 'Nothing'],
          answer: 0,
          difficulty: 'easy',
          explanation: '牛奶卖完了 (milk sold out) so 只买了面包 (only bought bread).',
        },
        {
          q: '阅读：今天的天气很冷，风也很大。很多人穿上了大衣。What is the weather like?',
          options: ['Cold and windy', 'Hot and sunny', 'Rainy and warm', 'Snowy and calm'],
          answer: 0,
          difficulty: 'easy',
          explanation: '很冷 (very cold) and 风很大 (very windy).',
        },
        {
          q: '阅读：图书馆星期一到星期五开放，周末休息。When is the library closed?',
          options: ['At the weekend', 'On Monday', 'In the morning', 'On Friday'],
          answer: 0,
          difficulty: 'easy',
          explanation: '周末休息 means it rests (is closed) at the weekend.',
        },
        {
          q: '阅读：我非常喜欢看书，尤其是历史故事。每周末我都会去图书馆。What does the writer like most?',
          options: ['Reading history stories', 'Playing football', 'Cooking', 'Shopping'],
          answer: 0,
          difficulty: 'medium',
          explanation: '尤其是历史故事 means especially history stories.',
        },
        {
          q: '阅读：老师说明天要考试，请大家认真复习。What does the teacher ask students to do?',
          options: ['Revise carefully', 'Go home early', 'Bring food', 'Play outside'],
          answer: 0,
          difficulty: 'easy',
          explanation: '认真复习 means revise carefully.',
        },
        {
          q: '阅读：这家饭馆的菜很好吃，但是价格有点贵。What is the writer saying about the restaurant?',
          options: ['The food is good but expensive', 'The food is bad and cheap', 'The service is fast', 'It is closed today'],
          answer: 0,
          difficulty: 'medium',
          explanation: '很好吃 (tastes good) 但是 (but) 价格有点贵 (price is a bit high).',
        },
        {
          q: '阅读：我哥哥在大学学习中文。他说中文的发音很难，但是很有意思。What does the brother think of Chinese?',
          options: ['Hard pronunciation but interesting', 'Easy and boring', 'Useless', 'Too expensive'],
          answer: 0,
          difficulty: 'medium',
          explanation: '发音很难 (pronunciation is hard) 但是很有意思 (but very interesting).',
        },
      ],
    },
    {
      title: 'Answering Speed & Exam Strategy',
      notes: [
        'Skim the passage first so you know where each answer lives.',
        'Match each question to a key word you can scan for.',
        'Check the question words (什么、为什么、哪里) to know what is being asked.',
        'If a question is slow, move on and return to it — do not lose time.',
      ],
      questions: [
        {
          q: 'In a reading exam, what is the best first step?',
          options: ['Skim the passage for the main idea', 'Write the whole passage out', 'Translate every character', 'Answer questions before reading'],
          answer: 0,
          difficulty: 'easy',
          explanation: 'A quick skim gives you a map before you hunt for details.',
        },
        {
          q: 'If a question is taking too long, you should:',
          options: ['Move on and come back to it later', 'Give up the whole exam', 'Guess wildly and stop', 'Re-read the whole passage three times'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'Managing time by returning later protects your overall score.',
        },
        {
          q: 'To answer faster, match each question to:',
          options: ['A key word you can scan for in the passage', 'The longest paragraph', 'The title only', 'Your own opinion'],
          answer: 0,
          difficulty: 'medium',
          explanation: 'A clear key word lets you scan straight to the right line.',
        },
        {
          q: 'Why should you check the question words (什么、为什么、哪里) carefully?',
          options: ['They tell you what information to find', 'They are only decorative', 'They make the text longer', 'They show the price'],
          answer: 0,
          difficulty: 'easy',
          explanation: '什么 (what), 为什么 (why), 哪里 (where) tell you exactly what to locate.',
        },
      ],
    },
  ],
  exam: {
    question:
      '阅读下面的短文并回答问题：「小雨的家在学校附近。她每天走路去上学，只要十分钟。放学以后，她常常和朋友一起去图书馆看书。」(a) 小雨怎么去上学？(b) 她放学以后常常去哪里？(Read the passage and answer: (a) How does Xiaoyu travel to school? (b) Where does she often go after school?)',
    marks: 4,
    scheme: [
      'Recognises 走路 (on foot) as the answer to (a).',
      '(a) 小雨走路去上学。',
      'Recognises 图书馆 (library) as the answer to (b).',
      '(b) 她放学以后常常去图书馆看书。',
    ],
  },
};