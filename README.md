# EduCareer AI — AI-Powered Education & Career Intelligence Platform

> One unified platform that follows a learner from university admission through academic performance, skill building, resume readiness and interview success.

![Stack](https://img.shields.io/badge/React-19-61dafb) ![TanStack](https://img.shields.io/badge/TanStack-Start-ff4154) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6) ![Tests](https://img.shields.io/badge/tests-vitest-6e9f18)

> **Implementation status.** The current build ships every module with a working, interactive UI powered by a **deterministic, explainable simulation engine** (`src/lib/ai-engine.ts`) and mock datasets (`src/data`). The ML models, datasets and APIs below describe the **target production design**; each engine function is a drop-in seam for the corresponding model or LLM call.

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Proposed Solution](#3-proposed-solution)
4. [System Architecture](#4-system-architecture)
5. [Technologies and Tools Used](#5-technologies-and-tools-used)
6. [Implementation Methodology](#6-implementation-methodology)
7. [AI/ML Model Details](#7-aiml-model-details)
8. [Dataset Information](#8-dataset-information)
9. [API Integrations](#9-api-integrations)
10. [Screenshots of the Application](#10-screenshots-of-the-application)
11. [Challenges Faced](#11-challenges-faced)
12. [Future Enhancements](#12-future-enhancements)
13. [Getting Started](#getting-started)

---

## 1. Project Overview

**Vision.** Replace disconnected academic portals, generic career counselling and guesswork-based job preparation with a single data-driven companion that gives every student personalised, explainable guidance, and gives advisors early warning signals.

**Target users**

| User | Needs | Key modules |
|---|---|---|
| Prospective students | Where to apply, odds, scholarships | Admission Assistant |
| Enrolled students | Grade outlook, career direction, job readiness | Performance Prediction, Career Engine, Learning Path, Resume Analyzer, Interview Prep |
| Advisors / faculty | Cohort monitoring, early risk detection | Dashboard (Advisor view), Student Management, Performance Prediction |
| Institution admins | Placement and retention outcomes | Dashboard KPIs, Docs & Architecture |

**Core capabilities**
- Role-aware dashboard (Student vs. Admin/Advisor) with KPI cards and trend analytics
- Admission probability scoring with Reach / Target / Safe tiers and scholarship matching
- Student directory with automated risk classification (On Track / Needs Attention / At Risk)
- What-if grade and dropout-risk prediction with feature importance and interventions
- ATS resume scoring, keyword-gap analysis and bullet rewrites
- Career matching with salary, demand trend and skill-gap breakdown
- Auto-generated 8-week learning roadmap with progress tracking
- Mock interview simulator with scoring, missing points and model answers
- Light/dark mode, collapsible sidebar, responsive layout

---

## 2. Problem Statement

| # | Problem | Impact |
|---|---|---|
| P1 | **Fragmented academic tracking.** Attendance, marks and assignments live in separate LMS/ERP silos. | Nobody sees the full picture of a student until results are published. |
| P2 | **Generic career counselling.** Advice is one-size-fits-all and rarely tied to a student's measurable skills. | Students choose paths that don't match their strengths or market demand. |
| P3 | **Lack of early risk intervention.** At-risk students are identified after failing. | Higher dropout and repeat rates; reactive rather than preventive support. |
| P4 | **ATS resume gaps.** Most resumes are filtered by Applicant Tracking Systems before a human reads them. | Qualified students are rejected for missing keywords or weak formatting. |
| P5 | **Unstructured admission and interview preparation.** Students rely on forums and paid consultants. | Unequal access to quality guidance. |

---

## 3. Proposed Solution

EduCareer AI connects the modules through a shared student profile, so the output of one module becomes the input of the next (for example, Career Engine skill gaps generate the Learning Path).

| Module | Route | Solves | How |
|---|---|---|---|
| AI Admission Assistant | `/admissions` | P5 | Conversational profile intake → admission probability per university → tiered shortlist, scholarships, document checklist |
| Smart Student Management | `/students` | P1, P3 | Unified directory merging attendance, marks and assignment data with automatic risk badges and advisor notes |
| Performance Prediction | `/performance` | P3 | What-if predictor → predicted grade, risk gauge, feature importance, automated interventions |
| AI Resume Analyzer | `/resume-analyzer` | P4 | ATS score, matched vs. missing keywords, impact rewrites, formatting checks |
| Career Recommendation Engine | `/career-engine` | P2 | Strengths + skills + work style → ranked careers with match %, salary, demand and skill gaps |
| Personalized Learning Path | `/learning-path` | P2 | Skill gaps → week-by-week roadmap with topics, hours, mini-projects and progress |
| AI Interview Preparation | `/interview-prep` | P5 | Role/type/difficulty-based mock interview with instant evaluation and model answers |

The **Dashboard** (`/`) aggregates all modules, and **Docs & Architecture** (`/docs`) documents the system for evaluators.

```mermaid
flowchart LR
    A[Admission Assistant] --> B[Student Profile]
    B --> C[Student Management]
    C --> D[Performance Prediction]
    B --> E[Career Engine]
    E -- skill gaps --> F[Learning Path]
    F --> G[Resume Analyzer]
    G --> H[Interview Prep]
    D -- risk alerts --> C
    H --> I[Placement Ready]
```

---

## 4. System Architecture

```mermaid
flowchart TB
    subgraph FE["Frontend UI - React 19 + TanStack Router"]
        UI1[Dashboard]
        UI2[Admissions]
        UI3[Students]
        UI4[Performance]
        UI5[Resume Analyzer]
        UI6[Career Engine]
        UI7[Learning Path]
        UI8[Interview Prep]
        CTX[App Context: role, theme, career selection]
    end

    subgraph GW["API Gateway / Edge Functions - TanStack Start on Cloudflare Workers"]
        SF1[Server functions - typed RPC]
        SF2[REST server routes /api/*]
        AUTH[Auth middleware - JWT session]
        VAL[Zod input validation]
    end

    subgraph AI["AI/ML Inference Layer"]
        ENG[Explainable scoring engine - ai-engine.ts]
        ML1[XGBoost / Random Forest - performance and risk]
        ML2[Embeddings + cosine similarity - resume and career]
        ML3[Hybrid recommender - learning paths]
        LLM[LLM via Lovable AI Gateway - admissions, interviews, rewrites]
    end

    subgraph DB["Database and Storage - Lovable Cloud / PostgreSQL"]
        T1[(students, grades, attendance)]
        T2[(universities, careers, skills)]
        T3[(resumes, interview sessions)]
        VEC[(pgvector embeddings)]
        OBJ[[Object storage - resume files]]
    end

    FE --> GW
    GW --> AUTH --> VAL
    VAL --> ENG
    VAL --> ML1
    VAL --> ML2
    VAL --> ML3
    VAL --> LLM
    ML2 <--> VEC
    GW <--> T1
    GW <--> T2
    GW <--> T3
    GW <--> OBJ
```

**Request lifecycle (Resume Analyzer example)**

```mermaid
sequenceDiagram
    participant U as Student
    participant UI as React UI
    participant SF as Server Function
    participant ST as Storage
    participant AI as AI Layer
    participant DB as Database
    U->>UI: Drop resume + choose role
    UI->>SF: analyzeResume(file, role)
    SF->>ST: Store file
    SF->>AI: Parse text, embed, score vs JD keywords
    AI-->>SF: ATS score, gaps, rewrites
    SF->>DB: Save analysis
    SF-->>UI: Typed result
    UI-->>U: Score ring, keyword chips, Before/After
```

**Repository structure**

```text
src/
├─ routes/              # thin file-based routes (one per URL)
├─ components/
│  ├─ modules/          # page-level screens for each module
│  ├─ layout/           # sidebar, top bar, footer, app context
│  ├─ common/           # shared widgets (ScoreRing, RiskBadge, PageHeader)
│  └─ ui/               # shadcn/ui primitives
├─ lib/ai-engine.ts     # AI simulation models (pure, testable)
├─ data/                # mock datasets (students, universities, careers, ...)
├─ types/               # shared TypeScript types
└─ test/                # vitest unit tests
docs/screenshots/       # application screenshots
```

---

## 5. Technologies and Tools Used

| Category | Technology | Purpose |
|---|---|---|
| **Frontend** | React 19, TypeScript (strict) | Component-based UI with full type safety |
| | TanStack Start + TanStack Router | SSR, file-based routing, server functions |
| | TanStack Query | Server-state caching (production data layer) |
| **Styling / UI** | Tailwind CSS v4 | Utility styling with semantic oklch design tokens |
| | shadcn/ui + Radix UI | Accessible primitives (Dialog, Sheet, Slider, Select, Table) |
| | lucide-react | Icon system |
| | Sonner | Toast notifications |
| **Data Visualization** | Recharts | Area, line and bar charts, feature importance |
| | Custom SVG | ATS score ring, dropout risk gauge |
| **Backend / Cloud** | Cloudflare Workers (edge runtime) | Hosting SSR and server functions |
| | Lovable Cloud (PostgreSQL, Auth, Storage) | Persistence, authentication, file storage (planned) |
| | Zod | Input validation |
| **AI / NLP Layer** | Explainable scoring engine (`ai-engine.ts`) | Current deterministic inference |
| | Lovable AI Gateway (LLMs) | Conversational advising, evaluation, rewrites (planned) |
| | Scikit-learn / XGBoost (offline training) | Tabular performance and risk models |
| | Text embeddings + pgvector | Semantic resume/job/career matching |
| **DevOps / GitHub** | Git + GitHub | Version control, PR reviews |
| | Vitest | Unit tests for every AI function |
| | ESLint + Prettier | Linting and formatting |
| | Bun | Package management and scripts |

---

## 6. Implementation Methodology

An **Agile, modular** approach was followed in two-week sprints; each module was built as an independent, testable vertical slice.

```mermaid
flowchart LR
    P1[1. Requirement Analysis] --> P2[2. UI/UX Prototyping]
    P2 --> P3[3. Design System and Layout]
    P3 --> P4[4. Module Development]
    P4 --> P5[5. AI Engine and ML Pipeline]
    P5 --> P6[6. Testing and Validation]
    P6 --> P7[7. Deployment and Docs]
    P6 -. feedback .-> P4
```

| Phase | Activities | Deliverables |
|---|---|---|
| 1. Requirement analysis | Stakeholder interviews (students, advisors), problem mapping P1–P5 | User stories, module list |
| 2. UI prototyping | Wireframes, dashboard IA, role-based flows | Clickable prototype |
| 3. Design system | Semantic color tokens, light/dark themes, responsive sidebar | `styles.css`, layout components |
| 4. Module development | Build each of the 8 screens with mock data | `src/components/modules/*` |
| 5. AI engine / ML pipeline | Explainable scoring functions; offline training of production models; inference endpoints | `ai-engine.ts`, model artefacts |
| 6. Testing | Unit tests per model rule, browser flow tests, accessibility checks | `src/test/*` |
| 7. Deployment and docs | Edge deployment, README, in-app `/docs` | Published app, documentation |

---

## 7. AI/ML Model Details

| Module | Current implementation | Production model | Key features / inputs | Output | Evaluation metric |
|---|---|---|---|---|---|
| Performance Prediction | Weighted linear model (GPA 40%, attendance 25%, assignments 20%, study hours 15%) | **XGBoost / Random Forest** regressor + classifier; SHAP for explainability | Attendance, study hours, assignment score, previous GPA, failures, engagement | Predicted grade, dropout probability, feature importance | RMSE, F1, ROC-AUC |
| Student risk status | Weighted composite thresholds | **Logistic Regression / Gradient Boosting** classifier | Attendance, internal marks, assignment completion | On Track / Needs Attention / At Risk | Recall on At-Risk class |
| Admission Assistant | Probability from acceptance rate, GPA and test-score deltas | **Prompt-engineered LLM** for dialogue + **Logistic Regression** admit model | GPA, test scores, budget, major, country | Reach/Target/Safe list, probability %, scholarships | Brier score, calibration |
| Resume Analyzer | Keyword coverage + section, metrics and verb heuristics | **Transformer (BERT/LLM) embeddings + cosine similarity** vs. job description; LLM for rewrites | Resume text, target role keywords | ATS score, missing keywords, rewrites | Precision@k, human rating |
| Career Engine | Weighted overlap of skills, strengths and work styles | **Sentence embeddings + cosine similarity** against O*NET occupation profiles | Strengths, skills, work-style preferences | Ranked careers, match %, skill gaps | NDCG@5 |
| Learning Path | Skill-gap ordered weekly plan generator | **Hybrid recommender: content-based (skill graph) + collaborative filtering** (peer completion) | Target career, skill gaps, progress | 8-week roadmap | Completion rate, skill uplift |
| Interview Prep | Key-point coverage + answer depth scoring | **Prompt-engineered LLM evaluator** with rubric (STAR for behavioral) | Question, rubric, user answer | Score, strengths, missing points, model answer | Agreement with human graders |

**Explainability principle.** Every score shown in the UI is accompanied by the reason: feature importance bars, matched vs. missing keywords, skill gap chips and missing interview points.

---

## 8. Dataset Information

| Dataset | Source | Used by | Key fields |
|---|---|---|---|
| UCI Student Performance Dataset | UCI ML Repository (Cortez & Silva, 2008) | Performance Prediction, Risk | `studytime`, `failures`, `absences`, `G1`, `G2`, `G3` |
| OULAD (Open University Learning Analytics) | Open University | Dropout risk | Clickstream, assessments, final result |
| O*NET Occupational Database | U.S. Dept. of Labor | Career Engine | Occupation, skills, knowledge, work styles, outlook |
| Resume–Job Description corpora | Kaggle resume datasets, public JD collections | Resume Analyzer | Resume text, category, JD text, required skills |
| University admissions data | Public rankings / Common Data Sets | Admission Assistant | Acceptance rate, avg GPA/test, tuition, scholarships |
| Interview question bank | Curated | Interview Prep | Question, type, difficulty, key points, sample answer |

**Application schema (core entities)**

```mermaid
erDiagram
    STUDENT ||--o{ SEMESTER_RESULT : has
    STUDENT ||--o{ ADVISOR_NOTE : receives
    STUDENT ||--o{ RESUME_ANALYSIS : submits
    STUDENT ||--o{ INTERVIEW_SESSION : practices
    STUDENT ||--o| LEARNING_PATH : follows
    CAREER ||--o{ LEARNING_PATH : targets
    CAREER }o--o{ SKILL : requires
    UNIVERSITY }o--o{ MAJOR : offers

    STUDENT {
        string id PK
        string name
        string program
        int year
        float attendance
        float internal_marks
        float assignment_completion
        float gpa
    }
    SEMESTER_RESULT {
        string student_id FK
        string term
        float gpa
    }
    CAREER {
        string id PK
        string title
        string salary_range
        string demand_trend
    }
    UNIVERSITY {
        string name PK
        string country
        float avg_gpa
        int avg_test
        int tuition
        float acceptance_rate
    }
```

The current build ships mock equivalents of these datasets in `src/data/` (`students.ts`, `universities.ts`, `careers.ts`, `resume.ts`, `interview.ts`).

---

## 9. API Integrations

**Planned REST endpoints** (server routes under `/api`, typed server functions for in-app calls)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/admissions/recommend` | Profile → ranked universities | Student |
| `GET` | `/api/students` | Directory with filters `?q=&risk=&program=` | Advisor |
| `POST` | `/api/students` | Add student | Advisor |
| `POST` | `/api/students/:id/notes` | Add advisor note | Advisor |
| `POST` | `/api/performance/predict` | What-if prediction + importance | Student / Advisor |
| `POST` | `/api/resume/analyze` | Resume file + role → ATS report | Student |
| `POST` | `/api/careers/match` | Assessment → top careers | Student |
| `POST` | `/api/learning-path` | Career + gaps → 8-week plan | Student |
| `POST` | `/api/interview/evaluate` | Question + answer → evaluation | Student |

**External / AI services**

| Service | Role |
|---|---|
| Lovable AI Gateway (LLM inference) | Admission dialogue, resume rewrites, interview evaluation, embeddings |
| Lovable Cloud Auth | Email / Google sign-in, JWT sessions, role-based access (student, advisor, admin) |
| Lovable Cloud Storage | Resume file storage |
| LMS / ERP connectors (future) | Attendance and marks sync |

**Data flow and security**

```mermaid
flowchart LR
    C[Client] -- HTTPS + JWT --> S[Server function]
    S -- verify role --> R{Authorized?}
    R -- no --> E[401 / 403]
    R -- yes --> V[Zod validation]
    V --> M[AI model / LLM]
    M --> D[(Database)]
    D --> S
    S --> C
```

API keys stay on the server; the browser never sees model credentials. Row-level security limits students to their own records and advisors to their cohort.

---

## 10. Screenshots of the Application

Drop your captures into `docs/screenshots/` using the file names below.

| Dashboard | AI Admission Assistant |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Admission Assistant](docs/screenshots/admissions.png) |
| **Smart Student Management** | **Performance Prediction** |
| ![Student Management](docs/screenshots/students.png) | ![Performance Prediction](docs/screenshots/performance.png) |
| **AI Resume Analyzer** | **Career Recommendation Engine** |
| ![Resume Analyzer](docs/screenshots/resume-analyzer.png) | ![Career Engine](docs/screenshots/career-engine.png) |
| **Personalized Learning Path** | **AI Interview Preparation** |
| ![Learning Path](docs/screenshots/learning-path.png) | ![Interview Prep](docs/screenshots/interview-prep.png) |
| **Dark Mode** | **Docs & Architecture** |
| ![Dark Mode](docs/screenshots/dark-mode.png) | ![Docs](docs/screenshots/docs.png) |

---

## 11. Challenges Faced

| Challenge | Description | Mitigation |
|---|---|---|
| Data sparsity | New institutions have few historical records; many features are missing. | Transfer learning from public datasets (UCI, OULAD), imputation, simple interpretable baselines first |
| Cold-start career recommendations | New users have no history for collaborative filtering. | Content-based matching on the explicit assessment and O*NET profiles; collaborative signals added as data grows |
| ATS parsing variance | PDFs with columns, tables or images parse inconsistently, and every ATS behaves differently. | Text normalisation, section detection, semantic (embedding) matching instead of exact keywords only |
| Model explainability | Advisors and students distrust black-box scores. | Transparent weighted engine, SHAP-style feature importance, matched/missing evidence on every result |
| Bias and fairness | Admission and risk models can encode demographic bias. | Exclude protected attributes, audit error rates per group |
| State across modules | Career output must flow into the learning path. | Shared app context, planned persistence in the database |

---

## 12. Future Enhancements

- **Real-time LMS/ERP sync** — Moodle, Canvas and campus ERP connectors for live attendance and marks
- **Voice-based WebRTC mock interviews** — spoken answers with real-time transcription and delivery feedback
- **Multilingual admission support** — conversational advising in regional and international languages
- **Mobile companion app** — reminders, learning-path progress and risk alerts on the go
- Persistent accounts with role-based access and advisor cohorts
- Production ML models trained on institutional data with continuous evaluation
- Placement analytics and employer job-matching portal

---

## Getting Started

```bash
bun install
bun run dev        # start the dev server
bun run test       # run unit tests (vitest)
bun run build      # production build
```

## License

MIT — for academic and educational use.
