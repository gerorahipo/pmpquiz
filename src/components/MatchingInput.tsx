import { useI18n } from '../i18n'
import type { Question } from '../types'

interface Props {
  question: Question
  /** chosen option index per prompt, -1 (or missing) when not chosen yet */
  selected: number[]
  onChange?: (next: number[]) => void
  /** show which pairs are right/wrong (practice feedback and review) */
  revealed?: boolean
}

/** "Match each situation" items: one drop-down per prompt, each choice used once. */
export default function MatchingInput({ question, selected, onChange, revealed = false }: Props) {
  const { t, L } = useI18n()
  const prompts = question.matching?.prompts ?? []
  const expected = question.correctMultiple ?? []

  const pick = (row: number, value: number) => {
    const next = prompts.map((_, i) => selected[i] ?? -1)
    // a choice already used on another row moves to this one
    if (value >= 0) next.forEach((v, i) => v === value && (next[i] = -1))
    next[row] = value
    onChange?.(next)
  }

  return (
    <ul className="matching">
      {prompts.map((prompt, row) => {
        const value = selected[row] ?? -1
        const right = value === expected[row]
        const state = revealed ? (right ? ' right' : ' wrong') : ''
        const id = `match-${question.id}-${row}`
        return (
          <li key={row} className={`matching-row${state}`}>
            <label htmlFor={id}>{L(prompt)}</label>
            <select id={id} value={value} disabled={revealed || !onChange} onChange={(e) => pick(row, Number(e.target.value))}>
              <option value={-1}>{t('matchingChoose')}</option>
              {question.options.map((opt, i) => (
                <option key={i} value={i}>
                  {L(opt)}
                </option>
              ))}
            </select>
            {revealed && !right && (
              <span className="matching-expected">
                {t('matchingExpected')} : {L(question.options[expected[row]])}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
