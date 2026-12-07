/**
 * API smoke test (content, auth, quiz data, profile). Creates and deletes a throwaway account.
 *   node backend/tests/api-smoke.mjs            # against the local DDEV API
 *   API_URL=https://... node backend/tests/api-smoke.mjs
 */
// Local DDEV uses a self-signed certificate; set API_INSECURE=0 to enforce verification.
if (process.env.API_INSECURE !== '0') process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
const A = (process.env.API_URL || 'https://pmpquiz-api.ddev.site:5174').replace(/\/$/, '')
let pass = 0, fail = 0
const ok = (name, cond, extra = '') => { cond ? pass++ : fail++; console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? '  — ' + extra : ''}`) }
async function call(method, path, body, token) {
  const r = await fetch(A + path, { method, headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body !== undefined ? JSON.stringify(body) : undefined })
  const text = (await r.text()).replace(/^﻿/, '')
  let json = null; try { json = JSON.parse(text) } catch {}
  return { status: r.status, json, headers: r.headers }
}

// health + CORS
ok('health', (await call('GET', '/api/health')).json?.status === 'ok')
const pre = await fetch(A + '/api/profile', { method: 'OPTIONS', headers: { Origin: 'http://localhost:5183', 'Access-Control-Request-Method': 'PUT', 'Access-Control-Request-Headers': 'authorization,content-type' } })
ok('CORS preflight 204 + PUT allowed', pre.status === 204 && /PUT/.test(pre.headers.get('access-control-allow-methods') || ''))

// content
const easy = (await call('GET', '/api/questions?mode=easy')).json
ok('easy 10-15 questions', easy.length >= 10 && easy.length <= 15, String(easy.length))
ok('medium 50', (await call('GET', '/api/questions?mode=medium')).json.length === 50)
ok('expert 120', (await call('GET', '/api/questions?mode=expert')).json.length === 120)
const exam = (await call('GET', '/api/questions?mode=exam')).json
const dom = {}; exam.forEach((q) => (dom[q.domain] = (dom[q.domain] || 0) + 1))
ok('exam 180 questions', exam.length === 180, String(exam.length))
ok('exam split 60/74/46 (33/41/26 %)', dom.people === 60 && dom.process === 74 && dom.business === 46, JSON.stringify(dom))
const agileCount = exam.filter((q) => q.agileTheme).length
ok('exam is 60 % agile/hybrid (108 of 180)', agileCount === 108, String(agileCount))
ok('exam has no duplicate ids', new Set(exam.map((q) => q.id)).size === exam.length)
const caseGroups = {}
exam.forEach((q, i) => { if (q.case) (caseGroups[q.case.id] ||= []).push({ i, idx: q.case.index, total: q.case.total }) })
ok('exam includes case studies, complete and contiguous', Object.keys(caseGroups).length >= 5 && Object.values(caseGroups).every((g) => g.length === g[0].total && g.every((x, k) => x.idx === k + 1 && x.i === g[0].i + k)), JSON.stringify(Object.keys(caseGroups)))
const byIds = (await call('GET', '/api/questions?ids=xp01,xp03,xd19,nope')).json
ok('ids filter returns existing only', byIds.length === 3)
ok('options carry notes', byIds.some((q) => q.options.some((o) => o.note && o.note.fr && o.note.en)))
const task = (await call('GET', '/api/questions?task=process-08&limit=60')).json
ok('task filter (process-08) returns that task (case siblings may ride along)', task.length >= 40 && task.every((q) => q.ecoTask === 'process-08' || q.case), String(task.length))
const all = (await call('GET', '/api/questions')).json
ok('all questions = 853', all.length === 853, String(all.length))
const matching = all.filter((q) => q.matching)
ok('matching items: one distinct answer per prompt', matching.length === 3 && matching.every((q) => q.matching.prompts.length === q.options.length && new Set(q.correctMultiple).size === q.options.length), String(matching.length))
ok('every question valid (correct idx, fr/en, ≥2 options)', all.every((q) => q.options.length >= 2 && q.correct < q.options.length && q.question.fr && q.question.en && q.explanation.fr && q.explanation.en))
ok('agile/hybrid items carry a theme, the others none', all.every((q) => (q.approach === 'agile' || q.approach === 'hybrid') === !!q.agileTheme))
const themed = (await call('GET', '/api/questions?agile=events,roles')).json
ok('agile theme filter', themed.length === 15 && themed.every((q) => ['events', 'roles'].includes(q.agileTheme) || q.case), String(themed.length))
const diag = (await call('GET', '/api/questions?agile=diagnostic')).json
ok('agile diagnostic covers 8 themes x 3', diag.length === 24 && new Set(diag.map((q) => q.agileTheme)).size === 8, String(diag.length))
ok('concepts 41', (await call('GET', '/api/concepts')).json.length === 41)
ok('glossary 151', (await call('GET', '/api/glossary')).json.length === 151)
ok('eco-tasks 26 (ECO 2026)', (await call('GET', '/api/eco-tasks')).json.length === 26)

// auth
const email = `apitest.${Date.now()}@example.test`
const reg = await call('POST', '/api/auth/register', { email, password: 'password123' })
ok('register 201 + token', reg.status === 201 && !!reg.json?.token)
ok('register duplicate 409', (await call('POST', '/api/auth/register', { email, password: 'password123' })).status === 409)
ok('register bad email 422', (await call('POST', '/api/auth/register', { email: 'nope', password: 'password123' })).status === 422)
ok('register short password 422', (await call('POST', '/api/auth/register', { email: 'x' + email, password: 'short' })).status === 422)
ok('login wrong password 401', (await call('POST', '/api/auth/login', { email, password: 'wrongwrong' })).status === 401)
let token = reg.json.token
const login = await call('POST', '/api/auth/login', { email, password: 'password123' })
ok('login ok', login.status === 200 && !!login.json.token)
const me = await call('GET', '/api/auth/me', undefined, token)
ok('me returns user with displayName/createdAt keys', me.status === 200 && 'displayName' in me.json.user && !!me.json.user.createdAt)
ok('protected route without token 401', (await call('GET', '/api/attempts')).status === 401)
ok('protected route with bad token 401', (await call('GET', '/api/attempts', undefined, 'garbage')).status === 401)

// quiz data
const att = await call('POST', '/api/attempts', { mode: 'exam', total: 180, correct: 126, durationSec: 5000, domains: { people: { total: 60, correct: 45 }, process: { total: 74, correct: 50 }, business: { total: 46, correct: 31 } } }, token)
ok('create attempt', att.status === 201 || att.status === 200, String(att.status))
const list = await call('GET', '/api/attempts', undefined, token)
ok('list attempts', Array.isArray(list.json) && list.json.length === 1 && list.json[0].correct === 126)
ok('ai debrief requires auth', (await call('POST', '/api/ai/exam-debrief', { items: [] })).status === 401)
const aiBad = (await call('POST', '/api/ai/exam-debrief', { items: [] }, token)).status
ok('ai debrief rejects empty input (422) or reports no key (503)', aiBad === 422 || aiBad === 503, String(aiBad))
ok('ai tutor requires auth', (await call('POST', '/api/ai/tutor', {})).status === 401)
const tutorBad = (await call('POST', '/api/ai/tutor', { questionId: 'does-not-exist' }, token)).status
ok('ai tutor rejects unknown question (422) or reports no key (503)', tutorBad === 422 || tutorBad === 503, String(tutorBad))
ok('study plan requires auth', (await call('GET', '/api/study-plan')).status === 401)
const sp = await call('GET', '/api/study-plan', undefined, token)
ok('study plan empty for a new user', sp.status === 200 && sp.json.plan === null)
const spBad = (await call('POST', '/api/ai/study-plan', { examDate: '2020-01-01', hoursPerWeek: 8 }, token)).status
ok('study plan rejects a past date (422) or reports no key (503)', spBad === 422 || spBad === 503, String(spBad))
const qid = all.find((q) => q.ecoTask === 'process-04').id
ok('record wrong answer', (await call('POST', '/api/answers', { questionId: qid, correct: false }, token)).status < 300)
ok('record right answer', (await call('POST', '/api/answers', { questionId: all[3].id, correct: true }, token)).status < 300)
const stats = await call('GET', '/api/task-stats', undefined, token)
ok('task-stats has entries', Array.isArray(stats.json) && stats.json.length >= 2)
const allMissed = await call('GET', '/api/review/all', undefined, token)
ok('review/all lists the missed question', allMissed.json.some((m) => m.question.id === qid))
ok('review/due is an array', Array.isArray((await call('GET', '/api/review/due', undefined, token)).json))

ok('agile stats require auth', (await call('GET', '/api/agile-stats')).status === 401)
const themedId = all.find((q) => q.agileTheme === 'events').id
await call('POST', '/api/answers', { questionId: themedId, correct: true }, token)
const ag = (await call('GET', '/api/agile-stats', undefined, token)).json
const ev = ag.find((x) => x.theme === 'events')
ok('agile stats: 8 themes, answer counted', ag.length === 8 && ev.total === 1 && ev.correct === 1, JSON.stringify(ev))

// unseen questions come first for a signed-in learner
const inTask = all.filter((q) => q.agileTheme === 'roles' && !q.case && ![all[3].id, qid, themedId].includes(q.id))
const keep = inTask.slice(0, 5).map((q) => q.id)
for (const q of all.filter((x) => x.agileTheme === 'roles' && !keep.includes(x.id))) await call('POST', '/api/answers', { questionId: q.id, correct: true }, token)
const fresh = (await call('GET', '/api/questions?agile=roles&limit=5', undefined, token)).json
ok('draw serves unseen questions first', fresh.length === 5 && fresh.every((q) => keep.includes(q.id)), fresh.map((q) => q.id).join(','))
const seenExam = (await call('GET', '/api/questions?mode=exam', undefined, token)).json
ok('signed-in exam keeps 180 questions and 108 agile', seenExam.length === 180 && seenExam.filter((q) => q.agileTheme).length === 108)
ok('export lists seen questions', (await call('GET', '/api/profile/export', undefined, token)).json.seenQuestions.length >= 25)

// profile
const nm = await call('PUT', '/api/profile', { displayName: 'Test User' }, token)
ok('profile: update name', nm.json?.user?.displayName === 'Test User')
ok('profile: name too long 422', (await call('PUT', '/api/profile', { displayName: 'x'.repeat(81) }, token)).status === 422)
ok('profile: email change wrong password 403', (await call('PUT', '/api/profile/email', { email: 'n.' + email, password: 'bad' }, token)).status === 403)
const em = await call('PUT', '/api/profile/email', { email: 'n.' + email, password: 'password123' }, token)
ok('profile: email change ok + new token', em.status === 200 && !!em.json.token && em.json.user.email === 'n.' + email)
token = em.json.token
ok('profile: password same 422', (await call('PUT', '/api/profile/password', { currentPassword: 'password123', newPassword: 'password123' }, token)).status === 422)
ok('profile: password wrong current 403', (await call('PUT', '/api/profile/password', { currentPassword: 'nope', newPassword: 'newpass456' }, token)).status === 403)
ok('profile: password change ok', (await call('PUT', '/api/profile/password', { currentPassword: 'password123', newPassword: 'newpass456' }, token)).status === 200)
ok('profile: old password no longer works', (await call('POST', '/api/auth/login', { email: 'n.' + email, password: 'password123' })).status === 401)
ok('profile: new password works', (await call('POST', '/api/auth/login', { email: 'n.' + email, password: 'newpass456' })).status === 200)
const ex = await call('GET', '/api/profile/export', undefined, token)
ok('profile: export includes attempts+missed+stats', ex.json.attempts.length === 1 && ex.json.missedQuestions.length >= 1 && ex.json.taskStats.length >= 2 && ex.json.agileThemeStats.length >= 1)
ok('profile: reset progress wrong pwd 403', (await call('DELETE', '/api/profile/progress', { password: 'x' }, token)).status === 403)
ok('profile: reset progress ok', (await call('DELETE', '/api/profile/progress', { password: 'newpass456' }, token)).status === 200)
ok('profile: progress is empty after reset', (await call('GET', '/api/attempts', undefined, token)).json.length === 0 && (await call('GET', '/api/task-stats', undefined, token)).json.length === 0)
ok('profile: delete wrong pwd 403', (await call('DELETE', '/api/profile', { password: 'x' }, token)).status === 403)
ok('profile: delete ok 204', (await call('DELETE', '/api/profile', { password: 'newpass456' }, token)).status === 204)
ok('profile: login after delete 401', (await call('POST', '/api/auth/login', { email: 'n.' + email, password: 'newpass456' })).status === 401)
ok('unknown route 404', (await call('GET', '/api/does-not-exist')).status === 404)

console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
