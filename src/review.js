// The source file is immutable. All consumers see the same reviewed answer.
const changes=reviewPolicy.changes, disputes=reviewPolicy.disputed;
const excluded=id=>Boolean(disputes[id]), scorable=ids=>ids.filter(id=>!excluded(id));
for(const q of BANK){
 q.original=q.key;
 if(changes[q.id])q.key=changes[q.id][0];
 if(q.id===294)q.opts.E='CNAME 记录（原卷拼作 CMAME）';
}
function scoreRun(r){
 const items=scorable(r.ids);
 r.count=items.length;
 r.yes=items.filter(id=>correct(byId(id),r.values[id])).length;
 r.score=items.length?Math.floor(r.yes*100/items.length):null;
 return r;
}
function reviewMigration(){
 if(data.answerReview===1)return;
 let revised=[...Object.keys(changes),...Object.keys(disputes)].map(Number);
 for(let group of Object.values(data.history)){
  for(let r of group){
   if(!r.ids?.some(id=>revised.includes(id)))continue;
   r.originalScore=r.score;
   scoreRun(r);
  }
 }
 data.oldPractice=[];
 for(let id of revised){
  let row=data.work[id];
  if(row&&!row.values){row.ok=null;data.oldPractice.push(id)}
  if(data.errors[id]){data.oldErrors??={};data.oldErrors[id]=true}
  if(excluded(id)||row&&!row.values)delete data.errors[id];
  else if(row?.values){row.ok=correct(byId(id),row.values);data.errors[id]=!row.ok||row.unsure}
  else{
   const r=data.history[chapterOf(idx[byId(id).topic])]?.findLast?.(r=>r.ids.includes(id));
   if(r)data.errors[id]=!correct(byId(id),r.values[id])
  }
 }
 data.answerReview=1;
}
function supporting(id){
 const [,refs,notes]=reviewRows[id-1],q=byId(id);
 const explain=notes.map(s=>{
 const m=s.match(/^([A-D] · [^　]+)　(.*)$/);
 return m?'<div class="reason"><b>'+esc(m[1])+'</b><p>'+esc(m[2])+'</p></div>':'<p>'+esc(s)+'</p>'
 }).join('');
 const note=changes[id]?'<div class="changeInfo">原卷 '+pretty(q.original.split(','))+' → 本版 '+pretty(q.key.split(','))+'<br>'+esc(changes[id][1])+'</div>':excluded(id)?'<div class="changeInfo warn">暂不计分 · '+esc(disputes[id])+'<br>原卷给出 '+pretty(q.original.split(','))+'，仅供对照。</div>':'';
 const links=refs.map(k=>{
 let [label,url]=reviewRefs[k];let host=url.split('/')[2];
 let name=host==='support.huaweicloud.com'?'华为云':host;
 return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+ic('ExternalLink',14)+'<span>'+esc(name)+' · '+esc(label)+'</span></a>'
 }).join('');
 return `<section class="reviewBody"><div class="revHead">${ic('BookOpen',18)} <b>本题解析</b><small>#${id} · 原卷第 ${q.page} 页</small></div>${note}${explain}
 <div class="sourceDocs"><strong>出处与延伸阅读</strong>${links}<small>题目来自个人题库。链接用于核对技术概念和适用条件，不是官方题目答案。</small></div></section>`
}
function reviewIndex(){
 let ids=Object.keys(changes).map(Number),other=Object.keys(disputes).map(Number);
 function item(id){return `<div class="reviewOption"><button class="saved" onclick="closeModal();practice([${id}],'复核练习')"><span>#${id}　${esc(changes[id]?.[1]||disputes[id])}</span><small>${changes[id]?'修订':'存疑'} ↗</small></button><button class="textLink" onclick="showReason(${id})">看解析</button></div>`}
 modal('答案复核',`<p>705 道题均附讲解和资料入口。点题号可练习，点「看解析」直接核对原卷与修订理由。</p>
 ${data.oldPractice?.length?'<p>旧版单题练习未保存选项，相关记录保留完成进度，重新提交后更新对错。</p>':''}
 <button class="textLink" onclick="showReason(326)">示例 · 查看第 326 题逐项解析 ↗</button><h3>调整判分 · ${ids.length} 题</h3>${ids.map(item).join('')}
 <h3>待核对 · ${other.length} 题</h3><p>可正常练习，暂不计入得分分母和自动错题。保存了作答选项的章测已按本版规则重新统计。</p>${other.map(item).join('')}`)
}
function answerSummary(id,v){
 const q=byId(id),ok=correct(q,v),skip=excluded(id),title=skip?'题目存疑 · 本题不计分':(ok?'答对了':'需复习')+' · '+(changes[id]?'修订答案 ':'参考答案 ')+pretty(q.key.split(','));
 return `<div class="hint ${skip?'neutral':ok?'success':'bad'}"><div><b>${title}</b><p>你的答案　${esc(pretty(v))}</p></div></div>`
}
function studyExplanation(id,v){
 const q=byId(id),a=lessons[idx[q.topic]];
 const why=rt(q.why.replaceAll('htmlhttps','html https').replace(/- +(?=[A-Za-z])/g,'-')).replace(/https:\/\/support\.huaweicloud\.com\/[a-zA-Z0-9_./#-]+?\.html(?:#[a-zA-Z0-9_-]+)?/g,url=>link(['原卷文档',url]));
 return `<div class="analysisBox">${answerSummary(id,v)}${supporting(id)}
 ${why?'<details '+(id===1?'open':'')+'><summary>原卷资料 · 第 '+q.page+' 页</summary><p>'+why+'</p></details>':''}
 <details><summary>关联讲义 · ${a.title}</summary><p>${a.reason}</p><p>${a.caseText}</p></details>${portals(idx[q.topic])}</div>`
}

function showReason(id){
 const q=byId(id);if(!q)return;
 const answer=excluded(id)?'存疑 · 不计分':(changes[id]?'修订答案 ':'参考答案 ')+pretty(q.key.split(','));
 modal('题目 #'+id,'<p>'+rt(q.stem)+'</p>'+Object.entries(q.opts).map(([k,t])=>'<p><b>'+k+'</b>　'+rt(t)+'</p>').join('')+'<h3>'+answer+'</h3>'+supporting(id)+(q.why?'<details><summary>原卷资料</summary><p>'+rt(q.why)+'</p></details>':'')+'<div class="actions"><button class="secondary" onclick="reviewIndex()">答案复核</button><button class="primary" onclick="closeModal();practice(['+id+'], &quot;单题练习&quot;)">练习本题</button></div>','reasonView')
}
