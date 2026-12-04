export type Lang = 'fr' | 'en'

export type Localized = Record<Lang, string>

export type QuestionOption = Localized & { note?: Localized }

/** ECO exam domains (Examination Content Outline) */
export type Domain = 'people' | 'process' | 'business'

export type Difficulty = 'easy' | 'medium' | 'hard'

/** Development approach a question is about ('general' = applies whatever the approach). */
export type Approach = 'agile' | 'hybrid' | 'predictive' | 'general'

/** Study theme of an agile or hybrid question, used by the Agile menu. */
export type AgileTheme = 'roles' | 'events' | 'backlog' | 'metrics' | 'team' | 'delivery' | 'value' | 'hybrid'

/** Question as authored in the legacy base bank (difficulty assigned in the index) */
export interface BaseQuestion {
  id: string
  domain: Domain
  question: Localized
  /** answer options; `note` (optional) says why a WRONG option is wrong, shown after answering */
  options: QuestionOption[]
  /** index of the correct option (single-answer questions; ignored when correctMultiple is set) */
  correct: number
  /**
   * Indices of ALL correct options, for "select N" multi-response questions
   * (the real PMP exam's other item format). When present with length > 1,
   * the question is rendered as a multi-select and must be answered with
   * exactly that many choices, all correct, to count as right.
   */
  correctMultiple?: number[]
  explanation: Localized
}

/** Multi-question case study: the scenario is shared by every sub-question of the case. */
export interface CaseInfo {
  id: string
  scenario: Localized
  /** 1-based position of this question inside the case */
  index: number
  total: number
}

/** Text that is either language-neutral (numbers, codes) or localized. */
export type ExhibitText = string | Localized

/** Graphic or table shown above a question (the real exam's "graphic" item type). */
export type Exhibit =
  | { kind: 'table'; title: Localized; head: ExhibitText[]; rows: ExhibitText[][] }
  | {
      kind: 'line'
      title: Localized
      xLabels: string[]
      yLabel?: Localized
      xLabel?: Localized
      series: { name: Localized; values: (number | null)[]; dashed?: boolean }[]
    }
  | { kind: 'bar'; title: Localized; labels: ExhibitText[]; values: number[]; yLabel?: Localized; unit?: string }
  | {
      kind: 'network'
      title: Localized
      /** x/y in the 560 × 240 drawing box (node top-left) */
      nodes: { id: string; dur: number; x: number; y: number }[]
      edges: [string, string][]
    }
  | {
      kind: 'matrix'
      title: Localized
      xLabel: Localized
      yLabel: Localized
      /** x/y from 0 (low) to 100 (high) */
      points: { label: ExhibitText; x: number; y: number }[]
    }

export interface Question extends BaseQuestion {
  /**
   * "Match each situation" item: `options` are the choices and
   * `correctMultiple[i]` is the option matching `matching.prompts[i]`.
   */
  matching?: { prompts: Localized[] }
  approach?: Approach
  /** set for agile and hybrid questions only */
  agileTheme?: AgileTheme
  /** graphic / table the question refers to */
  exhibit?: Exhibit
  difficulty: Difficulty
  /** id of the PMI ECO task this question exercises, for fine-grained weak-area tracking */
  ecoTask?: string
  /** present when the question is one part of a case study */
  case?: CaseInfo
}

/**
 * Quiz modes:
 * - easy: 10–15 random easy questions
 * - medium: 50 medium questions
 * - expert: 120 hard questions, timed
 * - exam: full 180-question timed mock exam (ECO domain ratios)
 * - missed: untimed review of previously missed questions
 */
export type QuizMode = 'easy' | 'medium' | 'expert' | 'exam' | 'missed'

export interface DomainScore {
  total: number
  correct: number
}

export interface Attempt {
  id?: number
  date: number
  mode?: QuizMode
  total: number
  correct: number
  domains: Record<Domain, DomainScore>
  /** seconds actually spent, for timed modes */
  durationSec?: number
}

/**
 * A question tracked for targeted, spaced-repetition review. Created on the
 * first wrong answer; progresses through increasing review intervals as it
 * is answered correctly, and is removed once "mastered" (interval long
 * enough). A wrong answer at any point resets its progression.
 */
export interface MissedEntry {
  questionId: string
  /** number of times answered incorrectly, ever */
  count: number
  lastMissed: number
  /** consecutive correct reviews since the last miss */
  streak: number
  /** current spaced-repetition interval, in days */
  intervalDays: number
  /** SM-2-style ease factor, 1.3–2.8 */
  easeFactor: number
  /** timestamp: this entry is due for review once now >= dueDate */
  dueDate: number
}

/** Agile menu diagnostic: bank size and the user's running accuracy for one theme. */
export interface AgileThemeStat {
  theme: AgileTheme
  questions: number
  correct: number
  total: number
}

/** Running accuracy for one ECO task, incremented as questions are answered. */
export interface TaskStat {
  taskId: string
  correct: number
  total: number
}

export type ConceptCategory = 'principle' | 'performance' | 'topic'

export interface Concept {
  id: string
  category: ConceptCategory
  title: Localized
  summary: Localized
  body: Localized
  details?: Localized
  examples?: Localized
  /** common exam traps and wrong-answer patterns for this concept */
  traps?: Localized
}
