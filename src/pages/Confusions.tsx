import { useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n'
import { CONFUSIONS } from '../data/confusions'

/** "Frequent confusions": quick contrasts of look-alike concepts + a drill on exactly that distinction. */
export default function Confusions() {
  const { t, L } = useI18n()
  const navigate = useNavigate()

  return (
    <div className="page confusions-page">
      <h1>{t('confusionsTitle')}</h1>
      <p className="subtitle">{t('confusionsSubtitle')}</p>

      <div className="confusion-list">
        {CONFUSIONS.map((c) => (
          <section key={c.id} className="card confusion-card">
            <h2>{L(c.title)}</h2>
            <dl className="confusion-items">
              {c.items.map((item, i) => (
                <div key={i} className="confusion-item">
                  <dt>{L(item.term)}</dt>
                  <dd>{L(item.def)}</dd>
                </div>
              ))}
            </dl>
            <p className="confusion-tip">
              <strong>{t('confusionRule')} </strong>
              {L(c.tip)}
            </p>
            <button
              className="btn btn-secondary btn-small"
              onClick={() => navigate(`/quiz?mode=easy&ids=${c.questionIds.join(',')}`)}
            >
              {t('confusionPractice', { n: c.questionIds.length })}
            </button>
          </section>
        ))}
      </div>
    </div>
  )
}
