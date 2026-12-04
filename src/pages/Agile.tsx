import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n'
import { api } from '../api'
import { AGILE_TRAPS } from '../data/agileTraps'
import { AGILE_THEMES, MIN_ANSWERS, WEAK_PCT, themePct, weakThemes } from '../lib/agile'
import type { AgileThemeStat } from '../types'

/** How many of the latest agile mistakes one review series replays. */
const MISSED_SERIES = 20

/** Agile & hybrid space: diagnostic by theme, targeted practice and review of agile mistakes. */
export default function Agile() {
  const { t, L } = useI18n()
  const navigate = useNavigate()
  const [stats, setStats] = useState<AgileThemeStat[] | null>(null)
  const [missedIds, setMissedIds] = useState<string[]>([])
  const [error, setError] = useState(false)

  useEffect(() => {
    api
      .agileStats()
      .then(setStats)
      .catch(() => setError(true))
    api
      .allReview()
      .then((items) => setMissedIds(items.filter((i) => i.question.agileTheme).map((i) => i.question.id)))
      .catch(() => setMissedIds([]))
  }, [])

  if (error || stats === null) {
    return (
      <div className="page">
        <p className="muted">{error ? t('agileLoadError') : t('loading')}</p>
      </div>
    )
  }

  const answered = stats.reduce((n, s) => n + s.total, 0)
  const right = stats.reduce((n, s) => n + s.correct, 0)
  const weak = weakThemes(stats)
  const assessed = stats.some((s) => s.total >= MIN_ANSWERS)
  const weakNames = weak
    .map((s) => AGILE_THEMES.find((x) => x.id === s.theme))
    .map((x) => (x ? L(x.label) : ''))
    .join(' · ')
  const practise = (spec: string) => navigate(`/quiz?agile=${spec}`)

  return (
    <div className="page">
      <h1>{t('agileTitle')}</h1>
      <p className="subtitle">{t('agileIntro')}</p>

      <div className="card-grid agile-actions">
        <section className="card feature-card">
          <h2>{t('agileDiagnostic')}</h2>
          <p>{t('agileDiagnosticHint')}</p>
          <button className="btn btn-cta" onClick={() => practise('diagnostic')}>
            {t('start')}
          </button>
        </section>
        <section className="card feature-card">
          <h2>{t('agileWeak')}</h2>
          <p>{weak.length > 0 ? weakNames : assessed ? t('agileWeakOk', { x: WEAK_PCT }) : t('agileWeakNone')}</p>
          <button className="btn btn-secondary" disabled={weak.length === 0} onClick={() => practise(weak.map((s) => s.theme).join(','))}>
            {t('start')}
          </button>
        </section>
        <section className="card feature-card">
          <h2>{t('agileMixed')}</h2>
          <p>{t('agileMixedHint')}</p>
          <button className="btn btn-secondary" onClick={() => practise('all')}>
            {t('start')}
          </button>
        </section>
        <section className="card feature-card">
          <h2>{t('agileMissed')}</h2>
          <p>{missedIds.length > 0 ? <strong>{missedIds.length}</strong> : t('agileMissedNone')}</p>
          <button
            className="btn btn-secondary"
            disabled={missedIds.length === 0}
            onClick={() => navigate(`/quiz?ids=${missedIds.slice(0, MISSED_SERIES).join(',')}`)}
          >
            {t('start')}
          </button>
        </section>
      </div>

      <h2 className="section-title">{t('agileThemes')}</h2>
      {answered > 0 && (
        <p>
          {t('agileOverall')} : <strong>{Math.round((right / answered) * 100)}%</strong>{' '}
          <span className="muted">
            ({right}/{answered})
          </span>
        </p>
      )}
      <p className="muted">{t('agileStatsNote')}</p>

      <ul className="agile-themes">
        {AGILE_THEMES.map((theme) => {
          const s = stats.find((x) => x.theme === theme.id)
          if (!s) return null
          const rated = s.total >= MIN_ANSWERS
          const pct = rated ? themePct(s) : 0
          return (
            <li key={theme.id} className={`card agile-theme${rated ? (pct < WEAK_PCT ? ' weak' : ' ok') : ''}`}>
              <div className="agile-theme-text">
                <h3>{L(theme.label)}</h3>
                <p className="muted">
                  {L(theme.scope)} · {s.questions} {t('questionsLabel')}
                </p>
                <p className="agile-theme-score">
                  {rated ? <strong>{pct}%</strong> : t('agileNotEnough')}
                  {s.total > 0 && (
                    <span className="muted">
                      {' '}
                      ({s.correct}/{s.total} {t('agileAnswers')})
                    </span>
                  )}
                </p>
                <div className="bar-track" aria-hidden="true">
                  <div className="bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <details className="agile-traps">
                  <summary>{t('agileTraps')}</summary>
                  <ul>
                    {AGILE_TRAPS[theme.id].map((x) => (
                      <li key={x.trap.fr}>
                        <span className="agile-trap">
                          <strong>{t('agileTrapLabel')}</strong> {L(x.trap)}
                        </span>
                        <span>
                          <strong>{t('agileExpectedLabel')}</strong> {L(x.expected)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
              <button className="btn btn-secondary" onClick={() => practise(theme.id)} aria-label={`${t('agileTrain')} : ${L(theme.label)}`}>
                {t('agileTrain')}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
