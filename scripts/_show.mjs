import fs from 'node:fs'
const sp='C:/Users/user/AppData/Local/Temp/claude/5bef7287fa2620f7/26a4e694-cbfd-471a-9d3f-e9b06b0abef3/scratchpad/'
const q=JSON.parse(fs.readFileSync('backend/db/seed/questions.json','utf8'))
const flagged=JSON.parse(fs.readFileSync(sp+'flagged.json','utf8'))
const done=new Set(fs.existsSync(sp+'done.json')?JSON.parse(fs.readFileSync(sp+'done.json','utf8')):[])
const [from,to]=[Number(process.argv[2]),Number(process.argv[3])]
const todo=flagged.filter(id=>!done.has(id)).slice(from,to)
for(const id of todo){const x=q.find(y=>y.id===id);const L=x.options.map(o=>o.fr.length);const m=Math.max(...L.filter((_,i)=>i!==x.correct))
console.log(`${id} c=${L[x.correct]} m=${m} | ${x.question.fr.slice(0,90).replace(/\n/g,' ')}\n OK: ${x.options[x.correct].fr}\n  EN: ${x.options[x.correct].en}\n  others: ${L.filter((_,i)=>i!==x.correct).join('/')}`)}
console.log('remaining',flagged.filter(id=>!done.has(id)).length)
