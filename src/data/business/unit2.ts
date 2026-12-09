import type { UnitSeed } from './types';

export const businessUnit2: UnitSeed = {
  unit: 2,
  title: 'Unit 2 · People in Business',
  overview:
    'Recruiting, organising, communicating with and motivating people so that the workforce delivers the business objectives.',
  objectives: [
    'Explain the recruitment, selection and training process and its costs.',
    'Describe organisational structures, spans of control and leadership styles.',
    'Diagnose communication barriers and motivation problems, then recommend fixes.',
  ],
  examTip:
    'For people questions, always state the effect on motivation, productivity or labour turnover — not just what the policy is.',
  chapters: [
    {
      number: 5,
      title: 'Human Resource Management (HRM)',
      notes: [
        'Human resource planning forecasts how many staff, with which skills, the business will need.',
        'Recruitment follows job analysis, then a job description (the role) and a person specification (the ideal candidate).',
        'Internal recruitment is cheaper and motivating but limits fresh ideas; external recruitment widens the field but costs more and carries more risk.',
        'Selection uses CVs, application forms, interviews, tests and references.',
        'Training is induction, on-the-job or off-the-job; redundancy means the job is no longer needed, dismissal follows misconduct or poor performance.',
      ],
      teach: {
        concept:
          'HRM is the whole chain from workforce planning to recruitment, selection, training and separation. Every choice should be judged on cost, skills and motivation.',
        steps: [
          'Start from the job: describe the duties, then specify the person needed.',
          'Compare internal and external recruitment on cost, speed, motivation and fresh ideas.',
          'Match the training method to the skill being taught — induction settles staff in, off-the-job builds technical expertise.',
          'Distinguish redundancy (the role disappears) from dismissal (the employee is at fault).',
        ],
        example:
          'A hotel promoting a sous chef to head chef is cheaper, faster and motivating, but creates a second vacancy and brings no outside ideas.',
        mistake: 'Calling any sacking a redundancy. Redundancy is about the role, not the person.',
      },
      mcqs: [
        {
          q: 'A person specification describes:',
          options: [
            'The duties and tasks of the job',
            'The qualities, skills and experience needed by the applicant',
            'The pay and conditions offered',
            'The structure of the department',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'The job description covers the role; the person specification covers the ideal candidate.',
        },
        {
          q: 'Which is an advantage of internal recruitment?',
          options: [
            'It brings fresh ideas from outside',
            'It is cheaper and motivates existing staff',
            'It always fills the post faster than external advertising',
            'It removes the need for training',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Internal candidates already know the business, and promotion signals a career path to others.',
        },
        {
          q: 'Why does induction training reduce early labour turnover?',
          options: [
            'It pays staff a higher wage',
            'It makes new staff familiar with procedures, safety and expectations',
            'It replaces the need for a job description',
            'It guarantees promotion',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Staff who understand the workplace settle in faster and are less likely to leave in the first weeks.',
        },
        {
          q: 'Redundancy occurs when:',
          options: [
            'An employee is dismissed for theft',
            'A job is no longer needed by the business',
            'An employee resigns voluntarily',
            'A worker is promoted',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            "Redundancy is about the role disappearing, not the individual's conduct.",
        },
      ],
    },
    {
      number: 6,
      title: 'Organisation and Management',
      notes: [
        'An organisational chart shows hierarchy, chain of command, span of control and delegation.',
        'Tall structures have many levels and narrow spans: close supervision but slow communication; flat structures widen spans and speed decisions.',
        'Delayering removes management levels to cut costs and improve communication.',
        'Managers plan, organise, coordinate, command and control; leadership may be autocratic, democratic or laissez-faire.',
        'Trade unions protect pay and conditions through collective bargaining and can resist change.',
      ],
      teach: {
        concept:
          'Structure decides how quickly information travels and how closely staff are supervised. Leadership style then decides how that structure feels to employees.',
        steps: [
          'Read the chart: count levels for the chain of command, count subordinates per manager for span of control.',
          'Explain the consequence of a wide or narrow span for supervision and communication.',
          'Name the leadership style and its effect on motivation and decision speed.',
          'Match the style to the situation — a crisis needs autocratic speed, skilled professionals suit laissez-faire.',
        ],
        example:
          'A hotel with three layers between general manager and receptionists communicates slowly, so guests get inconsistent answers and service standards slip.',
        mistake:
          'Confusing span of control with chain of command. Span is how many report to one manager; chain is how many levels exist.',
      },
      mcqs: [
        {
          q: 'Span of control refers to:',
          options: [
            'The number of levels in a hierarchy',
            'The number of subordinates a manager directly supervises',
            'The length of the chain of command',
            'The number of directors on the board',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation:
            'A wide span means many staff per manager; a narrow span means few, allowing closer supervision.',
        },
        {
          q: 'A laissez-faire leader is most likely to:',
          options: [
            'Make all decisions without consulting staff',
            'Ask staff to vote on every decision',
            'Set broad objectives and let staff decide how to work',
            'Set strict daily targets for each worker',
          ],
          answer: 2,
          difficulty: 'medium',
          explanation:
            'Laissez-faire leadership gives employees freedom, which suits creative and highly skilled teams.',
        },
        {
          q: 'A tall organisational structure typically has:',
          options: [
            'Few levels and very wide spans of control',
            'Many levels and narrow spans of control',
            'No chain of command',
            'No delegation of any kind',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'More levels mean more managers, each supervising fewer staff, so communication passes through more stages.',
        },
        {
          q: 'Delayering is intended mainly to:',
          options: [
            'Increase the number of management levels',
            'Reduce costs and speed up communication',
            'Widen the chain of command',
            'Remove the need for a span of control',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Removing levels cuts salary costs and shortens the route information must travel.',
        },
      ],
    },
    {
      number: 7,
      title: 'Methods of Communication',
      notes: [
        'Communication needs a sender, a clear message, a suitable medium, a receiver and feedback.',
        'Written media create a record and suit detail; verbal media give instant feedback; visual media simplify data.',
        'Two-way communication confirms understanding and improves motivation; one-way is faster but riskier.',
        'Barriers include jargon, long chains of command, the wrong medium, poor timing, culture and language.',
        'ICT widens channels but can cause information overload and reduce face-to-face contact.',
      ],
      teach: {
        concept:
          'Communication succeeds only when the receiver understands the message as intended. The medium and the number of levels decide how much of the message survives the journey.',
        steps: [
          'Decide the purpose: inform, instruct, persuade or create a record.',
          'Choose the medium from that purpose and the audience.',
          'Identify the barrier in the case, such as jargon or too many levels.',
          'Suggest a specific fix — shorten the chain, simplify the language, or add feedback.',
        ],
        example:
          'Instructions passed through three managers reach receptionists late and distorted. A daily briefing plus a shared written checklist removes the delay and the distortion.',
        mistake:
          'Naming a barrier without showing its effect. "Jargon" earns nothing until you explain who misunderstood what.',
      },
      mcqs: [
        {
          q: 'Which is a common barrier to effective communication?',
          options: [
            'Using clear, simple language',
            'A short chain of command',
            'Technical jargon understood only by specialists',
            'Giving feedback to the sender',
          ],
          answer: 2,
          difficulty: 'easy',
          explanation: 'Jargon distorts the message so the receiver cannot understand it.',
        },
        {
          q: 'Two-way communication differs from one-way because:',
          options: [
            'It is always written',
            'The receiver can respond and give feedback',
            'It travels faster',
            'It avoids using a medium',
          ],
          answer: 1,
          difficulty: 'easy',
          explanation: 'Feedback lets the sender check that the message has been understood.',
        },
        {
          q: 'A message that must be kept as evidence is best sent:',
          options: [
            'By telephone call',
            'In a written report or email',
            'By a verbal announcement',
            'By a face-to-face chat',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Written media create a permanent record of what was said, which verbal methods cannot.',
        },
        {
          q: 'Which element of the communication process tells the sender whether the message arrived correctly?',
          options: ['The medium', 'The feedback', 'The message', 'The channel'],
          answer: 1,
          difficulty: 'easy',
          explanation:
            "Feedback is the receiver's response, confirming or correcting understanding.",
        },
      ],
    },
    {
      number: 8,
      title: 'Motivating Employees',
      notes: [
        'Motivated staff raise productivity and quality, and reduce labour turnover and absenteeism.',
        'Taylor linked pay closely to output through scientific management.',
        'Maslow ranked needs from physiological and safety up to esteem and self-actualisation.',
        'Herzberg separated hygiene factors (pay, conditions) that prevent dissatisfaction from motivators (achievement, responsibility, recognition) that create effort.',
        'Financial rewards include wages, salary, bonus, commission and profit sharing; non-financial rewards include job rotation, enlargement, enrichment and teamwork.',
      ],
      teach: {
        concept:
          'Motivation is about matching the reward to the need. Money can remove dissatisfaction but rarely creates lasting engagement on its own; responsibility and recognition do.',
        steps: [
          'Identify what staff lack: pay, security, recognition or challenge.',
          'Choose a reward that addresses that need — financial for hygiene, non-financial for motivators.',
          'Explain the effect on productivity, turnover or quality.',
          'Distinguish job enlargement (more tasks at the same level) from job enrichment (more responsibility and control).',
        ],
        example:
          'Raising pay in a minimum-wage hotel reduces dissatisfaction, but giving receptionists authority to resolve guest complaints creates genuine motivation.',
        mistake:
          "Treating Herzberg's hygiene factors as motivators. Better pay stops complaints; it does not create commitment.",
      },
      mcqs: [
        {
          q: 'According to Herzberg, which is a hygiene factor?',
          options: ['Recognition', 'Responsibility', 'Working conditions', 'Achievement'],
          answer: 2,
          difficulty: 'medium',
          explanation:
            'Hygiene factors such as pay and conditions do not motivate on their own, but poor ones cause dissatisfaction.',
        },
        {
          q: "In Maslow's hierarchy, the highest level of need is:",
          options: ['Safety', 'Belonging', 'Esteem', 'Self-actualisation'],
          answer: 3,
          difficulty: 'easy',
          explanation: 'Self-actualisation — reaching full potential — sits at the top of the hierarchy.',
        },
        {
          q: 'Job enrichment differs from job enlargement because it:',
          options: [
            'Adds more tasks of the same level',
            'Adds responsibility, control and challenge',
            'Increases pay only',
            'Reduces the number of tasks',
          ],
          answer: 1,
          difficulty: 'medium',
          explanation:
            'Enrichment gives meaningful responsibility; enlargement simply widens the range of similar tasks.',
        },
        {
          q: 'Which is a financial method of motivating staff?',
          options: ['Teamwork', 'Job rotation', 'Commission on sales', 'Greater responsibility'],
          answer: 2,
          difficulty: 'easy',
          explanation:
            'Commission is a money payment linked to sales; the other options are non-financial rewards.',
        },
      ],
    },
  ],
};