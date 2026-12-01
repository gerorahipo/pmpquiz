import { useState } from 'react'
import { api, ApiError } from '../api'
import type { TutorMessage } from '../api'
import { useI18n } from '../i18n'

const MAX_FOLLOWUPS = 4

/** "Explique-moi": on-demand AI explanation of an answered question, with short follow-up chat. */
export default function AiTutor({ questionId, chosen }: { questionId: string; chosen: string[] }) {
  const { t, lang } = useI18n()
  const [thread, setThread] = useState<TutorMessage[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<'aiError' | 'aiLimit' | 'aiUnavailable' | null>(null)
  const [draft, setDraft] = useState('')
  const [remaining, setRemaining] = useState<number | null>(null)

  const followups = thread.filter((m) => m.role === 'user').length

  async function ask(next: TutorMessage[]) {
    setBusy(true)
    setError(null)
    try {
      const res = await api.aiTutor({ questionId, lang, chosen, thread: next })
      setThread([...next, { role: 'assistant', content: res.reply }])
      setRemaining(res.remaining)
    } catch (e) {
      const msg = e instanceof ApiError ? e.message : ''
      setError(msg === 'ai-limit' ? 'aiLimit' : msg === 'ai-unavailable' ? 'aiUnavailable' : 'aiError')
    } finally {
      setBusy(false)
    }
  }

  function send() {
    const text = draft.trim()
    if (!text || busy) return
    setDraft('')
    void ask([...thread, { role: 'user', content: text }])
  }

  return (
    <div className="ai-tutor">
      {thread.length === 0 && !busy && (
        <button className="btn btn-secondary btn-small" onClick={() => ask([])}>
          ✨ {t('tutorButton')}
        </button>
      )}
      {thread.length === 0 && busy && (
        <p className="muted" role="status">
          {t('tutorThinking')}
        </p>
      )}
      {thread.length > 0 && (
        <div className="ai-thread">
          {thread.map((m, i) => (
            <p key={i} className={`ai-msg ai-msg-${m.role}`}>
              {m.content}
            </p>
          ))}
          {busy && (
            <p className="muted" role="status">
              {t('tutorThinking')}
            </p>
          )}
          {!busy && followups < MAX_FOLLOWUPS && (
            <form
              className="ai-followup"
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
            >
              <input
                type="text"
                value={draft}
                maxLength={300}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t('tutorPlaceholder')}
                aria-label={t('tutorPlaceholder')}
              />
              <button className="btn btn-secondary btn-small" type="submit" disabled={!draft.trim()}>
                {t('tutorSend')}
              </button>
            </form>
          )}
          <p className="muted ai-note">{t('tutorNote', { n: remaining ?? 0 })}</p>
        </div>
      )}
      {error && (
        <p role="alert" className="ai-error">
          {t(error)}{' '}
          {error === 'aiError' && thread.length === 0 && (
            <button className="btn btn-secondary btn-small" onClick={() => ask([])}>
              {t('retry')}
            </button>
          )}
        </p>
      )}
    </div>
  )
}
