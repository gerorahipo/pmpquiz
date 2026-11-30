import type { Attempt, Domain, TaskStat } from '../types'
import type { EcoTask } from '../data/ecoTasks'

/** ECO 2026 exam weighting by domain (People 33%, Process 41%, Business Environment 26%). */
export const DOMAIN_WEIGHTS: Record<Domain, number> = { people: 0.33, process: 0.41, business: 0.26 }

/** Target accuracy per domain that we consider "exam ready". */
export const TARGET_PCT = 75

export type ReadinessLevel = 'insufficient' | 'notReady' | 'progressing' | 'almostReady' | 'ready'

export interface DomainReadiness {
  domain: Domain
  correct: number
  total: number
  /** null when nothing answered yet */
  pct: number | null
  tasksCovered: number
  tasksTotal: number
}

export interface TaskReadiness {
  taskId: string
  domain: Domain
  correct: number
  total: number
  pct: number
}

export interface Readiness {
  level: ReadinessLevel
  /** blended readiness score 0-100, null when there is not enough data */
  score: number | null
  /** weighted accuracy across answered questions (ECO weights) */
  accuracy: number | null
  /** average of the last (up to 3) full exam / expert simulations */
  simulationAvg: number | null
  simulationCount: number
  answered: number
  /** share of ECO tasks with at least MIN_PER_TASK answers (0-100) */
  coverage: number
  domains: DomainReadiness[]
  /** lowest-accuracy tasks with enough data, weakest first */
  weakTasks: TaskReadiness[]
  /** tasks never (or barely) practiced */
  untouchedTasks: string[]
}

const MIN_PER_TASK = 3
const MIN_ANSWERED = 60
const MIN_COVERAGE = 50

const domainOf = (taskId: string): Domain | null => {
  if (taskId.startsWith('people-')) return 'people'
  if (taskId.startsWith('process-')) return 'process'
  if (taskId.startsWith('business-')) return 'business'
  return null
}

export function levelFor(score: number): Exclude<ReadinessLevel, 'insufficient'> {
  if (score >= 85) return 'ready'
  if (score >= TARGET_PCT) return 'almostReady'
  if (score >= 60) return 'progressing'
  return 'notReady'
}

/**
 * Estimate exam readiness from cumulative per-task accuracy and the most
 * recent full simulations. It is a training indicator, not an official score:
 * it is meant to say "keep going / focus here / you look ready".
 */
export function computeReadiness(stats: TaskStat[], ecoTasks: EcoTask[], attempts: Attempt[]): Readiness {
  const byTask = new Map(stats.map((s) => [s.taskId, s]))

  const domains: DomainReadiness[] = (['people', 'process', 'business'] as Domain[]).map((domain) => {
    const tasks = ecoTasks.filter((t) => t.domain === domain)
    let correct = 0
    let total = 0
    let covered = 0
    for (const t of tasks) {
      const s = byTask.get(t.id)
      if (!s) continue
      correct += s.correct
      total += s.total
      if (s.total >= MIN_PER_TASK) covered++
    }
    return {
      domain,
      correct,
      total,
      pct: total > 0 ? Math.round((correct / total) * 100) : null,
      tasksCovered: covered,
      tasksTotal: tasks.length,
    }
  })

  // weighted accuracy, renormalizing over domains that have data
  const withData = domains.filter((d) => d.pct !== null)
  const weightSum = withData.reduce((acc, d) => acc + DOMAIN_WEIGHTS[d.domain], 0)
  const accuracy =
    withData.length > 0 && weightSum > 0
      ? withData.reduce((acc, d) => acc + (d.pct as number) * DOMAIN_WEIGHTS[d.domain], 0) / weightSum
      : null

  const answered = domains.reduce((acc, d) => acc + d.total, 0)
  const tasksTotal = ecoTasks.length || 1
  const coveredCount = domains.reduce((acc, d) => acc + d.tasksCovered, 0)
  const coverage = Math.round((coveredCount / tasksTotal) * 100)

  const sims = attempts
    .filter((a) => (a.mode === 'exam' || a.mode === 'expert') && a.total >= 40)
    .sort((a, b) => b.date - a.date)
    .slice(0, 3)
  const simulationAvg = sims.length
    ? Math.round(sims.reduce((acc, a) => acc + (a.correct / a.total) * 100, 0) / sims.length)
    : null

  const weakTasks: TaskReadiness[] = ecoTasks
    .map((t) => {
      const s = byTask.get(t.id)
      const total = s?.total ?? 0
      const correct = s?.correct ?? 0
      return { taskId: t.id, domain: t.domain, correct, total, pct: total ? Math.round((correct / total) * 100) : 0 }
    })
    .filter((t) => t.total >= MIN_PER_TASK && t.pct < TARGET_PCT && domainOf(t.taskId) !== null)
    .sort((a, b) => a.pct - b.pct)
    .slice(0, 5)

  const untouchedTasks = ecoTasks.filter((t) => (byTask.get(t.id)?.total ?? 0) < MIN_PER_TASK).map((t) => t.id)

  const enoughData = accuracy !== null && answered >= MIN_ANSWERED && coverage >= MIN_COVERAGE
  let score: number | null = null
  if (accuracy !== null && enoughData) {
    score = Math.round(simulationAvg !== null ? 0.5 * accuracy + 0.5 * simulationAvg : accuracy)
  }

  return {
    level: score === null ? 'insufficient' : levelFor(score),
    score,
    accuracy: accuracy !== null ? Math.round(accuracy) : null,
    simulationAvg,
    simulationCount: sims.length,
    answered,
    coverage,
    domains,
    weakTasks,
    untouchedTasks,
  }
}
