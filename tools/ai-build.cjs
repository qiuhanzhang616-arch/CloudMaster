const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../src'),read=id=>JSON.parse(fs.readFileSync(path.join(root,'ai-'+id+'.json'),'utf8').replace(/^\uFEFF/, ''))
const tracks=['code','agent','lake'].map(read),stories=read('summits')
function url(s){assert.equal(new URL(s).protocol,'https:',s)}
const unique=new Set();
function checkQ(q){
 assert(q.stem&&q.why&&q.options.length===4&&q.answer.length>0&&q.answer.length<4, q.stem)
 assert(!unique.has(q.stem),q.stem);unique.add(q.stem)
 assert.equal(new Set(q.options).size,4)
 assert(q.answer.every(i=>Number.isInteger(i)&&i>=0&&i<4)&&new Set(q.answer).size===q.answer.length)
}
for(const t of tracks){
 const ref=k=>assert(t.sources[k]?.[0]&&t.sources[k]?.[1],t.id+' missing reference '+k);
 url(t.console);url(t.doc);Object.values(t.sources).forEach(v=>url(v[1]))
 assert(t.lessons.length>=4)
 for(const l of t.lessons){
  assert(l.body.length>=4&&l.flow.length===4&&l.quiz.length>=4&&l.compare.length>=3&&l.lab.steps.length>=4,l.title)
  for(let [,p,id] of l.body){assert(p);ref(id)}
  for(let r of l.compare){assert.equal(r.length,7);ref(r[5]);ref(r[6])}
  ref(l.lab.source);for(const s of l.lab.steps)assert.equal(s.length,3)
  for(let q of l.quiz){checkQ(q);assert(q.refs.length>0);q.refs.forEach(ref)}
 }
}
const materials=read('materials');tracks.forEach((t,i)=>t.lessons.forEach((l,j)=>assert(materials[i][j].length)));
const briefs=read('briefs');for(const q of briefs)for(const r of q.refs)assert(tracks[q.track].sources[r]);
for(let s of stories){url(s.url);assert(tracks.find(t=>t.id===s.topic));checkQ(s.quiz)}
let all=tracks.flatMap(t=>t.lessons)
console.log('AI 专区',all.length,'课',all.flatMap(l=>l.compare).length,'组对比',stories.length,'篇洞察',unique.size,'题')
const file='const aiLibrary='+JSON.stringify({tracks,stories,briefs,materials,asOf:'2026-12-29'}).replaceAll('<','\\u003c')+';\n'
fs.writeFileSync(path.join(root,'ai-data.js'),file)
