#!/usr/bin/env node
/**
 * Quality gate: flags questions whose correct answer is conspicuously the
 * longest option (a classic test-wiseness giveaway that hurts exam readiness).
 *
 *   node scripts/check-answer-length.mjs            # summary + worst offenders
 *   node scripts/check-answer-length.mjs --ratio 1.3 --list
 */
import fs from 'node:fs'

const args = process.argv.slice(2)
const ratioIdx = args.indexOf('--ratio')
const RATIO = ratioIdx >= 0 ? Number(args[ratioIdx + 1]) : 1.3
const LIST = args.includes('--list')

const questions = JSON.parse(fs.readFileSync(new URL('../backend/db/seed/questions.json', import.meta.url), 'utf8'))
const single = questions.filter((q) => !q.correctMultiple)

let longest = 0
const offenders = []
for (const q of single) {
  const lens = q.options.map((o) => o.fr.length)
  const c = lens[q.correct]
  const maxOther = Math.max(...lens.filter((_, i) => i !== q.correct))
  if (c === Math.max(...lens)) longest++
  if (c > maxOther * RATIO) offenders.push({ id: q.id, c, maxOther, ratio: c / maxOther })
}

const pct = (n) => ((100 * n) / single.length).toFixed(0)
console.log(`single-answer questions: ${single.length}`)
console.log(`correct answer is the longest option: ${longest} (${pct(longest)}%)  — ideal ≈ 25-35%`)
console.log(`correct > ${RATIO}× the longest distractor: ${offenders.length} (${pct(offenders.length)}%)`)
if (LIST) {
  offenders.sort((a, b) => b.ratio - a.ratio)
  for (const o of offenders) console.log(`  ${o.id}  ${o.c} vs ${o.maxOther}  (${o.ratio.toFixed(2)}×)`)
}
