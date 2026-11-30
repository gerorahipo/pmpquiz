import fs from 'node:fs'
const sp = 'C:/Users/user/AppData/Local/Temp/claude/5bef7287fa2620f7/26a4e694-cbfd-471a-9d3f-e9b06b0abef3/scratchpad/'
const patch = JSON.parse(fs.readFileSync(sp + process.argv[2], 'utf8'))
const seed = JSON.parse(fs.readFileSync('backend/db/seed/questions.json', 'utf8'))
const files = fs.readdirSync('src/data').filter(f => /^questions.*\.ts$/.test(f) && f !== 'questions.ts').map(f => 'src/data/' + f)
const content = Object.fromEntries(files.map(f => [f, fs.readFileSync(f, 'utf8').split('\n')]))
const q = s => JSON.stringify(s)
let ok = 0
const doneFile = sp + 'done.json'
const done = new Set(fs.existsSync(doneFile) ? JSON.parse(fs.readFileSync(doneFile, 'utf8')) : [])
for (const [id, txt] of Object.entries(patch)) {
  const item = seed.find(x => x.id === id)
  if (!item) { console.log('no seed', id); continue }
  let applied = false
  for (const f of files) {
    const lines = content[f]
    const idLine = lines.findIndex(l => (l.includes(`id: '${id}'`) || l.includes(`id: "${id}"`)))
    if (idLine < 0) continue
    const optStart = lines.findIndex((l, i) => i > idLine && /^\s*options: \[/.test(l))
    const baseIndent = lines[optStart].search(/\S/)
    let k = -1, frLine = -1
    for (let i = optStart + 1; i < lines.length; i++) {
      if (/^\s*\],?\s*$/.test(lines[i]) && lines[i].search(/\S/) <= baseIndent) break
      if (/\bfr:/.test(lines[i])) { k++; if (k === item.correct) { frLine = i; break } }
    }
    if (frLine < 0) { console.log('fr line not found', id); break }
    const indent = lines[frLine].match(/^\s*/)[0]
    if (/\{\s*fr:.*en:/.test(lines[frLine])) {
      lines[frLine] = `${indent}{ fr: ${q(txt.fr)}, en: ${q(txt.en)} },`
    } else {
      if (!/^\s*en:/.test(lines[frLine + 1])) { console.log('en line not found', id); break }
      lines[frLine] = `${indent}fr: ${q(txt.fr)},`
      lines[frLine + 1] = `${indent}en: ${q(txt.en)},`
    }
    applied = true; ok++; done.add(id)
    break
  }
  if (!applied) console.log('FAILED', id)
}
for (const f of files) fs.writeFileSync(f, content[f].join('\n'))
fs.writeFileSync(doneFile, JSON.stringify([...done]))
console.log('applied', ok, 'of', Object.keys(patch).length)
