let session=null;
const wrongIds=()=>BANK.filter(q=>data.errors[q.id]).map(q=>q.id);
const isFull=(q,v)=>Array.isArray(v)&&v.length>0&&v.every(x=>String(x).trim())&&(!['匹配','填空'].includes(q.kind)||v.length===q.key.split(',').length);
const strip=s=>String(s).normalize('NFKC').replace(/\s/g,'').toLowerCase();
function correct(q,v){if(excluded(q.id))return null;return isFull(q,v)&&strip(['多选','匹配'].includes(q.kind)?[...v].sort().join(','):v.join(','))===strip(q.key.split(',').sort((a,b)=>['多选','匹配'].includes(q.kind)?a.localeCompare(b):0).join(','))}
function rt(s){return esc(s.replace(/[（(]\s*#\s*(单选|多选|判断|填空|匹配|IECSSA-?\d+)\s*[）)]/gi,'')).replace(/【图([\d-]+)】/g,(_,k)=>FIGS[k]?`<img alt="题库插图 ${k}" class="figure" onclick="zoomPic('${k}')" src="data:image/webp;base64,${FIGS[k]}">`:'')}
function zoomPic(k){modal('原卷插图',`<img style="width:100%" src="data:image/webp;base64,${FIGS[k]}">`,'photo')}
function shuffle(ary){let a=[...ary];for(let i=a.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[a[k],a[i]]=[a[i],a[k]]}return a}
function dist(ary){return ['单选','多选','判断','填空','匹配'].map(t=>[t,ary.filter(id=>byId(id).kind===t).length]).filter(a=>a[1]).map(([s,n])=>s+' '+n).join('　')}
function budget(ids){return Math.ceil(ids.reduce((t,id)=>t+({'判断':45,'单选':90,'多选':120,'匹配':180,'填空':90}[byId(id).kind]),0)/60)}
function examIntro(c){
 if(data.run?.c===c)return restoreRun();
 base('exam',c);let ids=idsOf(c);
 $('main').innerHTML=`<div class="page"><button class="textLink" onclick="openChapter(${c})">‹ 返回课时</button><h1>${chapters[c][0]} · 章节测验</h1>
 <div class="box examIntro"><div class="kicker">${ic('Timer')} ${budget(ids)} 分钟 · 全章 ${ids.length} 题 · 练习目标 80%</div>
 <h2>覆盖本章 ${kids(c).length} 节课</h2><p>${dist(ids)}</p>
 <p>全部取自个人 PDF，随机题序。每题等分，多选与匹配须完全正确，填空忽略大小写、空格与全半角差异。本章有 ${scorable(ids).length} 道计分题，未答按错题计。存疑题保留作答和解析，不计入成绩。</p>
 <p>测验过程中可以标记、跳题和修改。返回面板或关闭页面仍继续计时。进度仅保存在本机，时间到后结算。</p>
 <small>题库保留历史版本与重复题。分数反映这份题库的掌握情况，题量、时限和目标均为本地训练设置。</small>
 <div class="actions">${data.run?primary('先完成「'+chapters[data.run.c][0]+'」','restoreRun()'):primary('开始全章测验','beginExam('+c+')','Play')}</div></div>${historyBox(c)}</div>`
}
function beginExam(c){
 if(data.run)return restoreRun();let ids=shuffle(idsOf(c));data.run={ids,c,title:chapters[c][0]+' · 全章测验',end:Date.now()+budget(ids)*60000,pos:0,values:{},flags:{},exam:true};save();restoreRun()
}
function restoreRun(){if(!data.run)return home();session=data.run;showSession()}
function practice(ids,title){if(screen==='lesson'&&mode==='')tab=2;if(!ids.length){notify('当前没有该类题目');return}session={ids:[...ids],c:chapterOf(idx[byId(ids[0]).topic]),title,pos:0,values:{},flags:{},graded:{},confidence:{}};showSession()}
function wrongSet(){if(!wrongIds().length){modal('错题本','<p>答错、未答或选择没把握的原题会出现在这里。重新练习并确定答对后自动移出。</p>');return}practice(wrongIds(),'错题重练')}
function showSession(){
 let x=session;base(x.exam?'exam':'practice',x.c);tab=2;screen='paper';document.body.classList.add('paper');$('mobile').innerHTML='';
 $('main').innerHTML=`<div class="page paperPage"><div class="paperTop"><button class="textLink" onclick="${x.exam?'home()':'openChapter('+x.c+')'}">${ic('ChevronLeft',16)}${x.exam?'面板':'课时'}</button><b>${x.title}</b><button class="textLink" onclick="answerMap()">答题卡</button></div>
 <div class="examStats"><span id="counter"></span><strong id="remain"></strong><button class="textLink" onclick="submitDialog()">${x.exam?'交卷':'结束练习'}</button></div><div id="question"></div></div>`;drawQ();tick()
}
function tick(){if(stale)return;
 const x=data.run;if(!x)return;let d=Math.ceil((x.end-Date.now())/1000);
 if(d<=0){let showing=screen==='paper'&&session===x;if(showing)closeModal();finishExam(x,showing);if(!showing){if(screen==='home')home();notify('测验已到时，成绩已保存')}return}
 if(session===x&&$('remain'))$('remain').textContent=Math.floor(d/60)+':'+pad(d%60)
}
setInterval(()=>{if(!inPreview)tick()},1000)
function countDone(x){return x.ids.filter(id=>x.exam?isFull(byId(id),x.values[id]):x.graded[id]).length}
function answerMap(){
 let x=session;modal('答题卡',`<p>已答 ${countDone(x)} / ${x.ids.length}　·　蓝色已答，橙框待查</p><div class="answerGrid">${x.ids.map((id,j)=>`<button class="${(x.exam?isFull(byId(id),x.values[id]):x.graded[id])?'marked':''} ${x.flags[id]?'flagged':''}" onclick="closeModal();jump(${j})">${j+1}</button>`).join('')}</div>`)
}
function jump(p){session.pos=p;drawQ();save();window.scrollTo(0,0)}
function statusQ(){
 let x=session,id=x.ids[x.pos];$('counter').textContent='第 '+(x.pos+1)+' / '+x.ids.length+' 题　已答 '+countDone(x);
 if($('grade'))$('grade').disabled=!isFull(byId(id),x.values[id]);
 if(x.exam)save()
}
function editPart(k,val){let x=session,id=x.ids[x.pos],q=byId(id);let arr=x.values[id]??=Array(q.key.split(',').length).fill('');arr[k]=val;statusQ()}
function pick(s){let x=session,id=x.ids[x.pos],arr=x.values[id]||[];if(x.graded?.[id])return;
 x.values[id]=byId(id).kind==='多选'?(arr.includes(s)?arr.filter(k=>k!==s):[...arr,s]):[s];drawQ()}
function options(q,v,locked){
 let opt=Object.entries(q.opts),dis=locked?'disabled':'';
 if(q.kind==='填空')return q.key.split(',').map((_,k)=>`<label class="field">第 ${k+1} 空<input autocomplete="off" placeholder="输入答案" maxlength="150" value="${esc(v[k]||'')}" oninput="editPart(${k},this.value)" ${dis}></label>`).join('');
 if(q.kind==='匹配'){
 const letters=opt.filter(t=>isNaN(+t[0]));return '<div class="matchPool">'+letters.map(([k,v])=>'<p><b>'+k+'</b>　'+rt(v)+'</p>').join('')+'</div>'+opt.filter(t=>!isNaN(+t[0])).map(([n,t],j)=>`<label class="field">${n}. ${rt(t)}<select ${dis} onchange="editPart(${j},this.value)"><option value="">选择对应项</option>${letters.map(([k,b])=>`<option value="${k}_${n}" ${v[j]===k+'_'+n?'selected':''}>${k} · ${esc(b)}</option>`).join('')}</select></label>`).join('')
 }
 return opt.map(([k,t])=>`<button class="opt ${v.includes(k)?'marked':''} ${locked&&!excluded(q.id)?q.key.split(',').includes(k)?'correct':v.includes(k)?'incorrect':'':''}" ${dis} onclick="pick('${k}')"><b>${k}</b><span>${rt(t)}</span></button>`).join('')
}
function drawQ(){
 let x=session,id=x.ids[x.pos],q=byId(id),v=x.values[id]||[],locked=x.graded?.[id],last=x.pos===x.ids.length-1;
 $('question').innerHTML=`${meter(x.pos+1,x.ids.length)}<div class="box"><div class="kicker">${q.kind}题${x.exam?'':' · 原卷 #'+id}<button class="quiet ${x.flags[id]?'blue':''}" onclick="session.flags[${id}]=!session.flags[${id}];drawQ()">${ic('Flag',16)}${x.flags[id]?'已标记':'标记'}</button></div>
 <h2 class="stem">${rt(q.stem)}</h2>${options(q,v,locked)}
 ${locked?analysisBox(id,v):!x.exam?`<div class="confidence">答题把握 ${['没把握','确定'].map(t=>`<button onclick="session.confidence[${id}]='${t}';drawQ()" class="${(x.confidence[id]||'确定')===t?'marked':''}">${t}</button>`).join('')}</div>`:''}
 <div class="actions"><button class="secondary" ${x.pos===0?'disabled':''} onclick="jump(session.pos-1)">上一题</button>${!x.exam&&!locked?'<button id="grade" class="primary" onclick="markQ()">提交答案</button>':primary(last?(x.exam?'交卷':'查看结果'):'下一题',last?'submitDialog()':'jump(session.pos+1)')}</div></div>`;statusQ()
}
function learnResult(id,ok,unsure=false){
 if(excluded(id))return;data.errors[id]=!ok||unsure;
 if(!ok||unsure){const i=idx[byId(id).topic];lessons[i].cards.forEach((_,j)=>{let k=i+'-'+j;data.reviews[k]={...data.reviews[k],due:Date.now(),level:0}})}
}
function markQ(){
 let x=session,id=x.ids[x.pos],v=x.values[id],q=byId(id);if(!isFull(q,v)||x.graded[id])return;
 let ok=correct(q,v);x.graded[id]=true;data.work[id]={ok,values:[...v],unsure:x.confidence[id]==='没把握'};learnResult(id,ok,x.confidence[id]==='没把握');save();drawQ();$('question').querySelector('.analysisBox').scrollIntoView({block:'nearest'})
}
function pretty(v){return v?.length?v.map(s=>s?s.replace(/^([A-Z])_(\d+)$/,'$2→$1'):'未填').join('，'):'未答'}
function analysisBox(id,v){return studyExplanation(id,v)}
function submitDialog(){
 let x=session,count=countDone(x);modal(x.exam?'提交整章测验？':'结束本轮练习？',`<p>已答 ${count} / ${x.ids.length} 题，标记 ${Object.values(x.flags).filter(Boolean).length} 题。${x.exam?'未答的计分题算错，交卷后显示解析。':'已提交的练习会保留在学习进度里。'}</p><div class="actions"><button class="secondary" onclick="closeModal()">继续答题</button>${primary(x.exam?'确认交卷':'查看结果',x.exam?'closeModal();finishExam(session,true)':'closeModal();endPractice()','Check')}</div>`)
}
function finishExam(x,show){
 if(!x||data.run!==x)return;
 let yes=x.ids.filter(id=>{let ok=correct(byId(id),x.values[id]);learnResult(id,ok);return ok}).length;
 let result={ids:x.ids,values:x.values,date:day(),score:Math.floor(yes*100/x.ids.length),yes,c:x.c,flags:x.flags};
 scoreRun(result);let hist=data.history[x.c]??=[];hist.push(result);if(hist.length>10)hist.shift();data.run=null;save();if(show)report(result);else if(screen!=='paper')side()
}
function endPractice(){
 let x=session,ids=x.ids.filter(id=>x.graded[id]);if(!ids.length)return openChapter(x.c);
 let yes=ids.filter(id=>correct(byId(id),x.values[id])).length;
 report({c:x.c,values:x.values,ids,yes,score:Math.floor(yes*100/ids.length),practice:true,flags:x.flags})
}
let currentReport;
function report(r){
 scoreRun(r);currentReport=r;base('report',r.c);
 const miss=scorable(r.ids).filter(id=>!correct(byId(id),r.values[id]));
 $('main').innerHTML=`<div class="page"><button class="textLink" onclick="openChapter(${r.c})">‹ 章节明细</button>
 <h1>${r.practice?'练习结果':chapters[r.c][0]+' · 测验结果'}</h1><div class="resultHead"><strong>${r.count?r.score+'%':'不计分'}</strong><span>计分题答对 ${r.yes} / ${r.count} · 存疑 ${r.ids.length-r.count} 题 · ${r.practice?'本轮练习':r.score>=80?'本次达标':'还需巩固'}</span></div>
 <div class="actions">${miss.length?primary('重练本次错题','redo()','RotateCcw'):primary('返回学习面板','home()')}<button class="secondary" onclick="startReview('mixed')">复习本章</button></div>
 <h2>按课时分析</h2>${[...new Set(r.ids.map(id=>byId(id).topic))].map(k=>{let ids=scorable(r.ids).filter(id=>byId(id).topic===k),n=ids.filter(id=>!miss.includes(id)).length;return `<button class="saved" onclick="go(${idx[k]},0)">${lessons[idx[k]].title}<span>${ids.length?n+' / '+ids.length:'不计分'}　回看讲义 ↗</span></button>`}).join('')}
 <h2>逐题复盘</h2>${r.ids.map((id,j)=>`<details class="response" ontoggle="loadAnalysis(this,${id})"><summary>${j+1}. ${excluded(id)?'待核':miss.includes(id)?'✕':'✓'}　${r.flags[id]?'⚑ ':''}${esc(byId(id).stem.slice(0,38))}…</summary><div></div></details>`).join('')}</div>`
}
function loadAnalysis(el,id){if(!el.open||el.lastElementChild.innerHTML)return;let q=byId(id),v=currentReport.values[id]||[];el.lastElementChild.innerHTML='<p>'+rt(q.stem)+'</p>'+options(q,v,true)+analysisBox(id,v)}
function redo(){practice(scorable(currentReport.ids).filter(id=>!correct(byId(id),currentReport.values[id])),'错题重练')}
function historyBox(c){return '<div class="resultList"><h3>章测记录</h3>'+((data.history[c]||[]).map((r,j)=>`<button class="saved" onclick="report(data.history[${c}][${j}])">${r.date} · 第 ${j+1} 次　${r.yes}/${r.count??r.ids.length}${r.originalScore==null?'':' · 原 '+r.originalScore+'%'}<b>${r.score}% · 查看解析 ↗</b></button>`).reverse().join('')||'<p>还没有交卷记录。</p>')+'</div>'}
function scores(){modal('章测成绩',chapters.map(([n],c)=>`<button class="saved" onclick="closeModal();openChapter(${c})">${pad(c+1)} ${n}<small>${data.history[c]?.length?Math.max(...data.history[c].map(x=>x.score))+'%':'待测'}</small></button>`).join(''))}
function bankSearch(){modal('个人题库 · 705 题','<input type="search" placeholder="输入题号或关键词" oninput="bankRows(this.value)"><div id="matches"></div>');bankRows('')}
function bankRows(s){let matches=BANK.filter(q=>!s||(/^\d+$/.test(s.trim())?q.id===+s:q.stem.toLowerCase().includes(s.trim().toLowerCase())));$('matches').innerHTML='<p>共 '+matches.length+' 题</p>'+matches.map(q=>`<div class="reviewOption"><button class="saved" onclick="closeModal();practice([${q.id}],'单题练习')">#${q.id}　${esc(q.stem.slice(0,33))}…</button><button class="textLink" onclick="showReason(${q.id})">看解析</button></div>`).join('')}
