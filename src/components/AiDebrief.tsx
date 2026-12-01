import { useState } from 'react'
import { Link } from 'react-router-dom'
import { api, ApiError } from '../api'
import type { ExamDebrief, DebriefItem } from '../api'
import { useI18n } from '../i18n'

const READINESS_KEYS = {
  not_ready: 'aiReadyNot',
  progressing: 'aiReadyProgressing',
  close: 'aiReadyClose',
  ready: 'aiReadyReady',
} as const

/** Personalised AI debrief for a finished practice exam (server-side Claude call). */
export default function AiDebrief({ items, mode, durationSec }: { items: DebriefItem[]; mode: string; durationSec?: number }) {
  const { t, lang } = useI18n()
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [debrief, setDebrief] = useState<ExamDebrief | null>(null)
  const [errorKey, setErrorKey] = useState<'aiError' | 'aiLimit' | 'aiUnavailable'>('aiError')

  async function run() {
    setState('loading')
    try {
      setDebrief(await api.examDebrief({ lang, mode, durationSec, items }))
      setState('done')
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : ''
      setErrorKey(msg === 'ai-limit' ? 'aiLimit' : msg === 'ai-unavailable' ? 'aiUnavailable' : 'aiError')
      setState('error')
    }
  }

  return (
    <div className="card ai-debrief">
      <h2>{t('aiTitle')}</h2>
      {state === 'idle' && (
        <>
          <p className="muted">{t('aiIntro')}</p>
          <button className="btn btn-cta" onClick={run}>
            {t('aiButton')}
          </button>
        </>
      )}
      {state === 'loading' && (
        <p className="muted" role="status">
          {t('aiLoading')}
        </p>
      )}
      {state === 'error' && (
        <>
          <p role="alert">{t(errorKey)}</p>
          {errorKey === 'aiError' && (
            <button className="btn btn-secondary" onClick={run}>
              {t('retry')}
            </button>
          )}
        </>
      )}
      {state === 'done' && debrief && (
        <div className="ai-body">
          <p className="ai-summary">{debrief.summary}</p>
          <p>
            <span className={`ai-ready ai-ready-${debrief.readiness}`}>{t(READINESS_KEYS[debrief.readiness])}</span>
          </p>
          {debrief.strengths.length > 0 && (
            <>
              <h3>{t('aiStrengths')}</h3>
              <ul>
                {debrief.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </>
          )}
          {debrief.patterns.length > 0 && (
            <>
              <h3>{t('aiPatterns')}</h3>
              <ul className="ai-patterns">
                {debrief.patterns.map((p, i) => (
                  <li key={i}>
                    <strong>{p.title}</strong>
                    <span>{p.detail}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {debrief.priorities.length > 0 && (
            <>
              <h3>{t('aiPriorities')}</h3>
              <ul>
                {debrief.priorities.map((p, i) => (
                  <li key={i}>
                    <Link to={`/quiz?mode=easy&task=${encodeURIComponent(p.task)}`} className="ai-task">
                      {p.task}
                    </Link>{' '}
                    {p.action}
                  </li>
                ))}
              </ul>
            </>
          )}
          {debrief.plan.length > 0 && (
            <>
              <h3>{t('aiPlan')}</h3>
              <ol>
                {debrief.plan.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </>
          )}
          <p className="muted ai-note">{t('aiNote', { n: debrief.remaining })}</p>
        </div>
      )}
    </div>
  )
}
