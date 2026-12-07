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
- `/learn/:code` - Subject topics page (video, notes, quiz, flashcards per topic)
- `/learn/:code/:topicIndex` - Topic lesson (Video / Notes / Quiz / Exam tabs)
- `/flashcards` - Spaced-repetition flashcards (active recall)
- `/progress` - My Progress dashboard (topic mastery, quiz scores, cards)

## 3. Core Features
- [x] Student accounts (email/password sign up + login)
- [ ] Level selection (IGCSE / A Level, changeable anytime)
- [ ] Subject selection: mandatory + optional, exam board per subject
- [ ] Diagnostic exam: auto-scored quiz + self-rating
- [ ] Study goal generation from diagnostic results
- [ ] A Level university/course goal
- [ ] Past papers (official source links)
- [ ] Books & study resources
- [ ] Web search for relevant info
- [ ] Practice: MCQ, short questions, essays (later phase)
- [x] Topic-based revision notes library (subject > topic)
- [x] Video lessons per topic (embed + notes)
- [x] Exam-style questions with mark schemes
- [x] Flashcard decks with spaced repetition (active recall)
- [x] "My Progress" dashboard (topics covered & mastered)

### New tables
| Table | Purpose |
|-------|---------|
| topic_progress | Per-user topic status: video/notes done, quiz score, mastered |
| flashcard_reviews | Per-user spaced-repetition state per card (ease, interval, due) |

## 4. Data Model Design

### Table: profiles
| Field | Type | Description |
|-------|------|-------------|
| id | uuid (PK, → auth.users) | User id |
| display_name | text | Display name |
| level | text | 'igcse' or 'a_level' |
| target_university | text | A Level target university |
| target_course | text | A Level target course |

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