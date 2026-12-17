# StudyHub — IGCSE & A Level Study Platform

## 1. Project Description
StudyHub is a study hub for IGCSE and A Level students. Students create an account, pick their level (IGCSE or A Level, switchable anytime), choose optional subjects on top of mandatory ones, and set exam boards per subject (Cambridge/CAIE, Edexcel/Pearson first; AQA/OCR later). A diagnostic exam (auto-scored quiz + self-rating) generates personalised study goals and tasks based on results. A Level students can set a target university/course. The platform links to official past papers, study resources, and books, and lets students search relevant info on the web.

## 2. Page Structure
- `/` - Home / landing
- `/auth` - Sign up / login
- `/dashboard` - Student dashboard (level, subjects, exam boards, goals overview)
- `/subjects` - Subject selection & exam board setup
- `/diagnostic` - Diagnostic exam (quiz + self-rating)
- `/goals` - Study goals & tasks
- `/papers` - Past papers (linked to official sources)
- `/resources` - Books & study resources
- `/practice` - MCQ / short questions / essays (later phase)
- `/learn` - Learning hub: subject picker + exam-board filter, topic library
- `/learn/:code` - Subject topics page, with a subtopic chip per topic (links to a focused lesson)
- `/learn/:code/:topicIndex` - Topic lesson (Notes / Quiz / Exam tabs), filterable by subtopic via `?subtopic=N`
- `/exam-bank/:code` - Full subject exam bank with self-marking mark schemes (all subjects)
- `/business-0450` - Cambridge 0450 course hub: rubric table + 2/4/6/8/12-mark AO-tagged bank
- `/flashcards` - Spaced-repetition flashcards (active recall)
- `/progress` - My Progress dashboard (topic mastery, quiz scores, cards)
- `/calendar` - Personalised month calendar: every study day mapped to its exact topic
- `/practice` - Practice hub: cram tests + adaptive daily practice
- `/practice/session` - Timed cram test / daily practice question runner
- `/papers` - Past papers: official CAIE / Edexcel / AQA / OCR portals per subject
- `/resources` - Curated textbooks, revision notes, websites and videos per subject
- `/classroom` - Teacher class code + roster + task setting; student join-by-code + task list
- `/classroom/task/:taskId` - Runs a task set by the teacher (linked website quiz, teacher-written questions, or instructions)
- `/settings` - Account settings: interface language (English, Chinese, Spanish, French, Hindi, Arabic) + account info
- `/admin` - Administrator console: every account, activity trail, warnings, timeouts, bans, daily teacher code

