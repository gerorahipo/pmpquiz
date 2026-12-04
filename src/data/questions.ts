import type { Difficulty, Question } from '../types'
import { BASE_QUESTIONS } from './questions-base'
import { EASY_QUESTIONS } from './questions-easy'
import { MEDIUM_QUESTIONS } from './questions-medium'
import { HARD_QUESTIONS_1 } from './questions-hard-1'
import { HARD_QUESTIONS_2 } from './questions-hard-2'
import { HARD_QUESTIONS_3 } from './questions-hard-3'
import { PMPDORE_QUESTIONS } from './questions-pmpdore'
import { EXTRA_QUESTIONS } from './questions-extra'
import { MULTI_QUESTIONS } from './questions-multi'
import { ORG_SELECTION_QUESTIONS } from './questions-org-selection'
import { STAKEHOLDERS_COMMS_QUESTIONS } from './questions-stakeholders-comms'
import { GOVERNANCE_QUESTIONS } from './questions-governance'
import { WBS_SCOPE_QUESTIONS } from './questions-wbs-scope'
import { COMPLIANCE_REQUIREMENTS_QUESTIONS } from './questions-compliance-requirements'
import { FOUNDATIONS_PLANNING_QUESTIONS } from './questions-foundations-planning'
import { CONFLICT_RISK_ISSUES_QUESTIONS } from './questions-conflict-risk-issues'
import { CHANGE_CLOSURE_QUESTIONS } from './questions-change-closure'
import { ECO2026_ETHICS_QUESTIONS } from './questions-eco2026-ethics'
import { TOOLS_TECHNIQUES_QUESTIONS } from './questions-tools-techniques'
import { STAKEHOLDERS_ADVANCED_QUESTIONS } from './questions-stakeholders-advanced'
import { SCHEDULE_ADVANCED_QUESTIONS } from './questions-schedule-advanced'
import { COST_ADVANCED_QUESTIONS } from './questions-cost-advanced'
import { ECO2026_COVERAGE_QUESTIONS } from './questions-eco2026-coverage'
import { ECO2026_ENABLERS_QUESTIONS } from './questions-eco2026-enablers'
import { AGILE_HYBRID_QUESTIONS } from './questions-agile-hybrid'
import { AGILE_MORE_QUESTIONS } from './questions-agile-more'
import { AGILE_PRACTICE_QUESTIONS } from './questions-agile-practice'
import { EXAM_PRACTICE_QUESTIONS } from './questions-exam-practice'
import { AGILE_THEME_QUESTIONS } from './questions-agile-themes'
import { GRAPHICS_QUESTIONS } from './questions-graphics'
import { CASE_STUDIES, flattenCases } from './cases'
import { QUESTION_ECO_TASK } from './questionEcoTags'
import { QUESTION_APPROACH } from './questionApproach'

/** Bump this version whenever the question bank changes (used by the API seed). */
export const QUESTIONS_VERSION = 30

/** Difficulty assignment for the original (v1) question bank. */
const BASE_EASY_IDS = new Set([
  'p03', 'p08', 'p12',
  'q03', 'q05', 'q06', 'q07', 'q08', 'q10', 'q15',
  'b02', 'b04',
])

const baseWithDifficulty: Question[] = BASE_QUESTIONS.map((q) => ({
  ...q,
  difficulty: (BASE_EASY_IDS.has(q.id) ? 'easy' : 'medium') as Difficulty,
}))

const RAW_QUESTIONS: Question[] = [
  ...baseWithDifficulty,
  ...EASY_QUESTIONS,
  ...MEDIUM_QUESTIONS,
  ...HARD_QUESTIONS_1,
  ...HARD_QUESTIONS_2,
  ...HARD_QUESTIONS_3,
  ...PMPDORE_QUESTIONS,
  ...EXTRA_QUESTIONS,
  ...MULTI_QUESTIONS,
  ...ORG_SELECTION_QUESTIONS,
  ...STAKEHOLDERS_COMMS_QUESTIONS,
  ...GOVERNANCE_QUESTIONS,
  ...WBS_SCOPE_QUESTIONS,
  ...COMPLIANCE_REQUIREMENTS_QUESTIONS,
  ...FOUNDATIONS_PLANNING_QUESTIONS,
  ...CONFLICT_RISK_ISSUES_QUESTIONS,
  ...CHANGE_CLOSURE_QUESTIONS,
  ...ECO2026_ETHICS_QUESTIONS,
  ...TOOLS_TECHNIQUES_QUESTIONS,
  ...STAKEHOLDERS_ADVANCED_QUESTIONS,
  ...SCHEDULE_ADVANCED_QUESTIONS,
  ...COST_ADVANCED_QUESTIONS,
  ...ECO2026_COVERAGE_QUESTIONS,
  ...ECO2026_ENABLERS_QUESTIONS,
  ...AGILE_HYBRID_QUESTIONS,
  ...AGILE_MORE_QUESTIONS,
  ...AGILE_PRACTICE_QUESTIONS,
  ...EXAM_PRACTICE_QUESTIONS,
  ...AGILE_THEME_QUESTIONS,
  ...GRAPHICS_QUESTIONS,
  ...flattenCases(CASE_STUDIES),
]

/** Attach the ECO task tag (weak-area tracking) and the development approach to each question. */
export const QUESTIONS: Question[] = RAW_QUESTIONS.map((q) => ({
  ...q,
  ecoTask: QUESTION_ECO_TASK[q.id] ?? q.ecoTask,
  ...(QUESTION_APPROACH[q.id] ?? { approach: 'general' as const }),
}))
