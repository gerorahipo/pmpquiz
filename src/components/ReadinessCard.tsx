import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n'
import { api } from '../api'
import { loadEcoTasks } from '../content'
import { DOMAIN_WEIGHTS, TARGET_PCT, computeReadiness } from '../lib/readiness'
import type { ReadinessLevel } from '../lib/readiness'
import type { EcoTask } from '../data/ecoTasks'
import type { Attempt, TaskStat } from '../types'
import type { UIKey } from '../i18n/translations'

const DOMAIN_LABEL_KEYS = {
  people: 'domainPeople',
  process: 'domainProcess',
  business: 'domainBusiness',
} as const

const LEVEL_KEYS: Record<ReadinessLevel, { title: UIKey; advice: UIKey }> = {
  insufficient: { title: 'readyInsufficient', advice: 'readyAdviceInsufficient' },
  notReady: { title: 'readyNotReady', advice: 'readyAdviceNotReady' },
  progressing: { title: 'readyProgressing', advice: 'readyAdviceProgressing' },
  almostReady: { title: 'readyAlmost', advice: 'readyAdviceAlmost' },
  ready: { title: 'readyReady', advice: 'readyAdviceReady' },
}

/** Exam-readiness gauge: weighted accuracy per ECO domain + recent simulations + where to focus. */
export default function ReadinessCard() {
  const { t, L } = useI18n()
  const navigate = useNavigate()
  const [stats, setStats] = useState<TaskStat[] | null>(null)
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [ecoTasks, setEcoTasks] = useState<EcoTask[]>([])

  useEffect(() => {
    api.taskStats().then(setStats).catch(() => setStats([]))
    api.listAttempts().then(setAttempts).catch(() => setAttempts([]))
    loadEcoTasks().then(setEcoTasks).catch(() => setEcoTasks([]))
  }, [])

  const readiness = useMemo(
    () => (stats && ecoTasks.length ? computeReadiness(stats, ecoTasks, attempts) : null),
    [stats, ecoTasks, attempts],
  )

  if (!readiness) return null

  const keys = LEVEL_KEYS[readiness.level]
  const taskLabel = (id: string) => {
    const task = ecoTasks.find((x) => x.id === id)
    return task ? L(task.label) : id
  }

  return (
    <section className={`card readiness readiness-${readiness.level}`} aria-labelledby="readiness-title">
      <div className="readiness-head">
        <div>
          <h2 id="readiness-title">{t('readinessTitle')}</h2>
          <p className="readiness-level">{t(keys.title)}</p>
        </div>
        <div className="readiness-score" aria-label={t('readinessScoreLabel')}>
          {readiness.score !== null ? (
            <>
              <strong>{readiness.score}</strong>
              <span>/100</span>
            </>
          ) : (
            <strong>—</strong>
          )}
        </div>
      </div>

      <p>{t(keys.advice)}</p>

      {readiness.level === 'insufficient' && (
        <p className="muted small">
          {t('readyProgressData', { answered: readiness.answered, coverage: readiness.coverage })}
        </p>
      )}

      <div className="readiness-domains">
        {readiness.domains.map((d) => {
          const pct = d.pct ?? 0
          return (
            <div key={d.domain} className="domain-bar">
              <span className="domain-bar-label">
                {t(DOMAIN_LABEL_KEYS[d.domain])} · {Math.round(DOMAIN_WEIGHTS[d.domain] * 100)}%{' '}
                <span className="muted">
                  — {d.pct === null ? t('readyNoData') : `${d.pct}% (${d.correct}/${d.total})`}
                </span>
              </span>
              <div className="bar-track readiness-track" title={t('readyTargetHint', { target: TARGET_PCT })}>
                <div
                  className={`bar-fill ${pct < 60 ? 'bar-low' : pct < TARGET_PCT ? 'bar-mid' : ''}`}
                  style={{ width: `${pct}%` }}
                />
                <span className="readiness-target" style={{ left: `${TARGET_PCT}%` }} aria-hidden="true" />
              </div>
            </div>
          )
        })}
      </div>

      <ul className="readiness-facts muted small">
        <li>{t('readyFactTarget', { target: TARGET_PCT })}</li>
        {readiness.simulationAvg !== null && (
          <li>{t('readyFactSims', { avg: readiness.simulationAvg, n: readiness.simulationCount })}</li>
        )}
        <li>{t('readyFactCoverage', { coverage: readiness.coverage })}</li>
      </ul>

      {readiness.weakTasks.length > 0 && (
        <div className="readiness-focus">
          <h3>{t('readyFocusTitle')}</h3>
          <ul>
            {readiness.weakTasks.map((w) => (
              <li key={w.taskId}>
                <span>
                  {taskLabel(w.taskId)} <span className="muted">— {w.pct}% ({w.correct}/{w.total})</span>
                </span>
                <button
                  className="btn btn-secondary btn-small"
                  onClick={() => navigate(`/quiz?mode=easy&task=${w.taskId}`)}
                >
                  {t('practiceThisTask')}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="muted small readiness-disclaimer">{t('readyDisclaimer')}</p>
    </section>
  )
}
