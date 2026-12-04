import type { Localized, Question } from './types'

/** True for "select N" multi-response questions (the real exam's other item format). */
export function isMultiSelect(q: Pick<Question, 'correctMultiple' | 'matching'>): boolean {
  return !q.matching && Array.isArray(q.correctMultiple) && q.correctMultiple.length > 1
}

/** How many options must be picked to answer this question. */
export function selectCount(q: Pick<Question, 'correct' | 'correctMultiple' | 'matching'>): number {
  if (q.matching) return q.matching.prompts.length
  return isMultiSelect(q) ? q.correctMultiple!.length : 1
}

/**
 * A multi-response question is correct only if the selection is EXACT: same
 * count, all correct, none extra — matching real exam scoring (no partial
 * credit). A single-answer question is correct if the one selection matches.
 */
export function isAnswerCorrect(q: Question, selected: number[]): boolean {
  if (q.matching) {
    // every pair must be right: selected[i] is the option chosen for prompt i
    return q.matching.prompts.every((_, i) => selected[i] === q.correctMultiple?.[i])
  }
  if (isMultiSelect(q)) {
    const want = new Set(q.correctMultiple)
    return selected.length === want.size && selected.every((i) => want.has(i))
  }
  return selected.length === 1 && selected[0] === q.correct
}

/** True once the learner has given a full answer (all picks, or all pairs). */
export function isComplete(q: Question, selected: number[]): boolean {
  return selected.filter((i) => i >= 0).length === selectCount(q)
}

/** The learner's answer as text, in the current language. */
export function answerTexts(q: Question, selected: number[], L: (text: Localized) => string): string[] {
  if (!q.matching) return selected.map((i) => L(q.options[i]))
  const { prompts } = q.matching
  return selected.flatMap((oi, i) => (oi >= 0 ? [`${L(q.options[oi])} → ${L(prompts[i])}`] : []))
}

function shuffled(length: number): number[] {
  const order = Array.from({ length }, (_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

/** Shuffle a question's options, remapping correct / correctMultiple indices to match. */
export function shuffleOptions(q: Question): Question {
  const order = shuffled(q.options.length)
  const remapped: Question = {
    ...q,
    options: order.map((i) => q.options[i]),
    correct: order.indexOf(q.correct),
    correctMultiple: q.correctMultiple?.map((ci) => order.indexOf(ci)),
  }
  if (!remapped.matching || !remapped.correctMultiple) return remapped
  // matching items: shuffle the prompts too, keeping each one's answer with it
  const rows = shuffled(remapped.matching.prompts.length)
  const { prompts } = remapped.matching
  const answers = remapped.correctMultiple
  return {
    ...remapped,
    matching: { prompts: rows.map((i) => prompts[i]) },
    correct: answers[rows[0]],
    correctMultiple: rows.map((i) => answers[i]),
  }
}
