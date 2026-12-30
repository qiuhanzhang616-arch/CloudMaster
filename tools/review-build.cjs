const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(path.join(__dirname,p),'utf8');
const notes=JSON.parse(read('review-notes.json')),refs=JSON.parse(read('review-sources.json')),decisions=JSON.parse(read('review-decisions.json'));
const source=JSON.parse(read('../src/bank.js').split('const BANK=')[1].split(/;\s*const FIGS/)[0]);
assert.equal(notes.length,705);
for(const [j,[id,keys,lines]] of notes.entries()){
 const q=source[j];assert.equal(id,q.id);assert.equal(id,j+1);assert(keys.length&&lines.length&&lines.join('').length>22,id+' empty');
 for(const key of keys){assert(refs[key],key);const url=new URL(refs[key][1]);assert.equal(url.protocol,'https:')}
 const change=decisions.changes[id];
 if(change){assert(!decisions.disputed[id]);assert.notEqual(change[0],q.key);
 for(const k of change[0].split(/[,_]/))assert(q.opts[k]);}
}
const out='const reviewRefs='+JSON.stringify(refs)+',reviewPolicy='+JSON.stringify(decisions)+',reviewRows='+JSON.stringify(notes)+';\n';
fs.writeFileSync(path.join(__dirname,'../src/review-data.js'),out.replaceAll('<','\\u003c'))
console.log('题目',source.length,'原空白',source.filter(t=>!t.why).length,'修订',Object.keys(decisions.changes).length,'待核',Object.keys(decisions.disputed).length)
