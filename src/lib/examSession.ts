import type { Question, QuizMode } from '../types'

/**
 * Exam simulation in progress, kept in this browser so a reload or a closed tab loses nothing.
 * Questions (large, written once) and progress (small, written often) use separate keys.
 */
export interface ExamProgress {
  selections: number[][]
  flags: boolean[]
  visited: boolean[]
  index: number
  elapsedSec: number
}

export interface ExamSession {
  /** as displayed, i.e. with their options already shuffled */
  questions: Question[]
  progress: ExamProgress
}

const EXAM_MODES: QuizMode[] = ['exam', 'expert']

const key = (userId: number, mode: QuizMode, part: 'questions' | 'progress') =>
  `pmpquiz-exam-${userId}-${mode}-${part}`

function write(k: string, value: unknown): void {
  try {
    localStorage.setItem(k, JSON.stringify(value))
  } catch {
    // storage full or blocked: the exam goes on, it just cannot be resumed
  }
}

export function saveExamQuestions(userId: number, mode: QuizMode, questions: Question[]): void {
  clearExamSession(userId, mode)
  write(key(userId, mode, 'questions'), questions)
}

export function saveExamProgress(userId: number, mode: QuizMode, progress: ExamProgress): void {
  write(key(userId, mode, 'progress'), progress)
}

export function loadExamSession(userId: number, mode: QuizMode): ExamSession | null {
  try {
    const questions = JSON.parse(localStorage.getItem(key(userId, mode, 'questions')) ?? 'null') as Question[] | null
    const progress = JSON.parse(localStorage.getItem(key(userId, mode, 'progress')) ?? 'null') as ExamProgress | null
    if (!questions?.length || progress?.selections.length !== questions.length) return null
    return { questions, progress }
  } catch {
    return null
  }
}

export function clearExamSession(userId: number, mode: QuizMode): void {
  localStorage.removeItem(key(userId, mode, 'questions'))
  localStorage.removeItem(key(userId, mode, 'progress'))
}

export function clearAllExamSessions(userId: number): void {
  EXAM_MODES.forEach((mode) => clearExamSession(userId, mode))
}

/** Exam modes that can be resumed. */
export function pendingExams(userId: number): QuizMode[] {
  return EXAM_MODES.filter((mode) => loadExamSession(userId, mode) !== null)
}