## 3. Core Features
- [x] Student accounts (email/password sign up + login)
- [x] Teacher accounts (created with a daily, admin-visible teacher code entered only once)
- [x] Administrator account (username `admin`, password `27643510`) with an admin-only console
- [x] Account settings page with a language preference (English, Chinese, Spanish, French, Hindi, Arabic), saved on the account and applied to navigation and interface
- [x] Language switching only affects navigation/interface: English subject stays English, all non-language subjects keep English (exams are in English), and the Chinese subject is fully Chinese
- [x] Account moderation: warnings that appear on screen within seconds (or at next login), timeouts, bans
- [x] Activity trail per account (page visits + moderation events) visible to the admin
- [x] Teacher class codes: students join a class once and teachers get a roster + can set tasks
- [x] Teacher tasks can link a StudyHub quiz (subject → topic → optional subtopic, up to 15 shuffled questions), carry the teacher's own multiple-choice questions with a marked correct answer, or be plain instructions
- [x] Student task runner scores the quiz and stores the result; the teacher sees each student's score on their task
- [x] Class progress overview for teachers: class average, hand-in rate, students below target, each student's average across all set tasks, accuracy broken down per subject and per weak topic/subtopic
- [x] Suggested tasks: the overview turns a student's weakest topics into ready-made quizzes (subject → topic → subtopic) that pre-fill the task builder for that student
- [x] Level selection (IGCSE / A Level, changeable anytime)
- [x] Subject selection: mandatory + optional, exam board per subject
- [x] Diagnostic exam: auto-scored quiz + self-rating
- [x] Study goal generation from diagnostic results
- [x] A Level university/course goal
- [x] Past papers (official exam-board portals per subject)
- [x] Books & study resources (curated library, filterable by subject/type)
- [ ] Web search for relevant info (later phase)
- [x] Practice: MCQ cram tests + adaptive daily practice
- [x] Topic-based revision notes library (subject > topic)
- [x] Every quiz is a full 15 questions: focus subtopic questions + same-topic + spaced recall, each labelled
- [x] Mathematics: all eight Edexcel strands now carry 15 questions per subtopic (author-set plus generated on-topic practice)
- [x] Physics, Chemistry and Biology rebuilt in the same format as Business and Mathematics: 4 units → 12 chapters each, with chapter notes, a 15-question quiz per chapter and a unit exam question with mark scheme
- [x] Design & Technology, Economics and Computer Science rebuilt in the same format: 4 units → 12 chapters each, with chapter notes, a 15-question quiz per chapter and a unit exam question with mark scheme
- [x] Full catalogue consistency audit: all twenty subjects now show 4 units and 12 chapters, with History, Art & Design, Additional Mathematics, Further Mathematics, Psychology, Sociology and Global Perspectives rebuilt last — content taken from the published Cambridge syllabus overviews (0470, 0400, 0606, 9231, 9990, 9699, 0457) so no topic is invented
- [x] Periodic table & compound explorer (`/periodic-table`): all 118 elements with atomic data, five animated atomic models, and a formula finder
- [x] Compound explorer now shows the molecular, empirical and condensed structural formula, a drawn (displayed) formula with real bonds, and the full list of structural isomers that share the molecular formula (fourteen curated isomer sets, C2H6O through C4H10O)
- [x] Biology chapter 10 "Genetic Engineering and DNA Splicing" added to the Genetics unit: restriction enzymes, sticky ends, ligase, plasmids, vectors, marker genes, gene therapy and CRISPR, with a chapter quiz
- [x] Removed sample data: the fabricated homepage "This week's plan" percentages and made-up marketing counts are gone, replaced with figures counted from the real subject catalogue
- [x] Notes are teacher-style lessons: objectives, concept, method steps, worked example, common mistake, quiz checklist, examiner tips
- [x] Mark-scheme exam bank for every subject (`/exam-bank/:code`) with tap-to-award self-marking
- [x] Subtopics per topic: each subtopic carries focused notes, its own question set and flashcards
- [x] In-app illustrated study guides per subject (replaces external resource links and videos)
- [x] Exam-style questions with mark schemes
- [x] Flashcard decks with spaced repetition (active recall)
- [x] "My Progress" dashboard (topics covered & mastered)
- [x] Personalised study calendar (month view, topic per day, completion ticks)
- [x] Cram tests (timed, subject or mixed, instant scoring + review)
- [x] Daily practice (adaptive, weakness-weighted, streak tracking)
- [x] Personalised dashboard (today's focus, streak, quick actions)
- [x] Weekly recap card: XP per study day / practice set / correct answer, level ring, earned badges and next-badge goal (dashboard + progress)

### New tables
| Table | Purpose |
|-------|---------|
| topic_progress | Per-user topic status: video/notes done, quiz score, mastered |
| flashcard_reviews | Per-user spaced-repetition state per card (ease, interval, due) |
| calendar_checks | One row per completed study day (subject + topic ticked) |
| practice_sessions | Cram / daily practice history (mode, subjects, score, duration) |
| question_bank | Scalable question store: subject, topic, choices, answer, difficulty, explanation |
| flashcards | Card front/back pairs per topic, generated from the question bank |
| class_tasks | Teacher-set tasks: kind (text/quiz/custom), linked subject/topic/subtopic, custom questions, target student, due date |
| class_task_results | One score row per student per task (correct, total, completed_at) |

## 4. Data Model Design

### Table: profiles
| Field | Type | Description |
|-------|------|-------------|
| id | uuid (PK, → auth.users) | User id |
| display_name | text | Display name |
| level | text | 'igcse' or 'a_level' |
| target_university | text | A Level target university |
| target_course | text | A Level target course |
| language | text | Interface language code (en/zh/es/fr/hi/ar), default 'en' |

### Table: subjects
| Field | Type | Description |
|-------|------|-------------|
| id | bigint | PK |
| code | text | Unique code (e.g. 'math') |
| name | text | Subject name |
| level | text | 'igcse' / 'a_level' / 'both' |
| category | text | 'mandatory' / 'optional' |
| is_mandatory | boolean | Mandatory flag |
| exam_boards | jsonb | Available exam boards |
| description | text | Description |

### Table: user_subjects
| Field | Type | Description |
|-------|------|-------------|
| id | bigint | PK |
| user_id | uuid | → auth.users |
| subject_id | bigint | → subjects |
| level | text | Level taken at |
| exam_board | text | Chosen board |

### Table: diagnostic_results
| Field | Type | Description |
|-------|------|-------------|
| id | bigint | PK |
| user_id | uuid | → auth.users |
| subject_id | bigint | → subjects |
| score | numeric | Auto-scored quiz % |
| self_rating | int | Self rating 1-5 |

### Table: study_goals
| Field | Type | Description |
|-------|------|-------------|
| id | bigint | PK |
| user_id | uuid | → auth.users |
| title | text | Goal title |
| description | text | Goal description |
| target_university | text | A Level target |
| status | text | active/completed |

### Table: study_tasks
| Field | Type | Description |
|-------|------|-------------|
| id | bigint | PK |
| goal_id | bigint | → study_goals |
| subject_id | bigint | → subjects |
| title | text | Task title |
| priority | text | high/medium/low |
| status | text | pending/in_progress/completed |
| due_date | date | Optional deadline |

### Table: past_papers
| Field | Type | Description |
|-------|------|-------------|
| id | bigint | PK |
| subject_id | bigint | → subjects |
| level | text | igcse/a_level |
| exam_board | text | Board |
| year | int | Year |
| session | text | Exam session |
| paper | text | Paper number |
| title | text | Title |
| url | text | Official source URL |

### Table: resources
| Field | Type | Description |
|-------|------|-------------|
| id | bigint | PK |
| subject_id | bigint | → subjects |
| type | text | book/notes/video/website |
| title | text | Title |
| description | text | Description |
| url | text | Link |
| image_url | text | Cover image |

## 5. Backend / Third-party Integration Plan
- Database: Readdy Backend (connected)
- Auth: Readdy Backend Auth (email/password)
- Payment: not required at this stage
- Shopify/Stripe: not required

## 6. Development Phase Plan

### Phase 1: Foundation & Accounts
- Goal: Accounts, core navigation, home page, and basic dashboard.
- Deliverable: sign up/login, home landing page, dashboard shell showing level + subjects.

### Phase 2: Subject & Exam Board Setup
- Goal: Full level/subject/board selection UI.
- Deliverable: subject picker with mandatory + optional, exam board per subject, level switch.

### Phase 3: Diagnostic Exam & Goals
- Goal: Diagnostic quiz + self-rating, then goal/task generation.
- Deliverable: diagnostic flow, generated study goals and tasks.

### Phase 4: Past Papers & Resources
- Goal: Past papers (official links) and study resources/books.
- Deliverable: papers page, resources page, web search.

### Phase 5: Practice & University Goal (later)
- Goal: MCQ/short/essay practice, A Level university goal.
- Deliverable: practice modules, university goal setup.

### Phase 6: Full subject content build
- Goal: bring every subject up to the same depth as Business Studies and Mathematics.
- Done: every subject in the catalogue now uses the same four units of three chapters, each chapter carrying notes, key-term fact cards and a full 15-question quiz, plus one worked exam question per unit.
- Mathematics (eight Edexcel strands, 15 questions per subtopic); Business Studies; Chinese (Mandarin).
- Physics, Chemistry, Biology, Design & Technology, Economics, Computer Science, English Language, English Literature, Accounting and Geography — all rebuilt on the unit → chapter engine.
- History (Cambridge 0470: Option B core plus the Germany and Russia depth studies), Art & Design (Cambridge 0400: assessment objectives, areas of study, portfolio and externally set assignment), Additional Mathematics (Cambridge 0606: all fourteen content topics), Further Mathematics (Cambridge 9231: Further Pure 1 and 2, Further Mechanics, Further Probability and Statistics), Psychology (Cambridge 9990: approaches and debates, research methods, clinical and health, organisational and consumer), Sociology (Cambridge 9699: socialisation and methods, the family, education, globalisation and development) and Global Perspectives (Cambridge 0457: research and critical thinking, written paper, individual report, team project and global topics).
- Topic titles were taken from the published Cambridge syllabus content overviews for each subject rather than invented, so the chapter structure matches what students are actually examined on.

### Phase 7: Reference tools inside subjects
- Goal: give students the reference material that a textbook index cannot, inside the subject they are already working in.
- Chemistry: the compound explorer now answers "what does it look like", not only "what is it" — molecular formula → empirical formula → condensed structural formula → displayed formula, plus every structural isomer of that molecular formula with the property difference that separates them. Diagrams are curated structures, never inferred from the molecular formula.
- Biology: a dedicated DNA splicing chapter in the Genetics unit, from restriction enzyme and sticky ends through ligase, plasmid vector, marker gene selection, gene therapy and CRISPR-Cas9.
- Note: biology now runs 13 chapters (Genetics unit has four); the other subjects keep 4 units × 3 chapters.