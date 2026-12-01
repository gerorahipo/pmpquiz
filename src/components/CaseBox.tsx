import { useI18n } from '../i18n'
import type { Question } from '../types'
import ExhibitView from './ExhibitView'

/** Context shown above a question: the shared case scenario (if any) and its graphic/table (if any). */
export default function CaseBox({ question }: { question: Question }) {
  const { t, L } = useI18n()
  const c = question.case
  return (
    <>
      {c && (
        <section className="case-box" aria-label={t('caseLabel')}>
          <p className="case-head">
            <strong>{t('caseLabel')}</strong> · {t('caseProgress', { i: c.index, n: c.total })}
          </p>
          <p className="case-scenario">{L(c.scenario)}</p>
        </section>
      )}
      <ExhibitView exhibit={question.exhibit} />
    </>
  )
}

