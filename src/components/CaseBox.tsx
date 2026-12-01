import { useI18n } from '../i18n'
import type { Question } from '../types'

/** Scenario shared by the sub-questions of a case study, shown above the question. */
export default function CaseBox({ question }: { question: Question }) {
  const { t, L } = useI18n()
  const c = question.case
  if (!c) return null
  return (
    <section className="case-box" aria-label={t('caseLabel')}>
      <p className="case-head">
        <strong>{t('caseLabel')}</strong> · {t('caseProgress', { i: c.index, n: c.total })}
      </p>
      <p className="case-scenario">{L(c.scenario)}</p>
    </section>
  )
}
